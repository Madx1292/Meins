#!/usr/bin/env python3
"""Abnahme-Messung fuer eine sprechende Figur im fertigen Video.

Misst am gerenderten Video (nicht an Keyframes oder Absichten), ob das
Gesichts- und Koerperspiel sichtbar ist:
  - Lip-Sync-Versatz (Mund vor/nach dem Ton), Mund in Pausen geschlossen
  - Mund je Laut (mit --laute): a weit, o/u/w rund und schmal, m/b/p zu
  - Kiefer/Kinnbart und Schnurrbart im Verhaeltnis zur Mundoeffnung
  - Blick zur Seite (in Augendurchmessern) und Hinwendung des Koerpers
  - Augen leben (Blinzeln, Augenspruenge), Brauen (in Brauendicken)
  - laengster Stillstand des Koerpers (Kamerafahrten herausgerechnet)
und schreibt Bericht (Text + JSON), Belegbilder in Handygroesse und die
Spur je Frame (spur.csv), damit jede Zahl nachpruefbar ist.

Alle Grenzwerte sind relativ zur Figur (Gesichtshoehe, Augendurchmesser,
Brauendicke), stehen in GRENZEN unten und lassen sich in figur.json unter
"grenzen" ueberschreiben. Sie sind Startwerte (references/abnahme-messen.md).
Das Werkzeug ersetzt nicht das Ansehen; es verhindert, dass zu Kleines oder
Fehlendes als erledigt gilt.

Ablauf:
  1) python3 abnahme_messen.py schnitte film.mp4 --aus pruefung/
     -> Liste der Schnitte und je Schnitt ein Standbild mit Koordinatengitter.
  2) figur.json anlegen (Vorlage: python3 abnahme_messen.py vorlage).
     Boxen in Pixeln des Videos ablesen.
  3) python3 abnahme_messen.py messen film.mp4 figur.json --laute laute.tsv --aus pruefung/
     laute.tsv = die Mundformen-Liste, nach der animiert wurde (Rhubarb-TSV
     oder mundformen.py --vorlauf 0 --format tsv); bei Character Animator:
     Rhubarb auf den Ton.
     -> pruefung/bericht.txt, bericht.json, belege.png, spur.csv

Benoetigt: ffmpeg/ffprobe, Python 3 mit numpy und Pillow
(pip install numpy pillow). Ton und Video bleiben lokal.
"""
import argparse, json, os, subprocess, sys
import numpy as np

GRENZEN = {
    "lipsync_versatz_frames": [-3, 0],   # Mund 0-3 Frames VOR dem Ton
    "pause_mund_zu_anteil": 0.8,         # in Pausen >= 0,35 s
    "pause_min_s": 0.35,
    "kiefer_min_prozent": 0.5,           # Kinn/Bart geht mind. halb so weit wie der Mund aufgeht
    "schnurrbart_min_prozent": 0.15,     # Schnurrbart hebt sich mit der Oberlippe
    "laute_weit_hoehe_min": 1.3,         # Mit --laute: D (a, weit) mind. 1,3x so hoch wie B/C
    "laute_rund_breite_max": 0.75,       # F (o/u/w, gespitzt) hoechstens 0,75x so breit wie B/C/D
    "laute_mbp_zu_min": 0.9,             # A (m/b/p): Anteil der Stellen mit >= 2 Frames zu
    "blick_min_augen": {"knopf": 1.0, "mit_weiss": 0.35},  # in Augendurchmessern
    "hinwendung_min_prozent": 2.0,       # Koerper neigt/rueckt in Blickrichtung, % Gesichtshoehe
    "hinwendung_blick_augen": 0.6,       # ab diesem Blickwechsel muss der Koerper folgen (kleinere: nur Augen)
    "braue_min_dicken": 1.0,             # groesste Hebung in Brauendicken
    "stillstand_max_s": 3.0,             # Koerper ohne eigene Bewegung
    "stillstand_bewegung_prozent": 1.5,  # schnelle eigene Bewegung darunter gilt als still
    "augen_halten_max_s": 2.5,           # ohne Blinzeln oder Augensprung
}


# ---------- Hilfen: Video, Ton, Bildmathematik ----------

def video_info(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                          "stream=width,height,r_frame_rate:format=duration", "-of", "json", path],
                         capture_output=True, text=True, check=True).stdout
    j = json.loads(out); s = j["streams"][0]
    num, den = s["r_frame_rate"].split("/")
    return int(s["width"]), int(s["height"]), float(num) / float(den), float(j["format"]["duration"])


def lese_frames(path, t0, t1, w, h, skala):
    """Graustufen-Frames zwischen t0 und t1, auf skala verkleinert."""
    sw, sh = max(2, int(round(w * skala / 2)) * 2), max(2, int(round(h * skala / 2)) * 2)
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-ss", f"{t0:.3f}", "-t", f"{t1 - t0:.3f}", "-i", path,
                          "-vf", f"scale={sw}:{sh}:flags=area", "-f", "rawvideo", "-pix_fmt", "gray", "-"],
                         stdout=subprocess.PIPE)
    n = sw * sh; frames = []
    while True:
        b = p.stdout.read(n)
        if len(b) < n:
            break
        frames.append(np.frombuffer(b, np.uint8).reshape(sh, sw).astype(np.float32))
    p.wait()
    return frames, sw / w


def ein_frame_rgb(path, t, breite=None):
    from PIL import Image
    vf = ["-vf", f"scale={breite}:-2"] if breite else []
    out = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{t:.3f}", "-i", path, "-frames:v", "1", *vf,
                          "-f", "image2pipe", "-vcodec", "png", "-"], capture_output=True, check=True).stdout
    import io
    return Image.open(io.BytesIO(out)).convert("RGB")


