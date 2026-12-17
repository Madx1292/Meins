# Rezepte, Tipps und Tricks über alle drei Programme

Kurze Abläufe für wiederkehrende Aufgaben. Jedes Rezept verweist auf die
Datei mit den Einzelheiten und Quellen. [Empf.] = eigene Ableitung aus den
Quellen, nicht wörtlich belegt.

## Inhalt

1. Schnellkur: steif → lebendig
2. Regie und Marker: welche Geste wann
3. Lip Sync aus Character Animator übernehmen
4. Lip Sync abnehmen
5. Lebendig halten ohne Schleife
6. Augen, Brauen, Blinzeln
7. Bart: Nachschwingen
8. Hüpfer, Landung, Auftritt
9. Ton als Feinheit, nicht als Motor
10. Kontaktschatten
11. Wann Character Animator, wann After Effects
12. Fehlerbilder und Abhilfe
13. Rendern und Abnahme

## 1. Schnellkur: steif → lebendig [Empf.]

Reihenfolge nach Wirkung pro Aufwand:

1. **Bewegungsunschärfe an** (Ebenen-Schalter + Kompositions-Schalter,
   180° / −90°). Kostet nichts und nimmt sofort die Härte aus jeder Bewegung.
   (`after-effects-grundlagen.md` §4)
2. **Lineare Keys weg:** Alle Keys mit Easy Ease (F9) und im
   Geschwindigkeitsdiagramm einen Einfluss von 60–80 % hinaus, 70–90 % hinein.
   (`after-effects-grundlagen.md` §3)
3. **Regie statt Takt:** Text in Gedanken teilen, pro Gedanke eine
   **Haltung**, die bleibt (kippen, vor, denken …), höchstens ein Akzent pro
   Satz, Ruhe bewusst planen. Als Tabelle mit Begründung zeigen, dann Marker
   setzen und `scripts/edy_rig.jsx` laufen lassen (Gesten-Kern).
   (§2, `regie-und-gespuer.md`, `expressions.md` §2b)
4. **Versatz statt Gleichschritt:** Brauen führen (2 Frames vor dem Körper),
   Neigung folgt, Bart 2–3 Frames danach. Die Bewegung kommt 3 Frames **vor**
   der Silbe. Nichts bewegt sich gleichzeitig mit allem anderen.
5. **Halten statt Stoppen:** Haltung kommt mit kleinem Überschwingen an und
   gibt dann leicht nach; Blinzeln auf Gedankenwechsel.
6. **Kopfwackeln aus Character Animator abschalten**, wenn es ruckelt
   (Speech-Aware Animation ruckelt seit Version 23.0; `character-animator.md`
   §5), und den Körper in After Effects führen.

## 2. Regie und Marker: welche Geste wann

Ausführlich in `regie-und-gespuer.md`; hier die Arbeitsschritte.

1. **Gedanken finden:** Text lesen und in Gedanken teilen (meist ein Satz
   oder Halbsatz). Für jeden Gedanken in einem Wort: Was will Edy? (fragen,
   erklären, warnen, sich freuen, überlegen …)
2. **Haltung wählen:** pro Gedanke eine Haltung (`vor`, `kippen`,
   `aufrichten`, `denken`, `sacken`, `zurueck`, `zeigen`, `mitte`). Marker
   kurz **vor** den Gedankenanfang, auf das erste betonte Wort oder in die
   Atempause davor.
3. **Höchstens einen Akzent pro Satz** auf das Wort, das den Sinn trägt
   (`betonen`, `hart`, `nicken`, `schuetteln`, `fegen`, `huepfen`).
   Unwichtige Sätze bekommen keinen.
4. **Ruhe planen:** Wo steht Edy still und lässt den Satz wirken? Dort
   keinen Marker, nur Augen.
5. **Als Tabelle zeigen** (Zeit · Text · Gedanke · Haltung · Geste · Tempo ·
   Gesicht · Warum) und freigeben lassen.
