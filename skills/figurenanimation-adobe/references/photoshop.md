# Photoshop: Figur animationsfertig vorbereiten

Für Character Animator (Ch) und After Effects (AE). Stand: Photoshop 2026
(27.x). Grundsatz: **Was sich bewegt, braucht vollständige Grafik dahinter.**
Was in Photoshop schlampig ist, sieht man in der Animation, sobald etwas
staucht oder sich biegt.

## Inhalt
1. Datei anlegen
2. Was beim Import überlebt (und was nicht)
3. Ebenenstruktur für Character Animator
4. Verdeckte Flächen malen, saubere Kanten
5. Mundformen und Ausdrücke gestalten
6. Posen für Stauchen/Strecken
7. Export und Übergabe
8. Arbeitstempo: Kürzel, Suche, Automatisieren
9. Rezept: Edy-PSD

---

## 1. Datei anlegen

- **Größe:** In Ausgabegröße oder größer. Herunterskalieren in AE ist gut,
  Hochskalieren über 100 % sieht schlecht aus. Für Zoom-Reserve **doppelte
  Größe** (3840 × 2160 für 1920 × 1080). Größere Dateien bremsen AE.
  (Creative Bloq; School of Motion)
- **ppi ist egal** (Bildschirm): 72 ppi, Pixelmaße unter Bild > Bildgröße.
- **Farbe:** RGB, 8 Bit, sRGB eingebettet (so sind Adobes eigene Ch-Vorlagen
  angelegt). CMYK, Lab, Duplex kommen in AE nur auf eine Ebene reduziert an.
  16 Bit nur bei Streifenbildung in Verläufen.
- **Versionen:** Master-PSD getrennt halten; Kopien „-fuerCh“ und
  „-fuerAE“ zum Umbauen. Vorher eine Referenz-PNG exportieren und in AE
  zum Vergleich daneben legen.
- **Namen:** Jede Ebene eindeutig benennen, Ebenen entsperren; gesperrte
  Hintergrundebene macht beim Import Probleme. AE übernimmt Namen 1:1.
- **Gruppen** werden in AE zu Unterkompositionen: Ordnungsgruppen oben
  weglassen, „im Zweifel weniger Gruppen“. **Ausnahme Ch:** Dort tragen
  Gruppen Bedeutung (§3).

## 2. Was beim Import überlebt (und was nicht)

| Merkmal | After Effects | Character Animator |
|---|---|---|
| Füllmethoden | ja | teilweise (Adobe-Puppet „Evans“ nutzt sie) |
| Ebenenmasken | ja | 2018 als verloren gemeldet → **Maske anwenden** |
| Schnittmasken | ja | ja (Pupille an Augapfel schneiden) |
| Einstellungsebenen | ja | ungeprüft → einrechnen |
| Ebenenstile auf **Ebenen** | wählbar: bearbeitbar oder eingerechnet; mehrere gleiche Stile → nur einer; Musterüberlagerung und Verlaufskontur fallen weg | unsicher → in Smart Object packen oder einrechnen |
| Ebenenstile auf **Gruppen** | **gehen verloren** (Adobe bestätigt, Fehler DVACH-7102) | **gehen verloren** |
| Smart Objects | als flache Pixel | als **eine** flache Ebene → nie Viseme, Augen, Brauen darin |
| Vektormasken | als AE-Masken | – |
| Zeichenflächen | nicht erkannt → Datei > Exportieren > Zeichenflächen in Dateien | – |
| Ausgeblendete Ebenen | werden importiert | **verformen trotzdem mit** → löschen |

Sicher reduzieren: rastern/zusammenfügen, bearbeitbaren Master behalten.
Stempel sichtbar auf neue Ebene: **Strg+Alt+Umschalt+E**. Stil auf viele
Ebenen: als Stil speichern und je Ebene anwenden; fx-Symbol mit Alt ziehen
kopiert den Stil.

## 3. Ebenenstruktur für Character Animator

