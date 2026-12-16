# After Effects auf Profi-Niveau: alles außer Rig und Expressions

Stand: After Effects **27.0** („2027“, 10. Nov. 2026). Rig und Verformung
stehen in `ae-verformung-und-rig.md`, Expressions in `expressions.md`.

## Inhalt
1. Was es Neues gibt (2023–2026)
2. Projekt-Architektur für Figuren
3. Keyframes und Timing
4. Hochwertig aussehen lassen
5. Formebenen und Vektoren
6. Ton und Lip-Sync-Vorbereitung
7. Rendern und Ausgabe
8. Tastenkürzel
9. Rezepte

---

## 1. Was es Neues gibt (2023–2026)

| Version | Für Figurenanimation relevant |
|---|---|
| 27.0 (Nov. 2026) | **Assistent-Bedienfeld (KI)**: schreibt und repariert Expressions, ordnet Projekte; De-Esser; verlustfreier PNG-Kompressionsregler; Quick-Apply-Verlauf; Beta: Quick Set Anchor, Alt-Ziehen dupliziert Ebene. **Achtung:** Verbindung zu Character Animator laut Forum gestört (Umweg AE 26.5) |
| 26.5 (Sep. 2026) | Farblabels auf einzelnen Effekten, neue Hilfslinien, ACES 2.0 |
| 26.3 (Jun. 2026) | Tiefenschärfe im Advanced-3D-Renderer |
| 26.2 (Apr. 2026) | Object Matte (KI-Roto); alter Roto-Pinsel heißt jetzt „Quick Selection“; **Quick Apply** (ein Suchfeld für Effekte, Vorgaben, Befehle); **Proportional Scrubbing** (Wert-Änderung anteilig über mehrere Ebenen); SVG-Import |
| 26.0 (Jan. 2026) | Illustrator→Form behält **Verläufe, Konturen, Transparenz**; **SVG als bearbeitbare Formebenen**; Licht wirft Schatten (Advanced 3D); Unmult; Gate/Kompressor |
| 25.4 (Aug. 2025) | **Quick Offset:** ausgewählte Ebenen/Keys mit **Strg+Alt ziehen** = gestaffelt versetzen (auch auf Zwischenframes, wirkt weicher) |
| 25.2 (Apr. 2025) | **Null-Steuerungen für Positionspunkte/Pfadpunkte** (ersetzt Create Nulls From Paths.jsx); schnelle Vorschau RAM + Platte |
| 25.0 (Okt. 2024) | Spectrum-Oberfläche, Kamera/Licht im Eigenschaften-Bedienfeld |
| 24.x | KI-Roto-Pinsel, 3D-Modelle + Advanced 3D, CC Force Motion Blur mit Verschlussphase, Keys über mehrere Ebenen kopieren |
| 23.x | **H.264 direkt aus der Renderliste**, wählbare Spurmatten, **Eigenschaften-Bedienfeld** (23.4) |
| 22.6 | **Keyframe-Farblabels** (Rechtsklick > Label; „Select Label Group“) |

Projekte aus 26 öffnen laut Berichten nicht in 25 (ungeprüft).

## 2. Projekt-Architektur für Figuren

- **Vorkomponieren (Strg+Umschalt+C):** „Alle Attribute belassen“ =
  Transformationen bleiben außen, neue Komp in Ebenengröße. „Alle Attribute
  verschieben“ = Eigenschaften wandern hinein, Komp in Elterngröße.
- **Transformationen falten = kontinuierlich rastern** (derselbe Schalter).
  Form- und Textebenen sind immer kontinuierlich gerastert; AI/PDF brauchen
  den Schalter für Schärfe über 100 %.
  - **Renderreihenfolge:** Rasterebene: Masken → Effekte → Transformation →
    Stile. Kontinuierlich gerasterte Vektorebene: Masken → **Transformation
    → Effekte** (Effekte sehen dann anders aus).
  - Effekt, geschlossene Maske oder Stil auf einer gefalteten
    Unterkomposition: erst wird das Innere gerendert, dann der Effekt.
- **Nullobjekte und Elternschaft:** Strg+Alt+Umschalt+Y. Ankerpunkte direkt
  nach dem Import mit **Y** (Ausschnitt-Werkzeug) an die Drehpunkte, vor dem
  ersten Key. Namen wie `STRG_Körper`, `L_`/`R_`, Labelfarben; Strg+F sucht
  in der Zeitleiste.
