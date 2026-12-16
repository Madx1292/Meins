#!/usr/bin/env python3
"""Mundformen aus Wortzeiten: Text + Wortanfang/-ende -> Mundform-Liste.

Ohne Zusatzpakete (nur Python 3). Ersatz, wenn weder Character Animator
noch Rhubarb Lip Sync laufen kann (z. B. im Chat ohne PC). Rhubarb ist
genauer, weil es den Ton analysiert; dieses Skript schaetzt die Laute aus
den Buchstaben und verteilt sie ueber die Wortdauer.

Mundformen wie bei Rhubarb Lip Sync (Preston Blair):
  A  geschlossen (M, B, P)            B  leicht offen, Zaehne zu (K, S, T, ee)
  C  offen (e, ae)                    D  weit offen (a)
  E  leicht rund (o, er)              F  gespitzt (u, oo, w)
  G  F/V (Oberzaehne auf Unterlippe)  H  L (Zunge oben)
  X  Ruhe (Pause)

Eingabe: Wortzeiten als TSV (Start, Ende, Wort; Sekunden) oder JSON
  (Liste von {"start","end","word"} bzw. {"words":[...]}).
Ausgabe: JSON mit Cues (Zeit, Form, Kiefer, Schnurrbart) oder TSV.

Beispiel:
  python3 mundformen.py woerter.tsv --sprache en --fps 30 > mund.json
  python3 mundformen.py woerter.tsv --sprache de --format tsv

Regeln, die das Skript umsetzt (Begruendung in references/gesicht-und-sprechen.md):
  - Mund 1-2 Frames VOR dem Ton (--vorlauf, Standard 1 Frame).
  - Jede Form steht mindestens --min-halten Frames (Standard 2);
    Ausnahme: Verschluss A (M/B/P) und G (F/V) werden nie weggelassen.
  - Gleiche Formen hintereinander werden zusammengefasst.
  - In Pausen ab --pause Sekunden geht der Mund in Ruhe (X).
  - Jede Form bringt Kiefer- und Schnurrbartwerte mit: Bei Figuren mit
    Bart ist der Bart der Kiefer und muss mitgehen.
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
    "H": (0.35, 0.25, 0.10),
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
        ("a", "C", 2), ("e", "C", 2), ("i", "C", 2), ("o", "E", 2), ("u", "C", 2), ("y", "B", 2),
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


def lies_woerter(pfad):
    text = sys.stdin.read() if pfad == "-" else open(pfad, encoding="utf-8").read()
    text = text.strip()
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
        return woerter
    woerter = []
    for zeile in text.splitlines():
        teile = zeile.split("\t")
        if len(teile) >= 3:
            try:
                woerter.append((float(teile[0]), float(teile[1]), teile[2].strip()))
            except ValueError:
                continue  # Kopfzeile
    return woerter


def berechne(woerter, sprache, fps, vorlauf, min_halten, pause):
    fd = 1.0 / fps
    roh = []  # (zeit, form)
    letzte_ende = None
    for start, ende, wort in woerter:
        if letzte_ende is not None and start - letzte_ende >= pause:
            roh.append((letzte_ende + 2 * fd, "X"))  # kurz nachklingen, dann Ruhe
        lt = laute(wort, sprache)
        summe = float(sum(g for _, g in lt))
        dauer = max(ende - start, fd * len(lt))
        t = start
        for form, gew in lt:
            roh.append((t, form))
            t += dauer * gew / summe
        letzte_ende = ende
    if letzte_ende is not None:
        roh.append((letzte_ende + 2 * fd, "X"))
    # auf Frames runden, Vorlauf
    cues = [(max(0, int(round(t * fps)) - vorlauf), form) for t, form in roh]
    return aufraeumen(cues, min_halten)


def aufraeumen(cues, min_halten):
    """Gleiche Nachbarn zusammenfassen, Zeitkollisionen loesen, Mindestdauer
    sichern. Verschluss A und F/V G bleiben immer (mindestens 2 Frames)."""
    cues = list(cues)
    while True:
        fix = False
        for i in range(len(cues)):
            f, form = cues[i]
            if i > 0 and cues[i - 1][1] == form:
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
                        cues[i + 1] = (f + 2, cues[i + 1][1])
                    elif i > 0 or form == "X":
                        del cues[i]
                    else:
                        del cues[i + 1]
                    fix = True
                    break
        if not fix:
            return cues


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("woerter", help="Wortzeiten (TSV oder JSON), '-' = stdin")
    ap.add_argument("--sprache", choices=["en", "de"], default="de")
    ap.add_argument("--fps", type=float, default=30)
    ap.add_argument("--vorlauf", type=int, default=1, help="Frames vor dem Ton (1-2)")
    ap.add_argument("--min-halten", type=int, default=2, help="Mindestdauer einer Form in Frames")
    ap.add_argument("--pause", type=float, default=0.25, help="ab so vielen Sekunden Luecke: Ruhe (X)")
    ap.add_argument("--format", choices=["json", "tsv"], default="json")
    a = ap.parse_args()
    woerter = lies_woerter(a.woerter)
    if not woerter:
        sys.exit("Keine Wortzeiten gefunden (TSV: Start<TAB>Ende<TAB>Wort).")
    cues = berechne(woerter, a.sprache, a.fps, a.vorlauf, a.min_halten, a.pause)
    if a.format == "tsv":
        print("zeit\tframe\tform\tkiefer\tschnurrbart_hoch\tschnurrbart_breit")
        for f, form in cues:
            k, h, b = FORMWERTE[form]
            print(f"{f / a.fps:.3f}\t{f}\t{form}\t{k}\t{h}\t{b}")
        return
    out = {
        "fps": a.fps,
        "vorlauf_frames": a.vorlauf,
        "quelle": "geschaetzt aus Schreibung (mundformen.py); Rhubarb ist genauer",
        "cues": [
            {"t": round(f / a.fps, 4), "form": form, "kiefer": FORMWERTE[form][0],
             "schnurrbart_hoch": FORMWERTE[form][1], "schnurrbart_breit": FORMWERTE[form][2]}
            for f, form in cues
        ],
    }
    json.dump(out, sys.stdout, ensure_ascii=False, indent=1)
    print()


if __name__ == "__main__":
    main()
