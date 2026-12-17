# Edy: die Koffer-Figur

Alles, was speziell für Edy gilt. Die allgemeinen Regeln stehen in den
anderen Dateien; hier steht, wie sie für Edy zusammenkommen.

## Inhalt

1. Was bekannt ist und was noch fehlt
2. Grundsatz: Der ganze Koffer spielt
3. Diagnose: Warum wirkt er starr?
4. Zielaufbau in After Effects
5. Ablauf von der PSD bis zum Render
6. Startwerte
7. Satzarten und Körpersprache
8. Was Edy nicht tut
9. Wenn Edy in Character Animator bleiben soll

## 1. Was bekannt ist und was noch fehlt

**Bekannt:** Illustrierter Koffer mit Augen, Brauen, Bart und sprechendem
Mund. Keine Hände, keine Beine. Lip Sync aus Character Animator ist gut.
Die Bewegung wirkt zu starr. Ziel: plastischer, elastischer, natürlicher.
Gearbeitet wird in Photoshop, Character Animator und After Effects.
Eine Fassung (Dezember 2026, englischer Sprecher, 46 s) wurde in HyperFrames
als HTML gebaut und gerendert; dafür gilt `html-hyperframes.md`.

**Was an dieser Fassung auffiel** (Bild für Bild angesehen, Mund gegen Ton
gemessen) und was künftig zu prüfen ist:

- Körper ruhig und ohne Takt-Zucken, Blinzeln an Gedankenwechseln, Auftritt
  mit Bewegungsunschärfe: gut.
- Mund war ein ovales Loch, das nur größer und kleiner wurde, keine echten
  Mundformen; schloss in einer Einstellung nie (auch nicht bei
  „business“, „partner“) und stand in Pausen halb offen; dort lief er dem
  Ton etwa 8 Frames hinterher.
- Bart und Schnurrbart standen beim Sprechen still.
- **Doppelbart:** Um den Mund lag eine glatte graue Fläche mit harter Kante
  und ohne Haarstruktur zwischen Schnurrbart und Bart, vermutlich der
  Abdeckflicken der Mundbilder (`photoshop.md` §5).
- Brauen die ganze Zeit besorgt, auch bei „Hi, I'm Eddie“; Blick immer starr
  nach vorn, nie zu den Tafeln.

**Vor der ersten Änderung klären oder ansehen** (nicht raten):

- Ebenenbaum der PSD (`scripts/ps_ebenen_pruefen.jsx` liefert ihn als
  Text) oder ein Screenshot der Ebenen.
- Gibt es Griff, Rollen, Deckel, Riemen? (Mögliche Nachschwing-Teile.)
- Kommt die Körperbewegung heute aus Character Animator (Webcam, Speech-
  Aware, Replays) oder ist sie in After Effects gekeyt?
- Bildrate, Ausgabegröße, Hintergrund oder Alpha, AE- und Ch-Version.
- Ein kurzer Render-Ausschnitt der jetzigen Fassung, um die Starre zu sehen.

## 2. Grundsatz: Der ganze Koffer spielt

Ohne Hände gibt es keine Gesten. Der Körper übernimmt sie:

| Mensch | Edy |
|---|---|
| Nicken | Neigung nach vorn aus dem Boden, kurzes Stauchen |
| Betonen mit der Hand | Stauchen auf dem operativen Wort |
| Einatmen, Aufmerksamkeit | leichtes Strecken nach oben |
| Kopf schief, Zweifel | seitliche Neigung, eine Braue hoch |
| Freude, Begrüßung | kleiner Hüpfer mit Landung |
| Zurückweichen | Neigung nach hinten, Brauen runter |
| Kiefer beim Sprechen | Bart wird bei offenen Vokalen länger, Schnurrbart hebt sich; bei M/B/P alles zu |
| Blick zum Gesprächspartner, zum Bild | Augen wandern zu Tafel oder Grafik, kurz bevor sie erscheint, dann zurück zum Zuschauer |

Das Gesicht ist auf den Koffer gedruckt und muss jede Verformung mitmachen.
Darum liegen Körper und Gesicht in **einer** Unterkomposition, die als Ganzes
verformt wird (`ae-verformung-und-rig.md` §1).

**Das Gesicht spielt mit, nicht nur der Mund.** Edys menschlichster Teil
ist sein Gesicht. Was eine sprechende Figur lebendig macht, steht in
`gesicht-und-sprechen.md`: Bart als Kiefer, Mund schließt bei M/B/P und in
Pausen, Blick wandert zu den Grafiken, Brauen wechseln mit jedem Gedanken,
Grundausdruck freundlich statt besorgt.