6. **Marker setzen:** Zeilen wie `2.3 kippen r 0.8` in `regie.txt` neben
   `scripts/regie_marker.jsx` legen und ausführen, oder von Hand: ohne
   ausgewählte Ebene **Ziffernblock-\*** (Kompositionsmarker, nicht
   Ebenenmarker), Doppelklick > Kommentar. Der Marker sitzt auf dem **Vokal**
   des Worts; der Kern legt den Gipfel 3 Frames davor.
7. **Abspielen und die vier Tests:** Takt (ähnliche Abstände?), Mitte (kehrt
   er nach jeder Geste zur Ruhe zurück?), Gleichheit (zwei Gesten gleich?),
   Stummfilm (ohne Ton: versteht man die Haltung?). Korrigieren über Stärke
   (`betonen 0.6`), Tempo (`langsam`, `schnell`) und Markerzeit.
8. Ausgeben: `regie_marker.jsx` mit `MODUS = "ausgeben"` schreibt die
   Marker als Textliste, z. B. für den nächsten Chat.

## 3. Lip Sync aus Character Animator übernehmen

Kurzfassung von `ch-nach-ae.md`:

1. Ch: Lip Sync berechnen (mit Transkript, wenn vorhanden), Visem-Spur
   ausdünnen, prüfen.
2. AE: Mund-Komposition öffnen, `scripts/mund_komposition.jsx` ausführen
   (Viseme im 1-Sekunden-Raster, Neutral bei 0 s).
3. Mund-Komposition in die Körper-Komposition, Zeitverzerrung aktivieren
   (Strg+Alt+T), Zeitmarke auf 0.
4. Ch: Rechtsklick auf die Lip-Sync-Aufnahme > **Copy Visemes for After
   Effects**. AE: Einfügen.
5. Werte prüfen (Sekunden oder Frames?), Keys auf Hold, Testsatz.

Bildrate von Ch-Szene und AE-Komposition muss gleich sein.

## 4. Lip Sync abnehmen

- Mund öffnet **1–2 Frames vor dem Ton**; sonst wirkt er zu spät. Ganze
  Mund-Ebene verschieben, nicht einzelne Keys.
- **M, B, P** mindestens 2 Frames zu.
- Keine 1-Frame-Mundformen außer bei schneller Sprache; sie flackern.
- Laute Stellen dürfen größer sein (offenere Form), leise Passagen kleiner.
- Mundwinkel und Bart reagieren 1–2 Frames später als der Mund. [Empf.]
- Zum Abnehmen: Ton-Vorschau in halber Auflösung, Stelle in Schleife, auf
  die Lippen schauen, nicht auf die Wellenform.

## 5. Lebendig halten ohne Schleife

- Der Halt lebt aus **Augen** (kleine Blicksprünge, Blinzeln) und dem
  **Ausschwingen** des letzten Akzents.
- Kein Atmen, Schweben oder Pulsieren als Dauerschleife. Wenn eine Drift
  nötig ist: ±1°, langsam, unregelmäßig (`expressions.md` §6, ruhige Drift),
  nie ein erkennbarer Takt.
- Statt Hold-Keys im Körper: zwei Keys mit sehr kleiner Änderung und
  langem Ease (Moving Hold).

## 6. Augen, Brauen, Blinzeln

- **Brauen führen:** 1–2 Frames vor dem Körper; links und rechts versetzt
  und unterschiedlich weit; nach oben auseinander, nach unten zusammen.
- **Blinzeln** auf Gedankenwechsel, schnelle Drehungen, große Blickwechsel.
  Normal 2 zu · 1 halten · 3 auf (25 fps); lang 3 · 2 · 4. Marker `Blinzeln`
  / `Blinzeln lang` + Expression `expressions.md` §8.
- **Blicksprung:** 3 Frames (Start, ein Zwischenbild, Ziel). Augen vor dem
  Körper bewegen.
- **Frage:** Brauen am Satzende hoch, leichte Neigung zum Zuschauer.
  **Warnung:** Brauen zusammen und runter, Körper etwas zurück. [Empf.]

## 7. Bart: Nachschwingen

Drei Wege, vom einfachsten zum aufwendigsten:

