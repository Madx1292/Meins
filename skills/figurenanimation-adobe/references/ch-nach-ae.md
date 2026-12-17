# Von Character Animator nach After Effects

Der Kern für Edy: **Lip Sync aus Character Animator behalten, den Körper in
After Effects animieren.** Character Animator kann den Mund sehr gut, After
Effects kann Timing, Überlappung und Verformung besser.

## Die Wege im Vergleich

| Weg | Was in AE ankommt | Wann |
|---|---|---|
| **Visemes als Keyframes** (Copy Visemes for After Effects) | Zeitverzerrungs-Keyframes für eine Mund-Komposition | **Standard für Edy:** Mund aus Ch, alles andere in AE |
| Dynamic Link | flaches, live aktualisiertes Bild der Szene | schnelle Vorschau; Versionsprobleme |
| PNG-Sequenz + WAV | flache, transparente Einzelbilder | ganze Ch-Performance übernehmen |
| Video mit Alpha (Media Encoder) | CineForm 12 Bit mit Alpha | wie PNG, eine Datei |

Nur der erste Weg lässt die Figur in AE frei animierbar. Andere Aufnahmen
(Face, Trigger, Speech-Aware) lassen sich **nicht** als Keyframes
übertragen; dokumentiert ist nur Lip Sync. Der Weg ist einseitig: Visemes
kommen nicht von AE zurück nach Ch.

## Rezept: Lip Sync als Keyframes

1. **In Character Animator:** Lip Sync berechnen und nachbessern
   (`character-animator.md` §5). Bildrate der Szene = Bildrate der AE-
   Komposition (25 fps).
2. In der Zeitleiste **Rechtsklick auf die Lip-Sync-Aufnahme > Copy Visemes
   for After Effects**. Die Viseme liegen als Zeitverzerrungs-Keyframes in
   der Zwischenablage (seit Ch 1.1, Okt. 2017).
3. **In After Effects: Mund-Komposition bauen.** Laut Adobe-Handbuch je
   Visem **eine Sekunde**, alphabetisch, Neutral zuerst:

   | Zeit | Visem | Zeit | Visem |
   |---|---|---|---|
   | 0 s | Neutral | 6 s | M |
   | 1 s | Aa | 7 s | Oh |
   | 2 s | D | 8 s | R |
   | 3 s | Ee | 9 s | S |
   | 4 s | F | 10 s | Uh |
   | 5 s | L | 11 s | W-Oo |

   Komposition also mindestens 12 s lang. Smile und Surprised gehören nicht
   dazu (kamerageführt). Skript: `scripts/mund_komposition.jsx` legt die
   Ebenen automatisch so an.
4. Mund-Komposition in die Gesichts-/Körper-Komposition legen, Ebene
   auswählen, **Ebene > Zeit > Zeitverzerrung aktivieren**. Das Ende der
   Ebene bis ans Szenenende ziehen und den **End-Key löschen**, den AE beim
   Aktivieren automatisch setzt (er läge sonst zwischen den Lip-Sync-Keys
   und ließe den Mund dort durch falsche Formen laufen). Zeitmarke an den
   Anfang, **Bearbeiten > Einfügen**. [Empf.; folgt aus dem Verhalten der
   Zeitverzerrung, nicht aus dem Ch-Handbuch]
5. Alle Zeitverzerrungs-Keys auswählen und auf **Interpolation unterdrücken**
   (Hold) stellen, falls sie es nicht schon sind.
6. **Prüfen, bevor weitergearbeitet wird:**
   - Bis Feb. 2023 stand im Handbuch eine falsche Reihenfolge; ein
     Community-Beitrag von 2019 nennt **Frames** statt Sekunden (Aa = 1,
     D = 2 … W-Oo = 11). Deshalb: Werte einiger eingefügter Keys ansehen.
     Stehen dort ganze Sekunden (0:00:01:00, 0:00:07:00), stimmt die
     Sekunden-Komposition. Stehen dort Frames (0:00:00:01), die Mund-
     Komposition mit Frame-Abstand bauen (im Skript `EINHEIT = "Frame"` setzen
     und erneut ausführen).
   - Kurzen Testsatz mit „Mama, Oma, Fee“ abspielen: M geschlossen, Aa offen,
     Oh rund, F Zähne auf Lippe.
7. Wirkt der Mund zu spät: Mund-Ebene 1–2 Frames nach vorn schieben.
   Zappelt er: in Ch ausdünnen und neu kopieren, oder in AE einzelne
   1-Frame-Keys löschen.

## Wenn doch die ganze Performance aus Ch kommt

- **PNG-Sequenz + WAV** exportieren. In AE: Footage interpretieren >
  Haupt > **Diese Bildrate annehmen** = Szenen-Bildrate, dann **Datei > Neue
  Komposition aus Auswahl**.
- In **doppelter Auflösung** exportieren, wenn in AE noch skaliert oder
  verformt wird (Raster).
- Auf dem flachen Bild kann AE trotzdem noch Leben hinzufügen:
  Stauchen/Neigen mit Ankerpunkt unten, Akzente auf Markern, Bewegungs-
  unschärfe (`expressions.md` §1–2). Gesicht und Körper verformen sich dann
  gemeinsam, was bei einem aufgedruckten Gesicht passt.
- Dynamic Link: Szene aus dem Ch-Projektbedienfeld in AE ziehen oder .chproj
  importieren. Gleiche Versionen. AE 2027 (27.0) verbindet sich laut Forum
  nicht mit Ch; Umweg AE 26.5 + Ch 26.0 oder rendern.

## Umgekehrt

After Effects Face Tracker: **Extract & Copy Face Measurements** lässt sich
in Character Animator einfügen (seit Okt. 2017).

---

Quellen: helpx.adobe.com/adobe-character-animator/using/export.html
(Suchauszug) · community.adobe.com (Viseme-Reihenfolge beim Einfügen in AE,
Fehlermeldung 2023; FAQ PNG-Sequenz/WAV; Detailed changes Okt. 2017;
Feature-Wunsch „pasting external lip sync“; AE-2027-Ankündigung) ·
community.adobe.com (Export mit Transparenz).