def ton_db(path, zeiten, fenster=0.02):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", "16000", "-f", "s16le", "-"],
                         capture_output=True).stdout
    if not raw:
        return None
    x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    sr = 16000; f = int(fenster * sr); res = []
    for t in zeiten:
        i = int(t * sr); seg = x[max(i - f, 0):i + f]
        res.append(20 * np.log10(np.sqrt(np.mean(seg ** 2)) + 1e-6) if len(seg) else -120)
    return np.array(res)


def resize(img, nw, nh):
    """Bilineare Groessenaenderung (nur numpy)."""
    h, w = img.shape
    nw, nh = max(2, int(round(nw))), max(2, int(round(nh)))
    ys = (np.arange(nh) + 0.5) * h / nh - 0.5; xs = (np.arange(nw) + 0.5) * w / nw - 0.5
    y0 = np.clip(np.floor(ys).astype(int), 0, h - 1); x0 = np.clip(np.floor(xs).astype(int), 0, w - 1)
    y1 = np.clip(y0 + 1, 0, h - 1); x1 = np.clip(x0 + 1, 0, w - 1)
    wy = np.clip(ys - y0, 0, 1)[:, None]; wx = np.clip(xs - x0, 0, 1)[None, :]
    a = img[y0][:, x0]; b = img[y0][:, x1]; c = img[y1][:, x0]; d = img[y1][:, x1]
    return (a * (1 - wx) + b * wx) * (1 - wy) + (c * (1 - wx) + d * wx) * wy


def ncc(win, tpl):
    """Normierte Kreuzkorrelation (gueltiger Bereich) per FFT."""
    H, W = win.shape; h, w = tpl.shape
    if H < h or W < w:
        return None
    t0 = tpl - tpl.mean(); tn = np.sqrt((t0 ** 2).sum()) + 1e-6
    F = np.fft.rfft2(win); T = np.fft.rfft2(t0, s=win.shape)
    num = np.fft.irfft2(F * np.conj(T), s=win.shape)[:H - h + 1, :W - w + 1]
    ii = np.pad(win, ((1, 0), (1, 0))).cumsum(0).cumsum(1)
    ii2 = np.pad(win ** 2, ((1, 0), (1, 0))).cumsum(0).cumsum(1)
    def box(I):
        return I[h:, w:] - I[:-h, w:] - I[h:, :-w] + I[:-h, :-w]
    s1 = box(ii); s2 = box(ii2); n = h * w
    var = np.maximum(s2 - s1 ** 2 / n, 1e-6)
    return num / (np.sqrt(var) * tn)


def bester_treffer(m):
    iy, ix = np.unravel_index(np.argmax(m), m.shape); best = m[iy, ix]
    def para(a, b, c):
        d = a - 2 * b + c
        return 0.0 if abs(d) < 1e-9 else 0.5 * (a - c) / d
    dy = para(m[iy - 1, ix], best, m[iy + 1, ix]) if 0 < iy < m.shape[0] - 1 else 0.0
    dx = para(m[iy, ix - 1], best, m[iy, ix + 1]) if 0 < ix < m.shape[1] - 1 else 0.0
    return ix + dx, iy + dy, float(best)


def suche(img, tpl, x, y, radius):
    """tpl in img um (x, y) (obere linke Ecke) im Umkreis radius suchen."""
    h, w = tpl.shape; H, W = img.shape
    xa, ya = int(max(0, x - radius)), int(max(0, y - radius))
    xb, yb = int(min(W, x + w + radius)), int(min(H, y + h + radius))
    m = ncc(img[ya:yb, xa:xb], tpl)
    if m is None or m.size == 0:
        return x, y, -1.0
    bx, by, s = bester_treffer(m)
    return xa + bx, ya + by, s


def schneide(img, x, y, w, h):
    H, W = img.shape
    xi, yi = int(round(x)), int(round(y))
    pad = max(0, -xi, -yi, xi + int(w) - W, yi + int(h) - H)
    if pad:
        img = np.pad(img, pad, mode="edge"); xi += pad; yi += pad
    return img[yi:yi + int(h), xi:xi + int(w)]


# ---------- Schnitte ----------

def schnitte(path, schwelle=12.0):
    """Harte Schnitte: ein einzelner Frame mit grossem Bildwechsel, die Nachbarn ruhig
    (so zaehlen Kamerafahrten, Rutschbewegungen und Ueberblendungen nicht als Schnitt)."""
    w, h, fps, dur = video_info(path)
    frames, _ = lese_frames(path, 0, dur, w, h, 96 / w)
    d = [0.0] + [float(np.mean(np.abs(frames[i] - frames[i - 1]))) for i in range(1, len(frames))] + [0.0]
    cuts = [i for i in range(1, len(d) - 1) if d[i] > schwelle and d[i] > 3 * max(d[i - 1], d[i + 1])]
    grenzen = [0] + cuts + [len(frames)]
    return [(grenzen[i] / fps, grenzen[i + 1] / fps) for i in range(len(grenzen) - 1) if grenzen[i + 1] > grenzen[i]], fps


def gitterbild(path, t, aus):
    from PIL import ImageDraw
    img = ein_frame_rgb(path, t); d = ImageDraw.Draw(img); W, H = img.size
    for x in range(0, W, 50):
        d.line([(x, 0), (x, H)], fill=(255, 0, 255) if x % 100 == 0 else (255, 160, 255), width=1)
        if x % 100 == 0:
            d.text((x + 2, 2), str(x), fill=(255, 255, 0))
    for y in range(0, H, 50):
        d.line([(0, y), (W, y)], fill=(255, 0, 255) if y % 100 == 0 else (255, 160, 255), width=1)
        if y % 100 == 0:
            d.text((2, y + 2), str(y), fill=(255, 255, 0))
    img.save(aus)