## 3. Diagnose: Warum wirkt er starr?

Den Render Frame für Frame ansehen und abhaken:

1. **Nur starrer Block?** Bewegt sich der Koffer nur über Position und
   Drehung, nie in der Form → Stauchen und Strecken mit Volumenerhalt.
2. **Gleichförmig oder ruckelig?** Kommt die Bewegung aus Webcam oder
   Speech-Aware Animation (ruckelt seit Ch 23.0) → Körper in AE neu führen.
3. **Geklebt?** Bewegen sich Brauen, Bart und Körper im selben Frame →
   Versatz: Brauen 1–2 f vorher, Bart 2–3 f danach.
4. **Jede Silbe gleich?** → nur operative Wörter, ein großer Akzent pro Satz.
   Die Bewegung kommt aus dem Gedanken, nicht aus der Betonung
   (`regie-und-gespuer.md`).
5. **Harte Keys?** Lineare Keys, keine Vorbereitung, kein Überschwingen →
   Easing, Vorbereitung 3–6 f, Ausschwingen.
6. **Tot oder Schleife im Halten?** → Augen und Ausschwingen statt Stillstand
   oder Dauerschleife.
7. **Scharfe Einzelbilder bei schneller Bewegung?** → Bewegungsunschärfe.
8. **Mund spät?** → 1–2 f nach vorn.
9. **Kippt um die Mitte?** → Ankerpunkt an die Unterkante.
10. **Gesicht rutscht?** → Gesicht in die verformte Unterkomposition.
11. **Zuckt in Abständen, wirkt mechanisch?** Technisch sauber, aber jede
    Betonung sieht gleich aus, kommt in ähnlichen Abständen und kehrt danach
    zur Mitte zurück; Neigung wechselt stur links/rechts. → Regie-Durchgang:
    pro Gedanke eine **Haltung**, die bleibt; Gesten nach Bedeutung wählen;
    nur ein Akzent pro Satz; geplante Ruhe. Rig mit dem Gesten-Kern
    (`regie-und-gespuer.md` §1–§5, `expressions.md` §2b). Prüfen mit Takt-,
    Mitte-, Gleichheits- und Stummfilm-Test (`regie-und-gespuer.md` §8).

Meist sind es 1, 3, 4, 6 und 11 zusammen. Die Schnellkur in `rezepte.md` §1
deckt sie in dieser Reihenfolge ab.

## 4. Zielaufbau in After Effects

```
Edy Szene (25 fps)
├─ Steuerung            Nullobjekt mit allen Reglern (edy_rig.jsx)
├─ Audio Amplitude      optional, aus „Audio in Keyframes konvertieren“
├─ Sprecher-Ton
├─ Edy Körper           Unterkomposition; Ankerpunkt unten Mitte;
│                       Skalierung/Drehung per Expression
│   ├─ Bart             Ankerpunkt am Ansatz; hängt dem Ansatz in der Szene nach
│   ├─ Brauen L / R     Position aus „Kanal Brauen“, 2 f vor dem Körper,
│   │                   rechte Braue 1 f später und kleiner
│   ├─ Augen            Blinzeln per Marker oder Ebenen-Tausch
│   ├─ Mund             Unterkomposition mit Zeitverzerrung (Viseme aus Ch)
│   └─ Koffer           Grafik (Deckel, Schale, Griff …)
├─ Schatten             Ellipse, an Körperbreite gekoppelt, nicht geparentet
└─ Hintergrund
```

Kompositionsmarker der Szene tragen die **Gesten** (`kippen r`, `denken`,
`betonen`, `aufrichten + schuetteln` …, Liste in `expressions.md` §2b)
und die Augen (`Blinzeln`, `Blinzeln lang`, `Gedanke`). Ein hörbares
Einatmen vor dem Satz: `aufrichten 0.4 langsam` kurz davor. Alte Marker
`A`/`a` gelten weiter als `betonen 1` / `betonen 0.4`.

## 5. Ablauf von der PSD bis zum Render

0. **Sichern:** Projekt und PSD mit Versionsnummer kopieren.
1. **Photoshop:** `ps_ebenen_pruefen.jsx`, Bericht lesen. Flächen unter
   Brauen, Bart und Mund ausmalen (bei Stauchen werden Ränder sichtbar).
   Grafik in 2× Ausgabegröße. (`photoshop.md` §4, §9)
2. **Character Animator:** Lip Sync berechnen, ausdünnen, **Copy Visemes for
   After Effects**. (`character-animator.md` §5, `ch-nach-ae.md`)