- **Head und Mouth müssen Gruppen sein**, andere Teile dürfen Ebenen oder
  Gruppen sein. Namen und Struktur steuern das automatische Taggen.
- **„+“ vor dem Namen = verformt sich unabhängig** (Krone in Ch); solche
  Ebenen werden automatisch zu Gruppen. „+“ an Brauen und Pupillen und an
  der obersten Gruppe der Figur. **Nie an Head** (Kopf schwebt sonst vom
  Körper weg); Head und Body sind nicht unabhängig.
- **Links/Rechts** = aus Sicht der Figur, nicht des Betrachters.
- **Adobes Leervorlage** (Okay Samurai, TemplateBlank.psd), von oben nach unten:
  ```
  +Character
    Head
      +Right Eyebrow
      +Left Eyebrow
      Right Eye   (Right Blink, +Right Pupil, Right Eyeball)
      Left Eye    (Left Blink, +Left Pupil, Left Eyeball)
      Nose
      Mouth       (Neutral, Smile, Surprised, Ah, D, Ee, F, L, M, Oh, R, S, Uh, W-Oo)
      face background
    Body
      Body
  ```
- **Viseme sind direkte Kinder der Mouth-Gruppe.** Offener Vokal: Vorlage
  2017 schreibt „Ah“, Mundpaket 2021 „Aa“; seit Okt. 2018 akzeptiert Ch beide.
  Im Tags-Bedienfeld von Ch prüfen.
- **Blink:** erscheint nur beim Blinzeln und verdeckt Augapfel und Pupille.
  Ohne Blink-Ebenen in Ch Face > Eyelid Strength auf 0 %, sonst verzerrt
  der Kopf.
- **Griffe schon in Photoshop setzen:** kleine Ebene „Origin“ in Head
  (Drehpunkt), „Fixed“ in Body (z. B. untere Ecken), optional „Draggable“.
  Ebene/Hilfslinie mit „Jaw“ im Namen bekommt den Jaw-Tag.
- **Live-Abgleich:** Grafik aus dem Ch-Projektbedienfeld (PS-Symbol)
  öffnen, ändern, Speichern → Ch übernimmt. „Reset layer“ gleicht neu ab,
  **löscht aber das Rigging** der Ebene: vorher Puppet exportieren. Namen nach
  dem Riggen nicht mehr ändern.
- **Niemals „Ebenen aufräumen“ (Clean Up Layers, Besen-Symbol, 2026)
  ausführen:** benennt Ebenen per KI um und zerstört die Ch-Namen.

## 4. Verdeckte Flächen malen, saubere Kanten

- **Pflicht für Edy:** Körper durchgehend unter Mund, Augen, Brauen und Bart
  fertig malen; Augenweiß unter Lidern und Blink; Körper unter dem
  größten Visem (Aa, Oh) fertig. Gelenke/Übergänge großzügig rund
  überlappen.
- **Prüfweg:** Alle Gesichtsteile ausblenden, Körper allein ansehen; dann
  jedes Visem einzeln über den nackten Körper legen.
- **Werkzeuge:**
  - **Kopierstempel (S):** auf neuer leerer Ebene, Aufnehmen „Aktuelle und
    darunter“; Fenster > Kopierquelle > Überlagerung anzeigen. Quelle mit
    Alt+Umschalt+Pfeil verschieben.
  - **Inhaltsbasierte Füllung** (Bearbeiten > Inhaltsbasierte Füllung…):
    Aufnahmepinsel, Farb-/Drehungsanpassung, Ausgabe auf neue Ebene.
  - **Entfernen-Werkzeug (J):** Modus Auto / Generative KI an / **aus**,
    „Alle Ebenen aufnehmen“, auf leerer Ebene malen.
  - **Generative Füllung:** Auswahl, leerer Prompt = aus der Umgebung. Liest
    das **sichtbare Gesamtbild**: überlappende Teile vorher ausblenden.
    Ergebnis max. **2048 px** lange Seite (seit 27.3, Jan. 2026; vorher
    1024) → auf großen Leinwänden in Kacheln mit ~10 px Überlappung.
  - **Flache Illustration:** Von Hand ist meist am saubersten: transparente
    Pixel fixieren (`/`) und innerhalb der Form nachmalen.
