#!/usr/bin/env python3
"""Mundformen aus Wortzeiten: Text + Wortanfang/-ende -> Mundform-Liste.

Ohne Zusatzpakete (nur Python 3). Ersatz, wenn weder Character Animator
noch Rhubarb Lip Sync laufen kann (z. B. im Chat ohne PC). Rhubarb ist
genauer, weil es den Ton analysiert; dieses Skript schaetzt die Laute aus
den Buchstaben und verteilt sie ueber die Wortdauer. Gegen Rhubarb an
einer 46-s-Sprachaufnahme (Englisch) gemessen: Verschluesse M/B/P zu 87 %
getroffen (Rhubarb phonetisch: 80 %), gleiche Form in 45-48 % der Frames
(Rhubarb Englisch gegen Rhubarb phonetisch: 70 %).

Mundformen wie bei Rhubarb Lip Sync (Preston Blair):
  A  geschlossen (M, B, P)            B  leicht offen, Zaehne zu (K, S, T, ee)
  C  offen (e, ae)                    D  weit offen (a)
  E  leicht rund (o, er)              F  gespitzt (u, oo, w)
  G  F/V (Oberzaehne auf Unterlippe)  H  L (Zunge oben)
  X  Ruhe (Pause)

Eingabe: Wortzeiten als TSV (Start, Ende, Wort; Sekunden) oder JSON
  (Liste von {"start","end","word"} bzw. {"words":[...]}, auch das Format
  von "hyperframes transcribe": [{"id","text","start","end"}]).
  Oder eine fertige Rhubarb-Ausgabe (JSON mit "mouthCues" oder TSV
  "Zeit<TAB>Form"): Dann werden nur Vorlauf und Mindestdauer angewandt und
  die Werte ergaenzt; der Dateipfad aus Rhubarbs "metadata" wird verworfen.
Ausgabe: JSON mit Cues (Zeit, Form, Kiefer, Schnurrbart) oder TSV.

Beispiel:
  python3 mundformen.py woerter.tsv --sprache en --fps 30 > mund.json
  python3 mundformen.py woerter.tsv --sprache de --format tsv
  python3 mundformen.py rhubarb_mund.json --fps 30 --ton ton.wav > mund.json

Regeln, die das Skript umsetzt (Begruendung in references/gesicht-und-sprechen.md):
  - Mund 1-2 Frames VOR dem Ton (--vorlauf, Standard 1 Frame).
  - Jede Form steht mindestens --min-halten Frames (Standard 2);
    Ausnahme: Verschluss A (M/B/P) und G (F/V) werden nie weggelassen.
  - Gleiche Formen hintereinander werden zusammengefasst.
  - Pausen (Rhubarb): unter 0,12 s Form halten, bis --pause (0,35 s)
    entspannen, darueber Ruhe-Mund (X). Kein halb offener Mund in Pausen.
  - Der Mund ploppt auf und schliesst langsam: Zwischenform C vor dem
    Schliessen aus D, E vor einem gespitzten F.
  - Jede Form bringt Kiefer- und Schnurrbartwerte mit: Bei Figuren mit
    Bart ist der Bart der Kiefer, der Schnurrbart die Lippen.
  - Staerke: unbetonte Funktionswoerter ("the", "und") kleiner; mit --ton
    statt dessen nach Lautstaerke (leise Silben klein, laute gross; JALI).
    Verschluesse A und G bleiben immer voll.
"""
import argparse
import json
import sys

# Kiefer 0..1 (wie weit Bart/Kinn nach unten geht), Schnurrbart hoch (-1..1,
# + = hebt sich, - = drueckt runter), Schnurrbart breit (-1..1, - = schmal/gespitzt)
FORMWERTE = {
    "X": (0.00, 0.00, 0.00),
    "A": (0.00, -0.35, 0.05),
    "B": (0.15, 0.10, 0.30),
    "C": (0.55, 0.35, 0.25),
    "D": (1.00, 0.60, 0.10),
    "E": (0.45, 0.25, -0.15),
    "F": (0.30, 0.05, -0.45),
    "G": (0.10, -0.15, 0.10),
    "H": (0.65, 0.35, 0.10),  # L: mindestens so offen wie C (Rhubarb)
}

