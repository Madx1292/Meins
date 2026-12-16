# Rezepte, Tipps und Tricks über alle drei Programme

Kurze Abläufe für wiederkehrende Aufgaben. Jedes Rezept verweist auf die
Datei mit den Einzelheiten und Quellen. [Empf.] = eigene Ableitung aus den
Quellen, nicht wörtlich belegt.

## Inhalt

1. Schnellkur: steif → lebendig
2. Ein Satz, ein Akzent: Marker-Arbeit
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
3. **Akzente nur auf operative Wörter** (1–2 pro Satz) statt auf jede Silbe.
   Kompositionsmarker `A`/`a` setzen und `scripts/edy_rig.jsx` laufen lassen:
   Vorbereitung, Stauchen mit Volumenerhalt, Neigung im Wechsel.
   (`schauspiel-und-timing.md` §1, `expressions.md` §2)
4. **Versatz statt Gleichschritt:** Brauen 1–2 Frames vor dem Körper, Bart
   2–3 Frames danach. Nichts bewegt sich gleichzeitig mit allem anderen.
5. **Halten statt Stoppen:** Am Ende jeder Bewegung ein kleines Überschwingen
   und langes Einschwingen; Blinzeln auf Gedankenwechsel.
6. **Kopfwackeln aus Character Animator abschalten**, wenn es ruckelt
   (Speech-Aware Animation ruckelt seit Version 23.0; `character-animator.md`
   §5), und den Körper in After Effects führen.

## 2. Ein Satz, ein Akzent: Marker-Arbeit

1. Sprecher-Ton in die Szene, Wellenform mit `LL`.
2. Ohne ausgewählte Ebene abspielen und mit **Ziffernblock-\*** auf jede
   Betonung einen Kompositionsmarker setzen (Kompositionsmarker, nicht
   Ebenenmarker: Die Expressions lesen `thisComp.marker`).
3. Marker benennen (Doppelklick > Kommentar): `A` Hauptakzent, `a`
   Nebenakzent, `Gedanke` / `Blinzeln` / `Blinzeln lang` für die Augen, `Atem`
   für hörbares Einatmen.
4. Marker an den **Anfang der betonten Silbe** setzen: Die Vorbereitung läuft
   davor, das stärkste Stauchen kommt etwa 2 Frames danach, also auf dem
   Vokal.
5. Danach durchsehen: Mehr als zwei `A` pro Satz? Einen zu `a` machen oder
   löschen. Gleichmäßiger Takt? Einen Akzent etwas vorziehen, einen
   verschieben.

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

1. **Expression** (setzt `edy_rig.jsx` automatisch): Bart-Drehung = Drehung
   des Körpers von vor 3 Frames, dazu ein Zug aus der seitlichen Bewegung.
   Ankerpunkt oben, wo der Bart ansetzt. (`expressions.md` §4)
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
Körper, Bart und Feinheiten in AE.

## 12. Fehlerbilder und Abhilfe

| Sieht so aus | Ursache | Abhilfe |
|---|---|---|
| Wackelpudding, schwammig | zu viel Verformung, zu viele Akzente | Akzent A ≤ 4 %, nur operative Wörter, Abklingen erhöhen |
| Pumpt im Takt | Ton als Motor, gleichmäßige Akzente | Ton-Anteil runter, Akzente unregelmäßig setzen |
| Ruckelt / zittert | Speech-Aware in Ch, Webcam-Rauschen | abschalten, Smoothing ≥ 60 %, Körper in AE |
| Alles bewegt sich gleichzeitig | kein Versatz | Brauen vor, Bart nach, Seiten versetzen |
| Tot im Halten | Hold-Keys, Stillstand | Moving Hold, Augen, Ausschwingen |
| Gesicht rutscht über den Koffer | Gesicht nicht in der verformten Unterkomp | Gesicht in „Edy Körper“ legen (`ae-verformung-und-rig.md` §1) |
| Mund zu spät | Tonsynchron statt vorlaufend | Mund-Ebene 1–2 f nach vorn |
| Mund flackert | zu viele Viseme | in Ch ausdünnen, 1-Frame-Keys löschen |
| Kanten weich/pixelig beim Stauchen | Grafik zu klein | Grafik in 2× Ausgabegröße anlegen |
| Bart springt | Ankerpunkt falsch, Expression-Fehler | Ankerpunkt an den Ansatz, Log/Fehlermeldung lesen |
| Koffer kippt um die Mitte | Ankerpunkt mittig | Ankerpunkt an die Unterkante |

## 13. Rendern und Abnahme

- Vorschau: H.264 aus der Renderliste. Lieferung mit Transparenz: ProRes 4444
  oder PNG-Sequenz (Straight-Alpha). Einzelheiten `after-effects-grundlagen.md` §7.
- Abnahme vor jeder Lieferung: Checkliste in `SKILL.md` (Abschnitt
  „Abnahme“).