- **KI-Kennzeichnung:** Generative Füllung, Generatives Erweitern und
  Entfernen mit Generativer KI schreiben **Content Credentials** (Kennzeichnung
  als KI-Inhalt). Kopierstempel, Reparatur, inhaltsbasierte Füllung und
  Entfernen mit „Generative KI aus“ tun das nicht. Ob die Kennzeichnung bis ins
  gerenderte Video überlebt, ist ungeprüft.
- **Kanten ohne Saum:** Ebene > Basis > Rand entfernen (Defringe) nach dem
  Anwenden der Maske; Filter > Sonstige > Minimum auf der Maske; Auswählen und
  maskieren > Kante verschieben; Trick: Schnittebene im Modus „Farbton“ in
  Objektfarbe übermalen. Halbtransparente Krümel entfernen (vergrößern sonst
  Begrenzungsrahmen und Netze).

## 5. Mundformen und Ausdrücke gestalten

**Adobes Visem-Tabelle** (Okay Samurai Mundpaket):

| Visem | Laute | Visem | Laute |
|---|---|---|---|
| M | M, B, P | Aa/Ah | A, I |
| D | D, N, Th, G | R | R |
| S | S, Ch, J, Sh, Z | Oh | O |
| Ee | E | W-Oo | W, U, Q |
| Uh | kurzes U/Ä | F | F, V |
| L | L, Th | Neutral | Ruhe |

- **Oberkiefer festhalten:** obere Zahnreihe in allen Formen an derselben
  Stelle. Alle Formen auf **derselben Leinwand**, nie einzeln trimmen oder
  verschieben (Passgenauigkeit).
- Übergänge: Visem als Gruppe nummerierter Bilder („1“, „2“, „3“) mit Cycle
  Layers in Ch (typisch für Aa und W-Oo).
- Zusätzliche Münder (traurig, rufen) dürfen in der Mouth-Gruppe liegen und
  per Trigger kommen; Stimmungs-Swap-Set: Gruppe „Talking“ mit „+Mouth“ und
  „+AltMouth“.
- **Für Edy und den Bart:** Bart (Schnurrbart-Teil) **über** die Mouth-
  Gruppe legen, damit die Viseme darunter aufgehen. Kinnbart, der beim
  Sprechen mitgehen soll: „Jaw“-Griff/-Name für Nutcracker Jaw.
- Varianten verwalten: Ebenenkompositionen nur zur Durchsicht in Photoshop;
  Ch und AE brauchen echte Ebenen.
- KI für Ausdrucksvarianten: Stil über 14 Formen nicht verlässlich gleich →
  Viseme von Hand zeichnen, KI höchstens für Füllungen/Ideen.

**Mund im Bart ohne Doppelbart** [Empf.] – Bei einer Figur mit Vollbart
liegt der Mund *im* Bart. Der häufigste Fehler: Jede Mundform bringt eine
eigene Hintergrundfläche mit (ein Stück Bart, Hautfarbe oder Grau), die den
gemalten Mund der Grundfigur verdecken soll. Diese Fläche passt nie ganz zur
Haarstruktur darunter, hat eine harte Kante und verschiebt sich, sobald die
Figur sich verformt: Es sieht aus wie ein zweiter Bart oder ein Flicken.

- **Grundfigur ohne Mund malen:** Gesicht und Bart in der Grundebene
  ohne Lücke durchzeichnen, *auch dort, wo der Mund später sitzt*. Kein
  Mund in der Grundebene, also muss auch keiner verdeckt werden. Nur den
  Teil des Barts, der als Kiefer mitgeht (Kinnbart), nicht doppelt malen:
  Darunter liegt in der Grundebene nur die Kofferfläche. Sonst erscheint die
  alte Bartkante, sobald der Kinnbart kürzer wird (doppelte Kontur).