- **Essential Properties** (früher Master Properties) für eine Figur in
  vielen Szenen: Komp im Essential-Graphics-Bedienfeld als primär wählen →
  „Unterstützte Eigenschaften solo“ → Eigenschaften hineinziehen, umbenennen →
  Komp verschachteln. Änderung in einer Szene = lokale Abweichung; **Push**
  schreibt sie in alle Instanzen, **Pull** verwirft sie.
  **Dropdown-Menü-Steuerung** als Schalter für Ausdruck oder Mundset.
- **Quelle ersetzen:** Projektelement mit **Alt** auf die Ebene ziehen; Effekte
  und Keys bleiben.
- **Zeitverzerrung:** Strg+Alt+T (setzt Keys an Anfang und Ende).
  **Standbild** (Ebene > Zeit > Standbild) setzt einen Hold-Key und
  **löscht bestehende Zeitverzerrungs-Keys**.
- **Tausch-Kompositionen:** jeder Zustand (Mund, Auge, Braue) auf einem
  eigenen Bild einer Unterkomposition; per Zeitverzerrung mit Hold-Keys oder
  Dropdown wählen. Für Character-Animator-Viseme Abstand nach `ch-nach-ae.md`.
- **Zeit posterisieren** (Effekt > Zeit): Ebene auf eine Bildrate sperren;
  Wert nur mit Hold-Keys animierbar. Adobe empfiehlt stattdessen
  Kompositionseinstellungen > Erweitert > **„Bildrate bei Verschachtelung
  oder in der Renderliste beibehalten“**. Auf Zweien bei 25 fps = 12,5 fps
  (Dezimalraten posterisieren laut Nutzern teils ungenau). Schritte auf
  ungerade Frames: Einstellungsebene um 1 Frame verschieben.

## 3. Keyframes und Timing

- **Diagrammeditor (Umschalt+F3):** Wertediagramm und
  Geschwindigkeitsdiagramm. **Dimensionen trennen** für Position X/Y.
  Geschwindigkeitsgriff links nach rechts ziehen = langsamer Start, schneller
  Stopp; rechts nach links = schneller Start, langes Ausrollen. Flaches
  0-Stück = gehaltene Pose. School of Motion bevorzugt das Wertediagramm.
- **Keyframe-Geschwindigkeit** (Animation > Keyframe-Geschwindigkeit):
  Ein-/Ausgang und **Einfluss %** exakt eintippen.
- **Easy Ease:** F9 · Umschalt+F9 Ease In · Strg+Umschalt+F9 Ease Out
  (Laptop evtl. mit Fn). Easy Ease = Geschwindigkeit 0, Einfluss 33,33 %
  (laut Adobe-Auszug).
- **Organische Akzente** [Empf.]: aus der Vorbereitung scharf heraus
  (ausgehender Einfluss 60–80 %), schneller Weg, langes Hineinbremsen in die
  Pose (eingehender Einfluss 70–90 %). Nicht durch Quellen beziffert; nach
  Auge feinstellen.
- **Interpolation:** Linear, Bezier (unabhängige Griffe), Kontinuierliche
  Bezier, Auto-Bezier, **Hold** (Animation > Interpolation unterdrücken,
  Strg+Alt+H). Räumlich Standard Auto-Bezier; gleiche Positionen mit
  Auto-Bezier „bumerangen“ → Hold oder Linear. Voreinstellung „Räumliche
  Interpolation standardmäßig linear“ je nach Version unter Allgemein oder
  Komposition.
- **Zeitlich verschiebbar (Rove Across Time):** nur räumliche Eigenschaften,
  nicht erster/letzter Key; gleichmäßige Geschwindigkeit.
- **Motion Sketch, Glätten (Smoother), Wiggler** (Fenster-Menü): Motion Sketch
  nimmt Mausbewegung auf; Glätten braucht ≥ 3 Keys (Toleranz); Wiggler
  braucht ≥ 2 Keys. Meist ist die wiggle-Expression einfacher.
- **Ebenen sequenzieren** (Keyframe-Assistent): Überlappungsdauer, Überblendung.
- **Staffeln:** Quick Offset (Strg+Alt ziehen) oder Proportional Scrubbing.
- **Überschwingen per Keys statt Expression:** genauer, aber mehr Arbeit;
  im Wertediagramm am leichtesten. Spline-Überschwinger können „unter den
  Boden“ tauchen → stehende Keys auf Nachbarframes doppeln oder Griffe
  brechen.

## 4. Hochwertig aussehen lassen