1. **Expression** (setzt `edy_rig.jsx` automatisch): Sie misst, wohin der
   Bartansatz in der Szene wandert, und lässt die Spitze hinterherhängen,
   schwingt einmal klein nach; bei Auf und Ab federt die Länge. Ankerpunkt
   oben, wo der Bart ansetzt. Nicht „Drehung des Körpers von vor 3 Frames“
   nehmen: Bei einem hängenden Bart läuft die Spitze damit voraus.
   (`expressions.md` §4)
2. **Feder-Folger** (Ebberts) für weiches Nachfedern mit Überschwingen.
   (`expressions.md` §5)
3. **Duik Ángela:** Bart in 2–3 Glieder schneiden, FK-Kette mit Überlappung
   (follow-through). Gut, wenn der Bart sich wirklich biegen soll.
   (`ae-verformung-und-rig.md` §5)

In Character Animator stattdessen: Bart als unabhängige Ebene mit
Dangle-Griff und Physics (niedrige Federsteifigkeit, etwas Dämpfung).

## 8. Hüpfer, Landung, Auftritt

1. Vorbereitung: kurz stauchen (Vorbereitung 3–6 f).
2. Absprung: in Bewegungsrichtung strecken (6–10 % für einen Koffer).
3. Flug: Form zurück, Bahn als Bogen (Positionspfad mit Bézier-Griffen).
4. Landung: auf dem Kontaktframe stauchen (6–10 %), dann Überschwingen und
   Einschwingen. Ankerpunkt unten.
5. Schatten mit der Höhe kleiner und blasser werden lassen (§10).

Für einen Ball nennt Noble Desktop 60–64 % / 110–115 %; ein Koffer ist
halbstarr, deshalb viel weniger (`schauspiel-und-timing.md` §9).

## 9. Ton als Feinheit, nicht als Motor

- Sprecher-Ton in eigener Komposition > Animation > Keyframe-Assistent >
  **Audio in Keyframes konvertieren**. Ebene „Audio Amplitude“ in die Szene
  kopieren.
- In `edy_rig.jsx` den Regler **Ton-Anteil %** auf 1–3 stellen, „Ton
  unten/oben“ aus dem Diagramm der Amplitude ablesen (unter „unten“ passiert
  nichts, ab „oben“ voller Anteil).
- Nur als feines Mitschwingen: Ein Körper, der auf jede Lautstärkespitze
  reagiert, wirkt wie ein Lautsprecher, nicht wie eine Figur. Die Akzente
  bleiben gesetzte Marker.

## 10. Kontaktschatten [Empf.]

- Weich gezeichnete dunkle Ellipse am Boden (Formebene + Weichzeichner),
  Multiplizieren, Deckkraft 20–40 %. **Nicht** an den Körper parenten,
  sonst kippt sie mit.
- Per Expression an die Körperskalierung koppeln: beim Stauchen und Landen
  breiter und dunkler, beim Strecken und Hochgehen schmaler und heller.
- Ankerpunkt des Körpers am Bodenkontakt (`after-effects-grundlagen.md` §4).

## 11. Wann Character Animator, wann After Effects

| Aufgabe | Besser in | Warum |
|---|---|---|
| Lip Sync aus Ton | Ch | automatische Viseme, schnell nachzubessern |
| Blinzeln, Blick live | Ch | Webcam oder Tasten, aufnehmen in Durchgängen |
| Körperakzente, Timing auf Frame | AE | Graph Editor, Marker-Expressions, Versatz |
| Nachschwingen, Überlappung | AE | Expressions, Duik, exakte Frames |
| Bewegungsunschärfe, Endqualität | AE | volle Kontrolle über Unschärfe, Compositing, Ausgabe |
| Viele Szenen schnell, „gut genug“ | Ch | Aufnahme statt Keyframes |

Bewährter Mischweg für Edy: Lip Sync (und auf Wunsch Blinzeln) aus Ch,
Körper, Bart und Feinheiten in AE. Ch-Tasten-Trigger und Replays sind dort,
was in AE die Gesten-Marker sind: Haltungen nach Bedeutung, nicht nach Takt.

## 12. Fehlerbilder und Abhilfe