- **Mundformen nur als Mund:** jede Form enthält nur Lippen, Mundhöhle,
  Zähne, Zunge. Kein Hintergrund, kein Bartstück, transparente Umgebung.
  Weiche Kanten nur an der Lippe selbst.
- **Schnurrbart als eigene Ebene darüber:** Er deckt die Oberkante jeder
  Mundform ab. So darf die Mundform oben unsauber enden, und der Schnurrbart
  kann sich beim Sprechen heben (`gesicht-und-sprechen.md`).
- **Bart als Kiefer:** Der Kinnbart unter dem Mund ist eine eigene Ebene mit
  Ankerpunkt oben am Mund, damit er beim Öffnen länger werden kann. Seine
  Oberkante läuft ein Stück unter die Mundformen (Überlappung), damit beim
  Dehnen keine Lücke aufgeht.
- **Prüfen:** Grundfigur mit jeder Mundform bei 200–400 % ansehen. Keine
  Kante, keine Farbstufe, kein Fleck rund um den Mund; der Bart läuft
  ungebrochen bis an die Lippe. Dann eine verformte Pose (gestaucht,
  geneigt) ansehen: Bleibt alles deckungsgleich?
- **Wenn ein Abdeckflicken nicht vermeidbar ist** (fremde Vorlage): Flicken
  mit Kopierstempel aus echtem Bart malen, Kante weich und unregelmäßig, in
  derselben Unterkomposition wie der Mund, damit er jede Verformung mitmacht.

Ordnung der Ebenen von unten nach oben: Körper mit Wangenbart (ohne Mund, ohne Kinnbart) →
Kinnbart (Kiefer) → Mundformen → Schnurrbart → Augen, Brauen.

## 6. Posen für Stauchen/Strecken

- **Formgitter (Puppet Warp):** Bearbeiten > Formgitter, auf einem Smart
  Object (bleibt per Doppelklick bearbeitbar). Optionen: Modus Starr/Normal/
  Verzerren, Dichte, Ausbreitung, Netz anzeigen, Pin-Tiefe, Drehen.
  Kürzel: Umschalt-Klick Mehrfachauswahl, Alt-Klick löscht Pin, Alt über Pin
  + ziehen dreht, H blendet Pins aus.
- **Verkrümmen** (Strg+T, Rechtsklick > Verkrümmen): Teilen waagrecht/
  senkrecht/kreuzweise. **Perspektivische Verformung:** leichtes Drehen oder
  Kippen eines Kastens. **Verflüssigen:** Vorwärts-Krümmen, Druck 10–15.
- Je Pose ein Duplikat per **Neues Smart Object durch Kopie**. Posen kommen
  flach an → gut für **Tausch-/Trigger-Posen und Extremzeichnungen**
  (Auto-swap in Ch). Fortlaufendes Stauchen besser live in Ch oder AE.
- Volumen erhalten: gestaucht = breiter, gestreckt = schmaler.

## 7. Export und Übergabe

- **Nach AE: Komposition – Ebenengrößen beibehalten** (jede Ebene behält ihre
  Grenzen, Ankerpunkt in deren Mitte; Ebenen außerhalb der Leinwand bleiben
  erreichbar). „Photoshop-Sequenz“ aus.
- Speichern der PSD aktualisiert AE; gelöschte Ebenen werden zu fehlendem
  Footage, **neue Ebenen erscheinen erst nach erneutem Import**.
- **PNG-Einzelebenen:** Datei > Exportieren > **Ebenen in Dateien**, PNG-24,
  **„Ebenen zuschneiden“ aus** (sonst verlieren Viseme ihre Position).
  Rechtsklick > Exportieren als (2026) beschneidet jede Ebene und verliert die
  Position.