# Buchstabengruppen -> Form; laengste Treffer zuerst. Gewicht = relative Dauer.
REGELN = {
    "en": [
        ("ough", "E", 2), ("augh", "E", 2), ("tion", "B", 2), ("sion", "B", 2),
        ("ee", "B", 2), ("ea", "B", 2), ("ie", "B", 2), ("ey", "B", 2),
        ("oo", "F", 2), ("ou", "F", 2), ("ow", "F", 2), ("oa", "F", 2), ("ew", "F", 2),
        ("ai", "C", 2), ("ay", "C", 2), ("au", "E", 2), ("aw", "E", 2), ("oi", "E", 2), ("oy", "E", 2),
        ("ar", "D", 2), ("er", "E", 2), ("ir", "E", 2), ("ur", "E", 2), ("or", "E", 2),
        ("igh", "D", 2), ("ph", "G", 1), ("wh", "F", 1), ("qu", "F", 1), ("th", "B", 1), ("sh", "B", 1),
        ("ch", "B", 1), ("ck", "B", 1), ("ng", "B", 1), ("ll", "H", 1),
        ("mm", "A", 1), ("bb", "A", 1), ("pp", "A", 1), ("ff", "G", 1),
        ("m", "A", 1), ("b", "A", 1), ("p", "A", 1), ("f", "G", 1), ("v", "G", 1),
        ("w", "F", 1), ("l", "H", 1),
        ("a", "C", 2), ("e", "C", 2), ("i", "B", 2), ("o", "E", 2), ("u", "C", 2), ("y", "B", 2),
    ],
    "de": [
        ("sch", "B", 1), ("tsch", "B", 1), ("ie", "B", 2), ("ei", "C", 2), ("ai", "C", 2),
        ("au", "D", 2), ("eu", "E", 2), ("äu", "E", 2), ("aa", "D", 2), ("ah", "D", 2),
        ("ee", "C", 2), ("eh", "C", 2), ("oo", "E", 2), ("oh", "E", 2), ("uh", "F", 2),
        ("ih", "B", 2), ("er", "C", 2), ("pf", "A", 1), ("ph", "G", 1), ("ch", "B", 1),
        ("ck", "B", 1), ("ng", "B", 1), ("qu", "B", 1), ("ll", "H", 1),
        ("mm", "A", 1), ("bb", "A", 1), ("pp", "A", 1), ("ff", "G", 1),
        ("m", "A", 1), ("b", "A", 1), ("p", "A", 1), ("f", "G", 1), ("v", "G", 1),
        ("w", "G", 1), ("l", "H", 1),
        ("a", "D", 2), ("ä", "C", 2), ("e", "C", 2), ("i", "B", 2), ("o", "E", 2),
        ("ö", "E", 2), ("u", "F", 2), ("ü", "F", 2), ("y", "B", 2),
    ],
}
KONSONANT_REST = "B"  # t, d, n, s, z, k, g, c, j, r, x, h ...


VOKALE = "aeiouyäöü"