3. **After Effects, Mund:** `mund_komposition.jsx`, Zeitverzerrung,
   Einfügen, Werte prüfen, Testsatz.
4. **After Effects, Körper:** Gesicht und Koffer in „Edy Körper“, in die
   Szene, Ebene auswählen, `edy_rig.jsx`. Log lesen. Beim Anleiten dazusagen:
   Das Gesicht muss in „Edy Körper“ bleiben, weil nur diese Ebene gestaucht
   und geneigt wird; Augen, Brauen oder Mund außerhalb würden stehen bleiben
   und über den Koffer rutschen.
5. **Regie-Durchgang** vor jedem Marker: Text in Gedanken teilen, pro
   Gedanke Haltung und höchstens eine Geste wählen, Ruhe planen, als Tabelle
   mit Begründung zeigen (`regie-und-gespuer.md` §3). Erst nach Freigabe
   weiter.
6. **Marker setzen:** aus der Regie-Tabelle eine Textliste `regie.txt`
   (Zeit, Geste, optional Dauer) und `regie_marker.jsx` laufen lassen, oder
   von Hand mit Ziffernblock-\* (`rezepte.md` §2). Dann abspielen und die
   vier Tests machen; einzelne Gesten über Stärke, `schnell`/`langsam` und
   Markerzeit justieren. Von Hand gekeyte Posen auf Drehung/Position wirken
   zusätzlich (die Expressions rechnen auf `value`).
7. **Feinschliff:** Bart-Nachlauf prüfen, Blinzeln auf Gedankenwechsel,
   Augen im Halten, Schatten, Bewegungsunschärfe.
8. **Render und Abnahme:** am fertigen Video messen (`abnahme-messen.md`,
   `scripts/abnahme_messen.py`). Edy hat Knopfaugen: Blick = ganzes
   Augenpaar ≥ 1 Augendurchmesser plus Hinwendung des Koffers.

**Altes Rig aufrüsten:** Wurde `edy_rig.jsx` schon früher ausgeführt (Regler
„Akzent A %“ usw.), im Skript oben `UEBERSCHREIBEN = true` setzen und erneut
ausführen. Dann ersetzt es die Expressions und stellt „Vorbereitung %“ vom
alten Wert 50 auf 30; die alten Regler werden nicht mehr gelesen und können
danach gelöscht werden. Vorher Projekt mit Versionsnummer sichern.

## 6. Startwerte

Regler auf „Steuerung“ (von `edy_rig.jsx` angelegt):

| Regler | Start | Bereich | Wirkung |
|---|---|---|---|
| Gesten Staerke % | 100 | 60 … 130 | alle Gesten größer oder kleiner |
| Gesten Tempo % | 100 | 70 … 130 | unter 100 langsamer, ruhiger |
| Variation % | 20 | 10 … 35 | Streuung von Stärke und Tempo je Marker |
| Vorbereitung % | 30 | 0 … 60 | Ausholen vor einer Geste |
| Nachgeben % | 10 | 0 … 20 | Einsinken in eine gehaltene Haltung |
| Ueberschwingen % | 100 | 40 … 150 | Nachfedern der Gesten |
| Vorlauf zum Ton Frames | 3 | 1 … 5 | Gipfel so viele Frames vor dem Marker |
| Weg px | 20 | 10 … 40 | seitlicher Weg bei `zeigen`, `zurueck`, `huepfen` |
| Stauchen % | 0 | −10 … 10 | gehaltene Grundform; + gestaucht |
| Ton-Anteil % | 0 | 0 … 3 | feines Mitschwingen mit der Lautstärke |
| Ton unten / oben | 4 / 14 | aus dem Diagramm | Lautstärkebereich, der wirkt |
| Brauen Vorlauf Frames | 2 | 1 … 3 | Brauen führen den Körper |
| Brauen px | 6 | 3 … 10 | Weg der Brauen bei Wert 1 |
| Bart Nachlauf Frames | 3 | 2 … 5 | wie lange der Bart hinterherhängt |
| Bart Zug Grad pro px | 0,2 | 0,05 … 0,4 | wie stark der Bart bei seitlicher Bewegung des Ansatzes zurückbleibt |
| Bart Dehnen % pro px | 0,15 | 0 … 0,3 | wie stark der Bart bei Auf und Ab kurz länger oder kürzer wird (Fläche bleibt) |
| Kiefer Dehnen % | 6 | 3 … 10 | so viel länger wird der Bart bei weit offenem Mund („Aa“); der Bart ist der Kiefer |
| Schnurrbart px | 4 | 2 … 6 | Schnurrbart hebt sich bei offenem Mund, drückt bei M/B/P nach unten |
| Schnurrbart breit % | 5 | 0 … 8 | Schnurrbart breiter bei E/I, schmaler bei U/O |
| Mund Glaetten Frames | 1 | 0 … 2 | Kiefer gleitet über so viele Frames; 0 = harte M-Schlüsse |