- Generator (Bildelemente) nur an einer Exportkopie: die Namensendungen
  (.png) zerstören Ch-Namen.
- Eine PSD pro Puppet; aufgeteilte Dateien brachen spätere Aktualisierungen.

## 8. Arbeitstempo

- Ebene per Name suchen: Umschalt+Strg+Alt+F; Ebenenbedienfeld filtern
  (Art, Name, Effekt, Modus, Attribut, Farbe, Smart Object); „Ausgewählt“
  isoliert.
- Strg+G gruppieren · Strg+Alt+G Schnittmaske · Strg+J duplizieren ·
  Alt-Klick aufs Auge = nur diese Ebene · `/` transparente Pixel fixieren ·
  Strg+\ Maske, Strg+2 Ebene ansprechen.
- Automatisieren: Datei > Skripten > Bildprozessor; Datei > Automatisieren >
  Stapelverarbeitung; Skripte siehe `skripting.md`.

## 9. Rezept: Edy-PSD

1. Leinwand 3840 × 2160 px (oder Figur ≥ 2× ihrer größten Bildschirmgröße),
   72 ppi, RGB 8 Bit, sRGB.
2. Struktur für Ch:
   ```
   +Edy
     Head
       +Left Eyebrow
       +Right Eyebrow
       Left Eye    (Left Blink, +Left Pupil an Left Eyeball geschnitten)
       Right Eye   (Right Blink, +Right Pupil an Right Eyeball geschnitten)
       Beard       (über Mouth)
       Mouth       (Neutral, Smile, Surprised, Aa, D, Ee, F, L, M, Oh, R, S, Uh, W-Oo)
       Origin      (kleiner Punkt am Drehpunkt)
     Body
       Koffer      (vollständig, ohne Löcher; Griff, Räder)
       Fixed       (Punkte an den unteren Ecken)
   ```
   Ob der ganze Koffer unter Head gehört (Gesicht = ganzer Körper) oder
   Head/Body geteilt wird, hängt davon ab, wo er sich biegen soll: Teilung an
   der „Taille“ lässt Deckel und Gesicht gegen den festen Boden kippen.
3. Verdeckte Flächen fertig malen (§4), Prüfweg durchgehen.
4. Für Ch: keine Stile auf Gruppen, Masken angewendet, keine Smart Objects in
   Rig-Teilen, keine ausgeblendeten Reste, exakte Namen, Neutral vorhanden.
5. Für AE: Ebenengrößen beibehalten; jedes Teil, das sich verformt, als eine
   Ebene mit sauberem Alpha; Viseme bei Bedarf als ganzflächige PNGs.
6. Prüfskript: `scripts/ps_ebenen_pruefen.jsx` listet die Struktur und
   meldet fehlende oder falsch geschriebene Namen.

---

Quellen: adobe.com/learn/adobe-character-animator (lip-sync-mouth-shapes,
create-animated-eyes-eyebrows, create-puppet-animation, build-animated-face,
create-animated-body) · okaysamurai.com/puppets (TemplateBlank.psd,
TemplateMouth.zip mit Mundtabelle, Ebenenbäume direkt gelesen) ·
helpx.adobe.com (prepare-artwork, preparing-importing-still-images,
Puppet Warp; Suchauszüge) · community.adobe.com (Ebenenstile auf Gruppen,
Masken, Smart Objects, Export As 2026, Mehrfachstile) · schoolofmotion.com
(Photoshop-Ebenen importieren und vorbereiten) · creativebloq.com ·
photoshoptrainingchannel.com (Generative Fill, Auflösungsgrenze,
Partnermodelle, Entfernen-Werkzeug, inhaltsbasierte Füllung, Harmonize,
Formgitter, Defringe, Ebenen in Dateien, Tipps) · phlearn.com (Remove Tool
2026, Saum entfernen, Formgitter, Split Warp, Kopierstempel, Verflüssigen) ·
extra-ordinary.tv (Ch-Verhalten).