def laute(wort, sprache):
    """Wort -> Liste (Form, Gewicht). Grobe Schaetzung aus der Schreibung."""
    roh = wort.lower().strip(".,!?;:\"()")
    w = "".join(ch for ch in roh if ch.isalpha() or ch in "äöüß'").replace("'", "")
    ersatz = {}  # Index -> Form (lange Vokale im Englischen)
    if sprache == "en":
        if roh in ("i", "i'm", "i'll", "i've", "i'd"):
            ersatz[0] = "D"
        if len(w) >= 3 and w.endswith("e") and w[-2] not in VOKALE and w[-3] in "aeiou":
            ersatz[len(w) - 3] = {"a": "C", "e": "B", "i": "D", "o": "F", "u": "F"}[w[-3]]
            w = w[:-1]  # stummes e: "make", "time", "home"
        elif len(w) > 3 and w.endswith("e") and w[-2] not in VOKALE:
            w = w[:-1]
        if len(w) == 2 and w[1] in "eio" and w[0] not in VOKALE:
            ersatz[1] = {"e": "B", "i": "D", "o": "F"}[w[1]]  # "hi", "go", "me"
        if 2 <= len(w) <= 3 and w.endswith("y") and w[-2] not in VOKALE:
            ersatz[len(w) - 1] = "D"  # "my", "by", "why", "try"
    regeln = REGELN[sprache]
    i, out = 0, []
    while i < len(w):
        for muster, form, gew in regeln:
            if w.startswith(muster, i):
                if len(muster) == 1 and i in ersatz:
                    form = ersatz[i]
                out.append((form, gew))
                i += len(muster)
                break
        else:
            if w[i] != "h":  # h hat keine eigene Form, der Mund nimmt den naechsten Laut
                out.append((KONSONANT_REST, 1))
            i += 1
    if not out:
        out.append(("C", 1))
    return out


def lies_rhubarb(text):
    """Rhubarb-Ausgabe (JSON mit mouthCues oder TSV Zeit<TAB>Form) -> [(zeit, form)] oder None."""
    if text.startswith("{"):
        daten = json.loads(text)
        if isinstance(daten, dict) and "mouthCues" in daten:
            return [(float(c["start"]), str(c["value"]).upper()) for c in daten["mouthCues"]]
        return None
    zeilen = [z.split("\t") for z in text.splitlines() if z.strip()]
    if zeilen and all(len(z) == 2 and z[1].strip().upper() in FORMWERTE for z in zeilen):
        return [(float(z[0]), z[1].strip().upper()) for z in zeilen]
    return None


def lies_woerter(pfad):
    text = sys.stdin.read() if pfad == "-" else open(pfad, encoding="utf-8").read()
    text = text.strip()
    rh = lies_rhubarb(text)
    if rh is not None:
        return rh, True
    if text.startswith("[") or text.startswith("{"):
        daten = json.loads(text)
        if isinstance(daten, dict):
            daten = daten.get("words") or daten.get("woerter") or []
        woerter = []
        for d in daten:
            s = d.get("start", d.get("s"))
            e = d.get("end", d.get("e"))
            w = d.get("word", d.get("text", d.get("w", "")))
            woerter.append((float(s), float(e), str(w).strip()))
        return woerter, False
    woerter = []
    for zeile in text.splitlines():
        teile = zeile.split("\t")
        if len(teile) >= 3:
            try:
                woerter.append((float(teile[0]), float(teile[1]), teile[2].strip()))
            except ValueError:
                continue  # Kopfzeile
    return woerter, False


# Unbetonte Funktionswoerter: kleiner Kiefer fuer das ganze Wort (JALI)
FUNKTIONSWOERTER = {
    "en": set("a an the and or to of in on at for it is as by with from that this "
              "your you we be are was has have can its our but if so".split()),
    "de": set("der die das den dem des ein eine einen einem einer und oder zu von in im "
              "an am auf mit fuer für ist es sie wir ich du er man so wie als bei".split()),
}
# Pause 0,12-0,35 s: Mund entspannt sich statt zu schliessen (Rhubarb pauseAnimation)
ENTSPANNT = {"D": "C", "C": "B", "E": "C", "F": "B", "G": "X", "H": "C", "A": "X", "B": "B", "X": "X"}