# ---------- Messen ----------

def erodiere(m, n=1):
    for _ in range(n):
        m = m & np.roll(m, 1, 0) & np.roll(m, -1, 0) & np.roll(m, 1, 1) & np.roll(m, -1, 1)
    return m


def dehne(m, n=1):
    for _ in range(n):
        m = m | np.roll(m, 1, 0) | np.roll(m, -1, 0) | np.roll(m, 1, 1) | np.roll(m, -1, 1)
    return m


def verfolge(frames, tpl_ref, x, y, k, RW, RH):
    """Koerper Frame fuer Frame verfolgen: Lage und Groesse (Groesse stufenlos aus drei Proben)."""
    spur = []
    for fr in frames:
        proben = []
        for kk in (k * 0.985, k, k * 1.015):
            tpl = resize(tpl_ref, RW * kk, RH * kk)
            nx, ny, sc = suche(fr, tpl, x, y, radius=0.3 * RW * kk)
            proben.append((sc, nx, ny, kk))
        s0, s1, s2 = proben[0][0], proben[1][0], proben[2][0]
        d = s0 - 2 * s1 + s2
        off = 0.0 if d >= -1e-9 else max(-1.0, min(1.0, 0.5 * (s0 - s2) / d))
        best = max(proben)
        k = k * (1 + 0.015 * off) if best is proben[1] else best[3]
        x, y = best[1], best[2]
        spur.append((x, y, k, best[0]))
    return spur


def lies_laute(pfad):
    """Rhubarb-TSV (zeit, form) oder mundformen.py-TSV (zeit, frame, form, ...) -> [(zeit, form)]."""
    out = []
    for zeile in open(pfad, encoding="utf-8"):
        f = zeile.rstrip("\n").split("\t")
        if len(f) < 2:
            continue
        try:
            t = float(f[0])
        except ValueError:
            continue                                            # Kopfzeile
        form = f[2] if len(f) >= 3 and f[1].isdigit() else f[1]
        out.append((t, form.strip().upper()))
    return sorted(out)