- **Bewegungsunschärfe:** Ebenenschalter **und** Kompositionsschalter.
  Kompositionseinstellungen > Erweitert: **Verschlusswinkel 180°** (bei 25
  fps = 1/50 s), Verschlussphase −90 (Standard, zentriert), Samples pro Frame
  (Form- und 3D-Ebenen, max. 64), Adaptive Sample-Grenze (2D-Ebenen, max. 256).
  Pixel-Bewegungsunschärfe für Footage, **CC Force Motion Blur** für
  verschachtelte Animation. School of Motion: Unschärfe kann Kontakte
  verstecken und Gewicht schwächen → erst nach finalem Timing einschalten;
  bei Cartoon-Schnappern Smears statt Unschärfe.
- **Linien „kochen“ lassen** (handgemachter Look, nur wenn der Stil es will):
  - Raster/Unterkomposition: **Turbulentes Versetzen** auf
    Einstellungsebene, Stärke 5–10, Größe 20–60, auf Zufallswert
    `posterizeTime(4); random(100)`.
  - Formebenen: **Pfade wackeln** (Wiggles/Sekunde 0, Zeitphase animieren).
  - 6–12,5 Wechsel pro Sekunde, winzige Stärke.
- **Kontaktschatten** [Empf., als Rezept ungeprüft]: weich gezeichnete dunkle
  Ellipse am Boden, Multiplizieren 20–40 %, **nicht** an den Körper gekoppelt;
  beim Stauchen/Landen breiter und dunkler, beim Hochgehen schmaler und
  heller (per Expression an die Körperskalierung koppeln). Ankerpunkt des
  Körpers am Bodenkontakt.
- **Schattierung:** Schatten- und Lichtformen per wählbarer Spurmatte auf den
  Körper beschneiden, Multiplizieren/Negativ multiplizieren.
- **3D:** Klassisch 3D (Füllmethoden, Spurmatten), Advanced 3D (GPU, 3D-
  Modelle, Schatten, Tiefenschärfe; Renderqualität Vorschau < 24, final
  32–64). Für 2,5D-Parallaxe Hintergrundebenen in Z staffeln, Kamera an ein
  Null hängen.

## 5. Formebenen und Vektoren

- **Ebene > Erstellen > Formen aus Vektorebene erstellen**; seit 26.0 bleiben
  Verläufe und Transparenz (Freiform-Verläufe und Füllmethoden nicht). SVG
  direkt importierbar.
- Pfad-Operationen (laufen in der Gruppe von oben nach unten, **vor** Fläche
  und Kontur): Pfade zusammenführen, **Pfad versetzen** (Konturen, innere
  Lichter), **Ecken abrunden** (weiche Kofferkanten), Zusammenziehen und
  aufblasen (Aufprall-Wölbung), **Pfade wackeln** (Kochen), Zickzack (Naht,
  Reißverschluss), **Pfade trimmen** (Zeichnen), Strudel.
- Null-Befehle (25.2): Null-Steuerungen für Positionspunkte / Pfadpunkte,
  Nullen folgen Pfadpunkten, Null zeichnet Pfad nach. Für Mund- oder
  Brauenpunkte. Achtung: Neigung oder ungleiche Gruppenskalierung versetzt
  die Punkte.
- Formen schlank halten: jedes Detail mehr ist mehr zu riggen.

## 6. Ton und Lip-Sync-Vorbereitung

- **LL** = nur Wellenform. **Ziffernblock-Komma/Punkt** = nur Ton ab
  Zeitmarke; Alt+Ziffernblock-Komma = Arbeitsbereich nur Ton. Strg+Alt ziehen
  = nur Ton scrubben.
- **Marker:** **Ziffernblock-\*** setzt Marker, ohne die Vorschau anzuhalten
  (mit ausgewählter Ebene Ebenenmarker, sonst Kompositionsmarker).
  Alt+Ziffernblock-\* öffnet das Kommentarfeld. Num-Lock an. Alt-Klick auf
  zwei Marker zeigt den Abstand im Info-Bedienfeld.
- Dialog vorher säubern: Gate, Kompressor (26.0), De-Esser (27.0).

## 7. Rendern und Ausgabe

- **MP4 direkt:** Strg+M → Ausgabemodul → H.264; Vorgaben 5/15/40 Mbit/s
  (Standard „Match Render Settings – 15 Mbps“). Mehr Kontrolle: Media Encoder.
- **Mit Alpha:** ProRes 4444 oder PNG-Sequenz, **RGB + Alpha, Direkt
  (Straight)** gegen Säume (bei Glühen beide Varianten testen). MP4 hat kein
  Alpha. PNG-Sequenz ist der robuste Rückfallweg.
- **Multi-Frame-Rendering** (Voreinstellungen > Speicher & Leistung) ist an.
- **Vorschau:** „Vor Wiedergabe zwischenspeichern“ aus (Standard),
  Festplatten-Cache an. Hängt die Vorschau: **Bearbeiten > Entleeren > Gesamter
  Arbeitsspeicher und Festplatten-Cache**. Kompositions-Profiler zeigt
  Renderkosten je Ebene.