| Sieht so aus | Ursache | Abhilfe |
|---|---|---|
| Wackelpudding, schwammig | zu viel Verformung, zu viele Akzente | Gesten Staerke % 70, Ueberschwingen % 50, nur ein Akzent pro Satz |
| Zuckt in Abständen, mechanisch | jede Betonung gleich, ähnliche Abstände, zurück zur Mitte nach jedem Akzent, Seitenwechsel im Takt, Bewegung nach der Silbe | Regie-Durchgang: Haltungen pro Gedanke, Gesten nach Bedeutung, Ruhe planen; Gesten-Kern statt `sin·exp`-Akzent (`regie-und-gespuer.md` §1, §8) |
| Pumpt im Takt | Ton als Motor, gleichmäßige Akzente | Ton-Anteil runter, Akzente streichen statt verschieben |
| Gesten passen nicht zum Satz | Bewegung illustriert Wörter statt Gedanken | Gedanke pro Satz benennen, Geste danach wählen (`regie-und-gespuer.md` §4) |
| Hektisch, keine Ruhe | jede Phrase hat eine Geste | Ruhe planen, Gesten Tempo % 80, erste und letzte 6–8 Frames ruhig |
| Ruckelt / zittert | Speech-Aware in Ch, Webcam-Rauschen | abschalten, Smoothing ≥ 60 %, Körper in AE |
| Alles bewegt sich gleichzeitig | kein Versatz | Brauen vor, Bart nach, Seiten versetzen |
| Tot im Halten | Hold-Keys, Stillstand | Moving Hold, Augen, Ausschwingen |
| Gesicht rutscht über den Koffer | Gesicht nicht in der verformten Unterkomp | Gesicht in „Edy Körper“ legen (`ae-verformung-und-rig.md` §1) |
| Mund zu spät | Tonsynchron statt vorlaufend | Mund-Ebene 1–2 f nach vorn |
| Mund flackert | zu viele Viseme | in Ch ausdünnen, 1-Frame-Keys löschen |
| Mund geht nur auf und zu wie ein Loch | eine Mundform wird nur skaliert; Bart und Schnurrbart stehen still | echte Mundformen je Laut (Ch-Viseme oder `scripts/mundformen.py`), Bart als Kiefer, Schnurrbart hebt sich (`gesicht-und-sprechen.md`, `expressions.md` §4d) |
| Mund steht in Pausen halb offen | keine Ruheform nach dem Satz, letzte Form bleibt stehen | nach jeder Pause ab ¼ s Ruhe-Mund (geschlossen, entspannt); M/B/P mindestens 2 Frames zu |
| Doppelbart, Fleck oder harte Kante um den Mund | Mundformen bringen einen Abdeckflicken mit, der nicht zur Haarstruktur passt | Grundfigur ohne Mund durchmalen, Mundformen nur als Mund, Schnurrbart darüber (`photoshop.md` §5) |
| Figur starrt, wirkt wie ein Bild | Augen stehen still, Blick immer geradeaus | Blick wandert zu Tafeln und Grafiken und zurück, kleine Blicksprünge beim Nachdenken (`gesicht-und-sprechen.md`) |
| Gesicht wirkt die ganze Zeit gleich (etwa dauernd besorgt) | eine Brauen-Grundstellung für alles | freundliche Grundstellung; Brauen wechseln mit jedem Gedanken (`gesicht-und-sprechen.md`) |
| Kanten weich/pixelig beim Stauchen | Grafik zu klein | Grafik in 2× Ausgabegröße anlegen |
| Bart springt | Ankerpunkt falsch, Expression-Fehler | Ankerpunkt an den Ansatz, Log/Fehlermeldung lesen |
| Koffer kippt um die Mitte | Ankerpunkt mittig | Ankerpunkt an die Unterkante |

## 13. Rendern und Abnahme

- Vorschau: H.264 aus der Renderliste. Lieferung mit Transparenz: ProRes 4444
  oder PNG-Sequenz (Straight-Alpha). Einzelheiten `after-effects-grundlagen.md` §7.
- Abnahme vor jeder Lieferung: am fertigen Video messen
  (`abnahme-messen.md`, `scripts/abnahme_messen.py`), dann mit dem Auge.