def berechne(woerter, sprache, fps, vorlauf, min_halten, pause):
    """Wortzeiten -> [(frame, form, staerke)]."""
    fd = 1.0 / fps
    roh = []  # (zeit, form, staerke)
    letzte_ende = None
    for start, ende, wort in woerter:
        if letzte_ende is not None and roh:
            luecke = start - letzte_ende
            if luecke >= pause:                          # lang: Ruhe-Mund
                roh.append((letzte_ende + 2 * fd, "X", 1.0))
            elif luecke >= 0.12:                         # mittel: entspannen
                roh.append((letzte_ende + fd, ENTSPANNT[roh[-1][1]], roh[-1][2]))
            # kurz: vorige Form halten
        roh_wort = wort.lower().strip(".,!?;:\"()")
        st = 0.6 if roh_wort in FUNKTIONSWOERTER[sprache] else 1.0
        lt = laute(wort, sprache)
        summe = float(sum(g for _, g in lt))
        dauer = max(ende - start, fd * len(lt))
        t = start
        for form, gew in lt:
            roh.append((t, form, st))
            t += dauer * gew / summe
        letzte_ende = ende
    if letzte_ende is not None:
        roh.append((letzte_ende + 2 * fd, "X", 1.0))
    cues = [(max(0, int(round(t * fps)) - vorlauf), form, st) for t, form, st in roh]
    return zwischenformen(aufraeumen(cues, min_halten))


def aufraeumen(cues, min_halten):
    """Gleiche Nachbarn zusammenfassen, Zeitkollisionen loesen, Mindestdauer
    sichern. Verschluss A und F/V G bleiben immer (mindestens 2 Frames)."""
    cues = [tuple(c) if len(c) == 3 else (c[0], c[1], 1.0) for c in cues]
    while True:
        fix = False
        for i in range(len(cues)):
            f, form, st = cues[i]
            if i > 0 and cues[i - 1][1] == form:
                vf, vform, vst = cues[i - 1]
                cues[i - 1] = (vf, vform, max(vst, st))
                del cues[i]
                fix = True
                break
            if i > 0 and f <= cues[i - 1][0]:
                if cues[i - 1][1] in "AG" and form not in "AG":
                    del cues[i]
                else:
                    del cues[i - 1]
                fix = True
                break
            if i + 1 < len(cues):
                halten = cues[i + 1][0] - f
                if halten < (2 if form in "AG" else min_halten):
                    if form in "AG":
                        nf, nform, nst = cues[i + 1]
                        cues[i + 1] = (f + 2, nform, nst)
                    elif i > 0 or form == "X":
                        del cues[i]
                    else:
                        del cues[i + 1]
                    fix = True
                    break
        if not fix:
            return cues


def zwischenformen(cues):
    """Der Mund ploppt auf und schliesst langsam (Rhubarb tweening): vor dem
    Schliessen aus D eine C-Phase, vor einem gespitzten F aus C/D eine E-Phase,
    je 2 Frames, wenn die Form davor lang genug steht."""
    aus = []
    for i, (f, form, st) in enumerate(cues):
        aus.append((f, form, st))
        if i + 1 < len(cues):
            nf, nform, nst = cues[i + 1]
            zw = None
            if form == "D" and nform in "AXB":
                zw = "C"
            elif form in "CD" and nform == "F":
                zw = "E"
            if zw and nf - f >= 5:
                aus.append((nf - 2, zw, st))
    return aus