def messen(path, fig, aus, laute=None):
    import warnings
    warnings.simplefilter("ignore", RuntimeWarning)
    G = dict(GRENZEN); G.update(fig.get("grenzen", {}))
    W, H, fps, dur = video_info(path)
    ref = fig["referenz"]; kx, ky, kw, kh = ref["koerper"]
    gesicht_h = float(fig["gesicht_hoehe_px"])               # Bezug fuer Prozentwerte (im Referenzbild)
    skala = float(fig.get("arbeitsgroesse", 200)) / gesicht_h
    rf, _ = lese_frames(path, ref["zeit"], ref["zeit"] + 0.5 / fps, W, H, skala)
    ref_img = rf[0]
    RX, RY, RW, RH = kx * skala, ky * skala, kw * skala, kh * skala
    ref_body = schneide(ref_img, RX, RY, RW, RH)
    teile = {}
    rohteile = dict(fig.get("teile", {}))
    # Oberes und unteres Koerperstueck: daraus Neigen und Stauchen, unabhaengig von Kamerafahrt und Zoom
    rohteile.setdefault("koerper_oben", [kx + kw * 0.25, ky, kw * 0.5, kh * 0.25])
    rohteile.setdefault("koerper_unten", [kx + kw * 0.25, ky + kh * 0.75, kw * 0.5, kh * 0.25])
    for name, b in rohteile.items():
        bx, by, bw, bh = b
        t_ = dict(x=(bx - kx) * skala, y=(by - ky) * skala, w=bw * skala, h=bh * skala)
        t_["tpl"] = schneide(ref_body, t_["x"], t_["y"], t_["w"], t_["h"]); teile[name] = t_
    einheit = gesicht_h * skala / 100.0                         # 1 % Gesichtshoehe in Arbeitspixeln
    # Mundinneres ist dunkler als die Haut: so zaehlt freigelegte Haut (Bart geht mit dem Kiefer) nicht als Mund
    haut_hell = None
    if "haut" in fig:
        hx, hy, hw, hh = fig["haut"]
        haut_hell = float(np.median(schneide(ref_body, (hx - kx) * skala, (hy - ky) * skala, hw * skala, hh * skala)))
    auge_d = float(fig.get("auge_durchmesser_px", gesicht_h * 0.08)) * skala
    braue_d = float(fig.get("braue_dicke_px", gesicht_h * 0.05)) * skala

    zeilen = []
    for s in fig["schnitte"]:
        von, bis = s["von"], s["bis"]; sx, sy, sw, sh = s.get("koerper", ref["koerper"])
        frames, _ = lese_frames(path, von, bis, W, H, skala)
        if not frames:
            continue
        spur = verfolge(frames, ref_body, sx * skala, sy * skala, sh / kh, RW, RH)
        for i, (fr, (x, y, k, sc)) in enumerate(zip(frames, spur)):
            body = resize(schneide(fr, x, y, RW * k, RH * k), RW, RH)
            z = dict(t=von + i / fps, x=x / skala, y=y / skala, k=k, treffer=sc)
            for name, tp in teile.items():
                if name.startswith("mund"):
                    continue
                r = max(tp["w"], tp["h"]) * (0.2 if name.startswith("koerper") else 0.9)
                px, py, ps = suche(body, tp["tpl"], tp["x"], tp["y"], r)
                z[name] = (px - tp["x"], py - tp["y"], ps)
            if "mund" in teile:
                tp = teile["mund"]
                cur = schneide(body, tp["x"], tp["y"], tp["w"], tp["h"])
                # neu dunkle Flaeche gegenueber dem geschlossenen Mund; duenne Raender (bewegter Bart) weg
                neu_dunkel = (tp["tpl"] - cur) > float(fig.get("mund_schwelle", 45))
                if haut_hell is not None:
                    neu_dunkel &= cur < float(fig.get("mund_dunkel_faktor", 0.75)) * haut_hell
                m = dehne(erodiere(neu_dunkel, 1), 1)
                ys_, xs_ = np.where(m)
                if len(xs_) > 0.01 * m.size:
                    z["mund"] = (len(xs_) / (einheit ** 2), (xs_.max() - xs_.min() + 1) / einheit,
                                 (ys_.max() - ys_.min() + 1) / einheit)
                else:
                    z["mund"] = (0.0, 0.0, 0.0)
            zeilen.append(z)
    if not zeilen:
        sys.exit("Keine Frames gemessen. Zeiten in figur.json pruefen.")

    T = np.array([z["t"] for z in zeilen]); erg = {"grenzen": G, "punkte": {}}
    def punkt(name, ok, wert, text):
        erg["punkte"][name] = dict(bestanden=ok if ok in (None, "info") else bool(ok), wert=wert, text=text)

    tr = np.array([z["treffer"] for z in zeilen])
    sicher = tr >= float(fig.get("treffer_min", 0.6))           # unscharfe Rutsch-Frames u. a. auslassen
    sp = fig.get("sprechen", [T[0], T[-1]])
    im_sprechen = (T >= sp[0]) & (T <= sp[1]) & sicher
    erg["frames"] = dict(gesamt=len(T), ausgelassen=int((~sicher).sum()))

    # --- Mund und Ton ---
    if "mund" in teile:
        fl = np.array([z["mund"][0] for z in zeilen]); mb = np.array([z["mund"][1] for z in zeilen])
        mh = np.array([z["mund"][2] for z in zeilen])
        offen = fl > 0.15 * np.percentile(fl[im_sprechen], 98)
        db = ton_db(path, T)
        if db is not None:
            sel = im_sprechen
            A = offen[sel].astype(float); D = db[sel]
            def corr(l):
                u, v = (A[l:], D[:-l]) if l > 0 else ((A[:l], D[-l:]) if l < 0 else (A, D))
                return float(np.corrcoef(u, v)[0, 1]) if len(u) > 10 and u.std() > 0 else -1
            lags = list(range(-8, 9)); cs = [corr(l) for l in lags]; lag = lags[int(np.argmax(cs))]
            lo, hi = G["lipsync_versatz_frames"]
            punkt("lipsync", lo <= lag <= hi, lag,
                  f"Mund {abs(lag)} Frames {'vor' if lag < 0 else 'nach'} dem Ton" if lag else "Mund gleichzeitig mit dem Ton")
            # Pausen ab pause_min_s; je 3 Frames am Rand zaehlen nicht (Schliessen und Vorlauf sind dort richtig)
            leise = (db < (np.percentile(db[sel], 95) - 30)) & sel
            pmask = np.zeros(len(T), bool); j = 0
            while j < len(T):
                if leise[j]:
                    e = j
                    while e < len(T) and leise[e]:
                        e += 1
                    if (e - j) / fps >= G["pause_min_s"]:
                        pmask[j + 3:max(j + 3, e - 3)] = True
                    j = e
                else:
                    j += 1
            if pmask.sum():
                zu = float(1 - offen[pmask].mean())
                stellen = sorted({round(float(t_), 1) for t_ in T[pmask & offen]})
                punkt("pausen", zu >= G["pause_mund_zu_anteil"], round(zu, 2),
                      f"In Pausen ist der Mund in {zu * 100:.0f} % der Frames zu" + (f" (offen um {', '.join(map(str, stellen[:8]))} s)" if stellen else ""))
        o = np.where(offen & im_sprechen)[0]
        if len(o):
            wmax, hmax = np.percentile(mb[o], 98), np.percentile(mh[o], 98)
            gruppen = []
            for j in o:
                for g in gruppen:
                    if abs(mb[j] - g["w"]) / wmax + abs(mh[j] - g["h"]) / hmax < 0.25:
                        g["n"].append(j); break
                else:
                    gruppen.append(dict(w=mb[j], h=mh[j], n=[j]))
            gruppen = [g for g in gruppen if len(g["n"]) >= 3]
            for g in gruppen:
                g["w"] = float(np.median(mb[g["n"]])); g["h"] = float(np.median(mh[g["n"]]))
            gruppen.sort(key=lambda g: -len(g["n"]))
            anteil = len(gruppen[0]["n"]) / len(o) if gruppen else 1.0
            rund = any(g["w"] <= 0.7 * wmax and g["h"] >= 0.5 * hmax for g in gruppen)
            # Nur Information: Wie viele Umrisse es gibt, sagt nichts darueber, ob die richtige Form zum Laut kommt
            # (in echter Sprache ist die leicht offene Form B ohnehin in gut der Haelfte der Frames). Das Urteil
            # faellt mit --laute in laut_weit, laut_rund, laut_mbp.
            punkt("mundformen", "info", dict(formen=len(gruppen) + 1, haeufigste=round(anteil, 2), runde_form=rund),
                  f"{len(gruppen) + 1} Umrisse (mit 'zu'); die haeufigste offene Form steht in {anteil * 100:.0f} % der offenen Frames; "
                  f"Breite {np.percentile(mb[o], 5):.0f}-{wmax:.0f} %, Hoehe {np.percentile(mh[o], 5):.0f}-{hmax:.0f} % der Gesichtshoehe "
                  f"(Formenblatt in belege.png)")
            if not laute:
                punkt("laute", False, None, "Ohne Lautliste (--laute) ist der Mund nicht pruefbar: Rhubarb oder mundformen.py laufen "
                                            "lassen und die Liste uebergeben")
            if laute:
                cues = lies_laute(laute)
                ct = np.array([c[0] for c in cues]); cf = [c[1] for c in cues]
                def form_bei(t):
                    i = int(np.searchsorted(ct, t, side="right")) - 1
                    return cf[i] if i >= 0 else "X"
                F = np.array([form_bei(t + 1.0 / fps) for t in T])   # Mund darf 1 Frame vorher kommen
                def med(formen, werte):
                    m = im_sprechen & offen & np.isin(F, list(formen))
                    return (float(np.median(werte[m])), int(m.sum())) if m.sum() >= 5 else (None, int(m.sum()))
                h_d, n_d = med("D", mh); h_bc, _ = med("BC", mh)
                w_f, n_f = med("F", mb); w_bcd, _ = med("BCD", mb)
                if h_d and h_bc:
                    v = h_d / h_bc
                    punkt("laut_weit", v >= G["laute_weit_hoehe_min"], round(v, 2),
                          f"Bei weitem a (Form D, {n_d} Frames) ist der Mund {v:.2f}x so hoch wie bei e/i/Konsonanten (B/C); Ziel >= {G['laute_weit_hoehe_min']}")
                if w_f and w_bcd:
                    v = w_f / w_bcd
                    punkt("laut_rund", v <= G["laute_rund_breite_max"], round(v, 2),
                          f"Bei o/u/w (Form F, {n_f} Frames) ist der Mund {v:.2f}x so breit wie sonst (B/C/D); Ziel <= {G['laute_rund_breite_max']}")
                else:
                    punkt("laut_rund", None, n_f, f"nicht pruefbar: nur {n_f} offene Frames mit o/u/w (Form F) in diesem Film - an einer Stelle mit o/u/w selbst ansehen")
                if not (h_d and h_bc):
                    punkt("laut_weit", None, n_d, f"nicht pruefbar: nur {n_d} offene Frames mit weitem a (Form D) - an einer Stelle mit a selbst ansehen")
                n_a = ok_a = 0; fehl = []
                for i, (t0, f0) in enumerate(cues):
                    if f0 != "A" or not (sp[0] <= t0 <= sp[1]):
                        continue
                    t1 = cues[i + 1][0] if i + 1 < len(cues) else t0 + 0.1
                    m = (T >= t0 - 2.2 / fps) & (T <= t1 + 0.25 / fps)
                    n_a += 1
                    if (~offen[m]).sum() >= 2:
                        ok_a += 1
                    else:
                        fehl.append(t0)
                if n_a:
                    v = ok_a / n_a
                    punkt("laut_mbp", v >= G["laute_mbp_zu_min"], round(v, 2),
                          f"m/b/p: bei {ok_a} von {n_a} Stellen ist der Mund mind. 2 Frames zu" +
                          (f" (fehlt um {', '.join(f'{t_:.2f}' for t_ in fehl[:8])} s)" if fehl else ""))
            erg["mund_gruppen"] = [dict(t=float(T[g["n"][len(g["n"]) // 2]]), breite=round(g["w"], 1),
                                        hoehe=round(g["h"], 1), frames=len(g["n"])) for g in gruppen]
            for name, lim, key in (("kinn", G["kiefer_min_prozent"], "kiefer"), ("schnurrbart", G["schnurrbart_min_prozent"], "schnurrbart")):
                if name in teile:
                    # Kinn gegen Schnurrbart (Abstand Kiefer-Oberlippe), Schnurrbart gegen den Koerper;
                    # so stoert Stauchen/Strecken des ganzen Koerpers nicht
                    dy = np.array([z[name][1] - (z["schnurrbart"][1] if name == "kinn" and "schnurrbart" in z else 0.0)
                                   for z in zeilen]) / einheit
                    zu_ = im_sprechen & ~offen
                    weit = o[mh[o] >= np.percentile(mh[o], 80)]
                    if zu_.sum() and len(weit):
                        hub = abs(float(np.median(dy[weit]) - np.median(dy[zu_])))
                        oeff = float(np.median(mh[weit]))         # wie weit der Mund dann offen ist
                        anteil = hub / oeff if oeff > 0 else 0.0
                        punkt(key, anteil >= lim, round(anteil, 2),
                              f"{name}: geht bei weit offenem Mund {hub:.1f} % der Gesichtshoehe mit, das ist das "
                              f"{anteil:.2f}-fache der Mundoeffnung ({oeff:.1f} %); Ziel >= {lim}")

    # --- Blick ---
    pup = [n for n in teile if n.startswith("pupille")]
    if pup:
        art = fig.get("augen_art", "knopf")
        # Blinzeln: Treffer faellt deutlich unter den ueblichen Wert dieser Pupille -> nicht als Blick zaehlen
        med = {n: float(np.median([z[n][2] for z in zeilen])) for n in pup}
        gueltig = lambda z, n: z[n][2] >= 0.85 * med[n]
        dx = np.array([np.mean([z[n][0] for n in pup if gueltig(z, n)]) if any(gueltig(z, n) for n in pup) else np.nan for z in zeilen])
        dy = np.array([np.mean([z[n][1] for n in pup if gueltig(z, n)]) if any(gueltig(z, n) for n in pup) else np.nan for z in zeilen])
        # Seitlicher Blick: Mittel beider Pupillen. Stauchen/Strecken verschiebt die Pupillen gegenlaeufig
        # und hebt sich so auf; senkrecht wuerde Strecken den Blick vortaeuschen, darum nur seitlich.
        weite = np.abs(dx) / auge_d
        w_s = np.where(im_sprechen, weite, np.nan)
        mx = float(np.nanpercentile(w_s, 98))
        lim = G["blick_min_augen"][art]
        tmax = float(T[np.nanargmax(w_s)])
        punkt("blick", mx >= lim, round(mx, 2),
              f"Pupillen wandern seitlich hoechstens {mx:.2f} Augendurchmesser ({mx * auge_d / skala:.0f} px im Video, Bezug Referenzgroesse), Ziel >= {lim} (Augenart {art})")
        erg["blick_max_t"] = tmax
        # Hinwendung: Blickwechsel zur Seite (>= 0,25 Augendurchmesser in 0,5 s), danach muss der Koerper
        # in Blickrichtung neigen (oben gegen unten) oder - bei ruhiger Kamera - dorthin ruecken.
        cx = np.array([z["x"] + RW * z["k"] / 2 / skala for z in zeilen])
        kk = np.array([z["k"] for z in zeilen])
        neig = np.array([z["koerper_oben"][0] - z["koerper_unten"][0] for z in zeilen]) / skala
        dxs = np.where(np.isnan(dx), np.nan, dx)
        n5 = int(fps * 0.5)
        dchg = np.full(len(T), np.nan)
        for j in np.where(im_sprechen)[0]:
            if j >= n5 and not np.isnan(dxs[j]) and not np.isnan(dxs[j - n5]) and T[j] - T[j - n5] < 0.6:
                dchg[j] = (dxs[j] - dxs[j - n5]) / auge_d
        # Spitzen: groesster Wechsel innerhalb +-0,5 s, mindestens hinwendung_blick_augen
        schwelle = G["hinwendung_blick_augen"]
        kand = [j for j in range(len(T)) if not np.isnan(dchg[j]) and abs(dchg[j]) >= schwelle and
                abs(dchg[j]) >= np.nanmax(np.abs(dchg[max(0, j - n5):j + n5 + 1]))]
        spitzen = []
        for j in kand:
            if not spitzen or T[j] - T[spitzen[-1]] > 0.5:
                spitzen.append(j)
        folge = []
        for j in spitzen:
            d = dchg[j]
            j0 = max(0, j - n5 - int(fps * 0.3)); j2 = min(len(T) - 1, j + int(fps * 0.8))
            if T[j2] - T[j0] > 1.7:
                continue
            seg = slice(j0, j2 + 1); g = gesicht_h * kk[j]
            lean = np.max(np.sign(d) * (neig[seg] - neig[j0])) / g * 100
            ruhig = np.ptp(kk[seg]) / np.mean(kk[seg]) < 0.01
            schub = np.max(np.sign(d) * (cx[seg] - cx[j0])) / g * 100 if ruhig else 0.0
            folge.append((float(T[j]), float(max(lean, schub))))
        if folge:
            werte = [v for _, v in folge]
            gut = sum(v >= G["hinwendung_min_prozent"] for v in werte)
            anteil = gut / len(werte)
            punkt("hinwendung", anteil >= 0.5, round(anteil, 2),
                  f"Bei {gut} von {len(werte)} deutlichen Blickwechseln (>= {schwelle} Augendurchmesser) folgt der Koerper "
                  f"(neigen oder ruecken >= {G['hinwendung_min_prozent']} % der Gesichtshoehe); Ziel: mindestens die Haelfte; "
                  f"Wechsel um {', '.join(f'{t_:.1f}' for t_, _ in folge[:8])} s")
            erg["hinwendung_t"] = [t_ for t_, _ in folge]
        else:
            punkt("hinwendung", False, 0, f"Kein deutlicher Blickwechsel zur Seite (>= {schwelle} Augendurchmesser in 0,5 s) - "
                                          "die Figur wendet sich nie einer Sache zu")
        zu_auge = np.array([not any(gueltig(z, n) for n in pup) for z in zeilen])
        dxf = np.where(np.isnan(dx), 0, dx)
        sprung = np.abs(np.diff(np.r_[dxf[0], dxf])) / auge_d > 0.15
        ereignis = zu_auge | sprung
        lmax, last, lt = 0.0, None, None
        for j in np.where(im_sprechen)[0]:
            if last is None or ereignis[j] or (lt is not None and T[j] - lt > 0.2):
                last = T[j]
            lt = T[j]; lmax = max(lmax, T[j] - last)
        punkt("augen_leben", lmax <= G["augen_halten_max_s"], round(float(lmax), 1),
              f"Laengstes Halten ohne Blinzeln oder Augensprung: {lmax:.1f} s (Ziel <= {G['augen_halten_max_s']})")

    # --- Brauen ---
    br = [n for n in teile if n.startswith("braue")]
    if br:
        # Abstand Braue-Auge: so zaehlt nur das Heben der Brauen, nicht ein Verschieben des ganzen Gesichts
        # Bei zugekniffenen oder geschlossenen Augen fehlt die Augenhoehe: vom Nachbarn uebernehmen,
        # damit ein Brauenheben beim Laecheln nicht unter den Tisch faellt
        if pup and np.isfinite(dy).any():
            ok_ = np.isfinite(dy)
            aug = np.interp(np.arange(len(dy)), np.where(ok_)[0], dy[ok_])
        else:
            aug = np.zeros(len(zeilen))
        hub = -np.array([np.mean([z[n][1] for n in br]) if all(z[n][2] > 0.4 for n in br) else np.nan for z in zeilen]) + aug
        hs = np.where(im_sprechen, hub, np.nan)
        basis = np.nanmedian(hs); h_max = float(np.nanpercentile(hs, 99) - basis) / braue_d
        spanne = float(np.nanpercentile(hs, 95) - np.nanpercentile(hs, 5)) / braue_d
        punkt("brauen", h_max >= G["braue_min_dicken"], round(h_max, 2),
              f"Brauen heben sich hoechstens {h_max:.2f} Brauendicken ({h_max * braue_d / skala:.0f} px im Video, Bezug Referenzgroesse); "
              f"Spanne 5-95 %: {spanne:.2f} Dicken (Ziel >= {G['braue_min_dicken']})")
        erg["braue_max_t"] = float(T[np.nanargmax(hs)])

    # --- Stillstand: eigene Bewegung des Koerpers. Langsame Kamerafahrten/Zooms werden mit einem
    # gleitenden Mittel (1 s) abgezogen; Akzente, Nicken, Stauchen, Neigen bleiben uebrig.
    cx = np.array([z["x"] + RW * z["k"] / 2 / skala for z in zeilen]); cy = np.array([z["y"] + RH * z["k"] / skala for z in zeilen])
    gk = np.array([gesicht_h * z["k"] for z in zeilen])
    neig = np.array([z["koerper_oben"][0] - z["koerper_unten"][0] for z in zeilen]) / skala
    stau = np.array([z["koerper_oben"][1] - z["koerper_unten"][1] for z in zeilen]) / skala
    h = int(fps * 0.5)
    def hochpass(v):
        out = np.zeros(len(v))
        for j in range(len(v)):
            a_, b_ = max(0, j - h), min(len(v), j + h + 1)
            ok = np.abs(T[a_:b_] - T[j]) <= 0.55          # nicht ueber Schnitte hinweg mitteln
            out[j] = v[j] - np.mean(v[a_:b_][ok])
        return out
    bew = np.max(np.abs(np.vstack([hochpass(v) for v in (cx, cy, gk, neig, stau)])), axis=0) / gk * 100
    n = int(round(fps * G["stillstand_max_s"])); still = np.zeros(len(T), bool)
    for j in range(0, len(T) - n):
        seg = slice(j, j + n)
        if not im_sprechen[seg].all() or T[j + n - 1] - T[j] > G["stillstand_max_s"] + 0.1:
            continue
        if np.max(bew[seg]) < G["stillstand_bewegung_prozent"]:
            still[seg] = True
    laeufe = []; start = None
    for j in range(len(T) + 1):
        if j < len(T) and still[j] and (start is None or T[j] - T[j - 1] < 0.2):
            start = j if start is None else start
        elif start is not None:
            laeufe.append((float(T[start]), float(T[j - 1]))); start = j if (j < len(T) and still[j]) else None
    lang = max([b - a for a, b in laeufe], default=0.0)
    punkt("stillstand", lang <= G["stillstand_max_s"], round(lang, 1),
          f"Laengster Stillstand des Koerpers: {lang:.1f} s (Ziel <= {G['stillstand_max_s']})" +
          ("; Stellen: " + ", ".join(f"{a:.1f}-{b:.1f} s" for a, b in laeufe if b - a > G['stillstand_max_s']) if lang > G['stillstand_max_s'] else ""))

    # --- Bericht ---
    os.makedirs(aus, exist_ok=True)
    zeilen_txt = ["ABNAHME-MESSUNG " + os.path.basename(path), ""]
    for name, p in erg["punkte"].items():
        mark = {None: "NICHT PRUEFBAR ", "info": "INFO "}.get(p["bestanden"], "BESTANDEN " if p["bestanden"] else "NICHT BESTANDEN ")
        zeilen_txt.append(f"[{mark.strip()}] {name}: {p['text']}")
    alle = all(p["bestanden"] is not False for p in erg["punkte"].values())
    zeilen_txt += ["", "ERGEBNIS: " + ("alle messbaren Punkte bestanden - jetzt Belegbilder und Film in Handygroesse ansehen" if alle else
                                        "nicht liefern; die Punkte oben beheben und neu messen")]
    open(os.path.join(aus, "bericht.txt"), "w", encoding="utf-8").write("\n".join(zeilen_txt) + "\n")
    json.dump(erg, open(os.path.join(aus, "bericht.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1, default=float)
    print("\n".join(zeilen_txt))
    # Spur je Frame, damit jede Zahl nachpruefbar ist
    namen = sorted({k for z in zeilen for k in z if isinstance(z[k], tuple)})
    with open(os.path.join(aus, "spur.csv"), "w", encoding="utf-8") as f:
        f.write("t,x,y,k,treffer," + ",".join(f"{n}_a,{n}_b,{n}_c" for n in namen) + "\n")
        for z in zeilen:
            f.write(f"{z['t']:.3f},{z['x']:.2f},{z['y']:.2f},{z['k']:.4f},{z['treffer']:.3f}," +
                    ",".join(",".join(f"{v:.3f}" for v in z[n]) for n in namen) + "\n")
    try:
        belege(path, fig, erg, zeilen, aus, W)
    except ImportError:
        print("(Pillow fehlt: keine Belegbilder)")


def belege(path, fig, erg, zeilen, aus, W):
    """Belegbilder: Gesicht in Handygroesse (Video auf 640 px Breite) und Mundformen vergroessert."""
    from PIL import Image, ImageDraw
    T = np.array([z["t"] for z in zeilen]); ref = fig["referenz"]; gx, gy, gw, gh = ref["koerper"]
    s = 640 / W
    def kachel(t, lupe=1.0, teil=None):
        j = int(np.argmin(np.abs(T - t))); z = zeilen[j]; k = z["k"]
        im = ein_frame_rgb(path, t, 640)
        x, y, w, h = z["x"] * s, z["y"] * s, gw * k * s, gh * k * s
        if teil:
            bx, by, bw, bh = fig["teile"][teil]
            x, y, w, h = x + (bx - gx) * k * s, y + (by - gy) * k * s, bw * k * s, bh * k * s
        m = 0.15 * max(w, h)
        c = im.crop((int(x - m), int(y - m), int(x + w + m), int(y + h + m)))
        return c.resize((int(c.width * lupe), int(c.height * lupe)))
    reihen = []
    neutral = ref["zeit"]
    if "blick_max_t" in erg:
        reihen.append(("Blick: neutral / weitester Blick (Handygroesse)", [(neutral, "neutral"), (erg["blick_max_t"], f"{erg['blick_max_t']:.2f} s")], 1.0, None))
    if "braue_max_t" in erg:
        reihen.append(("Brauen: neutral / hoechste Stelle (Handygroesse)", [(neutral, "neutral"), (erg["braue_max_t"], f"{erg['braue_max_t']:.2f} s")], 1.0, None))
    if "mund_gruppen" in erg:
        reihen.append(("Mundumrisse, 3x vergroessert (je Gruppe ein Beispiel)",
                       [(neutral, "zu")] + [(g["t"], f"{g['frames']} Fr.") for g in erg["mund_gruppen"][:7]], 3.0, "mund"))
    bilder = [(titel, [(kachel(t, lupe, teil), lab) for t, lab in items]) for titel, items, lupe, teil in reihen]
    if not bilder:
        return
    breite = max(sum(b.width + 8 for b, _ in r) for _, r in bilder) + 10
    hoehe = sum(max(b.height for b, _ in r) + 44 for _, r in bilder) + 10
    S = Image.new("RGB", (breite, hoehe), (245, 245, 245)); d = ImageDraw.Draw(S); yy = 6
    for titel, r in bilder:
        d.text((8, yy), titel, fill=(0, 0, 0)); yy += 16; xx = 8
        for b, lab in r:
            S.paste(b, (xx, yy)); d.text((xx, yy + b.height + 2), lab, fill=(40, 40, 40)); xx += b.width + 8
        yy += max(b.height for b, _ in r) + 28
    S.save(os.path.join(aus, "belege.png"))


VORLAGE = {
    "referenz": {"zeit": 0.0, "koerper": [0, 0, 300, 300]},
    "gesicht_hoehe_px": 150,
    "augen_art": "knopf",
    "auge_durchmesser_px": 18,
    "braue_dicke_px": 12,
    "teile": {"pupille_l": [0, 0, 20, 20], "pupille_r": [0, 0, 20, 20],
              "braue_l": [0, 0, 50, 20], "braue_r": [0, 0, 50, 20],
              "mund": [0, 0, 60, 40], "kinn": [0, 0, 40, 30], "schnurrbart": [0, 0, 40, 20]},
    "haut": [0, 0, 20, 15],
    "sprechen": [0.0, 10.0],
    "schnitte": [{"von": 0.0, "bis": 10.0, "koerper": [0, 0, 300, 300]}],
    "grenzen": {},
    "_hinweise": {
        "referenz": "Zeit eines neutralen Bildes (Mund zu, Blick geradeaus); koerper = Box um die ganze Figur [x, y, b, h]",
        "gesicht_hoehe_px": "Oberkante Brauen bis Kinn bzw. Bartspitze, im Referenzbild",
        "augen_art": "knopf (ohne Augenweiss) oder mit_weiss",
        "teile": "Boxen im Referenzbild; mund = geschlossener Mund mit etwas Rand; kinn und schnurrbart optional",
        "haut": "kleine Box glatter Haut nahe am Gesicht (Mundinneres ist dunkler als die Haut)",
        "schnitte": "je Einstellung von/bis und die Koerperbox am Anfang der Einstellung"
    },
}


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    a = sub.add_parser("schnitte"); a.add_argument("video"); a.add_argument("--aus", default="pruefung")
    b = sub.add_parser("messen"); b.add_argument("video"); b.add_argument("figur"); b.add_argument("--aus", default="pruefung")
    b.add_argument("--laute", help="Mundformen je Zeit: Rhubarb-TSV (zeit<TAB>form) oder mundformen.py-TSV")
    sub.add_parser("vorlage")
    args = ap.parse_args()
    if args.cmd == "vorlage":
        print(json.dumps(VORLAGE, ensure_ascii=False, indent=1)); return
    if args.cmd == "schnitte":
        os.makedirs(args.aus, exist_ok=True); liste, fps = schnitte(args.video)
        for i, (a0, a1) in enumerate(liste):
            mitte = (a0 + a1) / 2; fn = os.path.join(args.aus, f"schnitt_{i + 1:02d}_{mitte:.2f}s.png")
            try:
                gitterbild(args.video, mitte, fn)
            except ImportError:
                fn = "(Pillow fehlt)"
            print(f"Schnitt {i + 1}: {a0:.2f}-{a1:.2f} s  Standbild: {fn}")
        return
    fig = json.load(open(args.figur, encoding="utf-8"))
    messen(args.video, fig, args.aus, args.laute)


if __name__ == "__main__":
    try:
        main()
    except BrokenPipeError:
        pass