Die Bart-Werte „Zug“ und „Dehnen pro px“ hängen von Edys Größe im Bild ab (Pixel): Ist er groß
im Bild, kleiner stellen. Beim Umstieg vom alten Rig stellt `edy_rig.jsx`
den alten Wert 0,05 auf 0,2, weil die neue Messung anders rechnet.

Dazu die sechs Kanal-Regler (Kanal Neigung, Hoehe, Naehe, X, Y, Brauen): Sie
rechnen die Gesten aus und werden **nicht** von Hand gestellt.

Weitere Werte: Brauen 1–2 f vor dem Körper; Blinzeln 2 · 1 · 3 Frames
(lang 3 · 2 · 4); Mund 1–2 f vor dem Ton; Bewegungsunschärfe 180° / −90°;
beim Sprechen ±2–4 % Verformung, bei Hüpfern ±6–10 %.

## 7. Satzarten und Körpersprache [Empf.]

Ausgangspunkt, nicht Schablone: Entscheidend ist der Gedanke hinter dem Satz
(`regie-und-gespuer.md` §2–§5). Pro Satz höchstens **ein** Akzent.

| Satzart | Haltung (Marker am Gedankenanfang) | Akzent | Gesicht |
|---|---|---|---|
| Aussage, Erklärung | `vor 0.6` zum Zuschauer | `betonen` auf dem einen Kernwort | Brauen führen den Akzent (automatisch); erscheint eine Tafel, Blick kurz hin und zurück |
| Frage | `kippen` zur Seite, bis zur Antwort halten | keiner, die Neigung ist die Frage | Brauen hoch, am Ende halten |
| Aufzählung | `mitte` oder leichte Haltung | `nicken 0.5` je Punkt, **ohne** Seitenwechsel; den letzten Punkt etwas stärker | kleine Blicksprünge |
| „alle“, „überall“ | – | `fegen` | Blick folgt |
| Verneinung, Korrektur | `aufrichten` | `schuetteln` oder `hart` | Brauen runter, dann hoch |
| Warnung, Achtung | `zurueck`, dann `vor` | `hart` auf dem Warnwort | Brauen zusammen und runter |
| Überraschung | `zurueck` | – | Brauen hoch, `Blinzeln` |
| Begrüßung, Freude | `aufrichten` | `huepfen` (einmal pro Szene) | Brauen hoch, Lächeln-Visem wenn vorhanden |
| Nachdenken | `denken` | keiner | Blick zur Seite, `Blinzeln lang` |
| Themenende | `mitte` oder `sacken 0.5` | – | Blinzeln |

## 8. Was Edy nicht tut

- Kein Atmen, Schweben oder Pulsieren als Dauerschleife.
- Nicht auf jeder Silbe wippen; keine Geste in festen Abständen.
- Nicht nach jeder Geste zur Mitte zurück; Haltungen bleiben.
- Nicht links/rechts im Wechsel neigen.
- Keine Gummi-Verformung über 10 %; er ist ein Koffer, kein Ball.
- Brauen nie spiegelgleich und nie im selben Frame.
- Deckel oder Griff nicht flattern lassen: Nachschwingen ja, Zappeln nein.
- Nicht mit halb offenem Mund in Pausen stehen; nicht mit starrem Bart
  sprechen.
- Nicht die ganze Zeit dieselbe Brauen-Stellung (etwa dauernd besorgt) und
  nicht die ganze Zeit starr geradeaus schauen.

## 9. Wenn Edy in Character Animator bleiben soll

Wenn kein After Effects gewünscht ist: Puppet-Rezept in
`character-animator.md` §10 und die Liste „Weniger steif“ §7. Dort zusätzlich:

- Speech-Aware Animation aus (ruckelt); Kopf und Körper lieber mit Face
  von Hand oder Replays.
- Breathe nicht als sichtbare Dauerbewegung nutzen.
- Bart mit Physics/Dangle, Smoothing ≥ 60 %.

Die Grenze bleibt: Frame-genaue Akzente, Überlappung und
Bewegungsunschärfe gehen in After Effects besser.