def lautstaerke(pfad, cues, fps):
    """Kiefer nach Lautstaerke (JALI): leise Silben klein, laute gross.
    Liest 16-bit-PCM-WAV ohne Zusatzpakete; gibt je Cue einen Faktor 0.35..1."""
    import array
    import math
    import wave
    with wave.open(pfad, "rb") as w:
        if w.getsampwidth() != 2:
            sys.exit("--ton braucht 16-bit-PCM-WAV (z. B. ffmpeg -i ton.mp3 -ac 1 -ar 16000 ton.wav).")
        sr, kan, n = w.getframerate(), w.getnchannels(), w.getnframes()
        daten = array.array("h", w.readframes(n))
    if sys.byteorder == "big":
        daten.byteswap()
    def db(a, b):
        i0, i1 = max(0, int(a * sr)) * kan, min(n, int(b * sr)) * kan
        if i1 <= i0:
            return -90.0
        teil = daten[i0:i1:max(1, kan)]
        q = sum(x * x for x in teil) / max(1, len(teil))
        return 10 * math.log10(q + 1e-9) - 90.3
    werte = []
    for i, (f, form, st) in enumerate(cues):
        t0 = f / fps
        t1 = cues[i + 1][0] / fps if i + 1 < len(cues) else t0 + 0.1
        werte.append(db(t0, t1 + 2 / fps))   # Mund laeuft vor: Ton etwas laenger lesen
    sprech = sorted(d for d, c in zip(werte, cues) if c[1] not in "AXG" and d > -60)
    if not sprech:
        return [1.0] * len(cues)
    mitte = sprech[len(sprech) // 2]
    return [min(1.0, max(0.35, 0.75 + 0.05 * (d - mitte))) for d in werte]


def werte(form, st):
    """Kiefer, Schnurrbart hoch, Schnurrbart breit fuer eine Form in Staerke st."""
    k, h, b = FORMWERTE[form]
    if form in "AG":           # Verschluesse immer voll, sonst liest man sie nicht
        return k, h, b
    return round(k * st, 3), round(h * st, 3), round(b * (0.5 + 0.5 * st), 3)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("woerter", help="Wortzeiten (TSV oder JSON) oder Rhubarb-Ausgabe, '-' = stdin")
    ap.add_argument("--sprache", choices=["en", "de"], default="de")
    ap.add_argument("--fps", type=float, default=30)
    ap.add_argument("--vorlauf", type=int, default=1, help="Frames vor dem Ton (1-2)")
    ap.add_argument("--min-halten", type=int, default=2, help="Mindestdauer einer Form in Frames")
    ap.add_argument("--pause", type=float, default=0.35,
                    help="ab so vielen Sekunden Luecke: Ruhe-Mund X (0,12 s bis hier: entspannen)")
    ap.add_argument("--ton", help="WAV (16 bit): Kiefer nach Lautstaerke statt nach Wortart")
    ap.add_argument("--format", choices=["json", "tsv"], default="json")
    a = ap.parse_args()
    woerter, ist_rhubarb = lies_woerter(a.woerter)
    if not woerter:
        sys.exit("Keine Wortzeiten gefunden (TSV: Start<TAB>Ende<TAB>Wort).")
    if ist_rhubarb:
        roh = [(max(0, int(round(t * a.fps)) - a.vorlauf), form, 1.0) for t, form in woerter]
        cues = aufraeumen(roh, a.min_halten)
        quelle = "Rhubarb Lip Sync (Vorlauf und Mindestdauer: mundformen.py)"
    else:
        cues = berechne(woerter, a.sprache, a.fps, a.vorlauf, a.min_halten, a.pause)
        quelle = "geschaetzt aus Schreibung (mundformen.py); Rhubarb ist genauer"
    if a.ton:
        fak = lautstaerke(a.ton, cues, a.fps)
        cues = [(f, form, round(x, 2)) for (f, form, _), x in zip(cues, fak)]
        quelle += "; Kiefer nach Lautstaerke"
    if a.format == "tsv":
        print("zeit\tframe\tform\tstaerke\tkiefer\tschnurrbart_hoch\tschnurrbart_breit")
        for f, form, st in cues:
            k, h, b = werte(form, st)
            print(f"{f / a.fps:.3f}\t{f}\t{form}\t{st}\t{k}\t{h}\t{b}")
        return
    liste = []
    for f, form, st in cues:
        k, h, b = werte(form, st)
        liste.append({"t": round(f / a.fps, 4), "form": form, "staerke": st, "kiefer": k,
                      "schnurrbart_hoch": h, "schnurrbart_breit": b})
    out = {"fps": a.fps, "vorlauf_frames": a.vorlauf, "quelle": quelle, "cues": liste}
    json.dump(out, sys.stdout, ensure_ascii=False, indent=1)
    print()


if __name__ == "__main__":
    try:
        main()
    except BrokenPipeError:
        pass