- **Farbe:** Datei > Projekteinstellungen > Farbe: Arbeitsfarbraum,
  8/16/32 bpc. „Arbeitsfarbraum linearisieren“ gleich zu Beginn entscheiden.

## 8. Tastenkürzel (Windows; Mac: Strg→Cmd, Alt→Opt)

| Zweck | Kürzel |
|---|---|
| Eigenschaften einblenden | P Position · S Skalierung · R Drehung · T Deckkraft · A Ankerpunkt · **U** animierte · **UU** geänderte · **EE** Expressions · LL Wellenform |
| Key setzen | Alt+Umschalt+P/S/R/T |
| Springen | **J/K** voriger/nächster Key (Umschalt = nur ausgewählte Ebenen) · I/O Ebenen-In/Out · Bild auf/ab = 1 Frame (Umschalt = 10) · D Zeitleiste zentrieren · B/N Arbeitsbereich |
| Trimmen | [ ] In/Out an Zeitmarke · **Alt+[ / Alt+]** trimmen · Strg+Umschalt+D teilen · Strg+Alt+V an Zeitmarke einfügen |
| Struktur | **Strg+Umschalt+C** vorkomponieren · **Strg+Alt+T** Zeitverzerrung · Strg+Alt+Umschalt+Y Null · Strg+Alt+Y Einstellungsebene · Alt ziehen = Quelle ersetzen · ` Bedienfeld maximieren |
| Auflösung | Strg+J voll · Strg+Umschalt+J halb · Strg+Alt+Umschalt+J Viertel |
| Diagrammeditor | Umschalt+F3 |

Auf deutscher Tastatur liegen Klammern und ` anders: Bearbeiten >
Tastaturbefehle prüfen.

## 9. Rezepte

- **Überlappung durch Versatz:** Nebenteile (Griff, Deckel, Brauen,
  Bartspitze) 1–3 Frames später keyen (Quick Offset); Zwischenframe-Versatz
  wirkt weicher. Zwei Keys können keine Vorbereitung und kein Nachschwingen:
  Keys ergänzen.
- **Nie ganz still:** in Posen hineinbremsen, Augen leben lassen
  (Blinzeln, Sprünge), kleine Folgepose. Hold-Keys stoppen tot → statt Hold
  schwach animierte, eingebremste Keys.
- **Stauchen beim Landen (Beispiel Noble Desktop):** beim Kontakt auf ca.
  60–64 % Höhe, im Flug 110–115 % gestreckt; schnell in die Streckung, langsam
  ausrollen; Ankerpunkt am Boden; Unschärfe erst nach finalem Timing.
  **Für einen Koffer deutlich weniger** (`schauspiel-und-timing.md` §9).
- **„Auf Zweien“ für Handgemachtes:** Figuren-Unterkomposition auf 12,5 fps
  posterisieren; Kamera auf Einsen lassen.
- **Eine Figuren-Komp für alle Szenen:** Ausdrucks- und Mundsets, Farben als
  Essential Properties; Keyframe-Labels für Posen und Akzente.
- **Lip-Sync-Schleife:** halbe Auflösung, Vor Wiedergabe zwischenspeichern,
  im Ton-Vorschaumodus Silben mit Ziffernblock-\* markieren, Mundwechsel
  (Hold) auf die Marker.

---

Quellen: community.adobe.com (Ankündigungen 27.0, 26.5, 26.3, 26.2, 26.0;
Feature Focus Quick Offset, Null-Befehle, H.264 aus der Renderliste,
Keyframe-Farblabels; Schatten in Advanced 3D; Posterize-Time-Dezimalfehler;
ProRes-4444-Alpha) · blog.adobe.com (2023–2026) · digitalproduction.com ·
helpx.adobe.com (Vorkomponieren, Ebenen, Zeitverzerrung, Geschwindigkeit,
Interpolation, Vorschau, Marker, Bewegungsunschärfe, Farbmanagement, MFR;
über Suchauszüge) · schoolofmotion.com (Graph Editor, Bewegungsunschärfe,
Charakter-Hacks, Tastenkürzel) · adobe.com/learn (Master Properties,
Keyframes) · provideocoalition.com (Motion Blur, Wiggle Paths, Sequence
Layers, Trimmen) · premiumbeat.com (Linienkochen) · nobledesktop.com
(Squash & Stretch) · blog.frame.io, storyblocks.com (Kürzel) ·
animationmentor.com (Moving Hold).
