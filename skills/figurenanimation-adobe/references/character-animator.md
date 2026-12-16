# Character Animator: Puppet, Verhalten, Aufnahme, Lip Sync

Stand: Character Animator **26.0** (Jan. 2026). Seit 23.6 (Aug. 2023) gab es
nur Stabilitäts-Updates, keine neuen Funktionen. Tutorials von 2020–2023
passen also noch zur Oberfläche. Character Animator hat **keine Skript-
Schnittstelle**: Automatisieren geht nur davor (Photoshop) und danach (After
Effects). Pro-Modus braucht ein Creative-Cloud-Abo; Starter-Modus ist
kostenlos, aber ohne Rig-Arbeitsbereich und mehrspurige Zeitleiste.

## Inhalt
1. Oberfläche in Kürze
2. Puppet-Aufbau: Ebenen, Unabhängigkeit, Netz
3. Griffe: Ursprung, Pin, Stab, Dragger, Dangle
4. Verhalten (Behaviors) und ihre Regler
5. Lip Sync: Mundformen, Berechnen, Nachbessern
6. Aufnehmen in Durchgängen (Takes, Replays, Keyframes)
7. Weniger steif: was wirklich hilft
8. Export
9. Fehler und Lösungen
10. Rezept: Edy als Puppet

---

## 1. Oberfläche in Kürze

- Arbeitsbereiche: Start, **Rig** (Aufbau, Verhalten, Griffe, Trigger),
  **Record** (Aufnahmen), Stream (Live).
- Bedienfelder: **Puppet** (Ebenenbaum, Krone = unabhängig, Finger = Trigger),
  **Properties** (Behaviors, Tags, Layer, Puppet Mesh, Replays), **Scene**,
  **Timeline**, **Triggers**, **Controls**, **Rigging Issues** (zeigt fehlende
  Tags, falsche Unabhängigkeit; beim Aufnehmen schließen, kostet Leistung).
- Über das PS-/AI-Symbol im Project-Bedienfeld die Grafik öffnen; Speichern
  in Photoshop aktualisiert die Puppet automatisch.
- SVG-Import gibt es seit 22.5 nicht mehr: PSD oder AI verwenden.

## 2. Puppet-Aufbau: Ebenen, Unabhängigkeit, Netz

- Struktur: oberste Gruppe `+Name`, darin **Head** (alles darin folgt dem
  Kopf-Tracking). Head und Body als **nicht unabhängige Geschwister**, damit
  Kopfbewegung den Körper wie Gummi mitbiegt. Body nicht in Head schachteln.
- **Auto-Tagging** über exakte Namen: Head, Left/Right Eyebrow, Left/Right
  Eye (mit Eyeball, Pupil, Blink), Mouth, Jaw … „Fixed“ im Namen setzt den
  Fixed-Tag. Tags auch von Hand unter Properties > Tags. **Die Tags sind
  maßgeblich**, nicht die Namen (Adobes eigene Seiten schreiben die Namen
  uneinheitlich).
- **Unabhängigkeit (Krone oder „+“ vor dem Namen):** startet ein eigenes
  Netz („eigenes Gummiblatt“). Seit 2019 geht das für jede einzelne Ebene.
  - Augen, Brauen, Mund, Pupillen **unabhängig**, sonst verzieht sich das
    Gesicht, wenn der Mund aufgeht, oder die Teile wirken festgepinnt.
  - Körper: **ohne** Unabhängigkeit anfangen und nur wo nötig ergänzen. Kopf
    oder Körper nie krönen, wenn sie sich biegen sollen.
- **Anheftung (Attach Style)** für unabhängige Ebenen: **Weld** (klebt, kein
  Bewegen/Drehen/Skalieren), **Hinge** (nur drehen), **Free** (alles).
  Standard Weld, die oberste unabhängige Gruppe Free. Die Gesamtfigur auf
  **Free**, sonst wirkt sie gequetscht.
- **Netz:** Mesh Shape Auto/Contour/Rectangle (Contour für saubere
  Verformung), Mesh Island Connection Width ≥ 1 (bei 0 verschwinden nicht
  verbundene Teile), Mesh Expansion (höher = Kanten werden nicht
  abgeschnitten, aber getrennte Bereiche verformen sich gemeinsam), Density.
- **Versteckte Ebenen verformen trotzdem mit:** ungenutzte Grafik löschen.
  Nur-Umriss-Grafik wird als Linie vernetzt: gefüllte Formen verwenden.

## 3. Griffe: Ursprung, Pin, Stab, Dragger, Dangle

- **Ursprung (Origin, grüner Kreis):** Drehpunkt. An den echten Drehpunkt
  setzen (Haaransatz, Kinn, Boden). „Reset Origin Position“ zentriert neu.
- **Pin (Fixed):** hält einen Punkt völlig fest.
- **Stab (Stick):** Bereich darf sich nicht biegen, aber dehnen. An Gelenken
  Lücken lassen, Stäbe nie kreuzen.
- **„Pins halten fest, Stäbe verhindern Biegen“** – man braucht beides.
  Biegen steuern mit Stäben statt mit Krone: Pins an die Basis, Stäbe an
  Kanten, die gerade bleiben, die Biegezone frei lassen.
- **Dragger (Draggable):** mit der Maus ziehbar.
- **Dangle:** gewichtete Kugel für Physik. Breite hängende Teile: Ursprung
  oben, Stab oben quer mit Fixed-Tag, mehrere Dangle-Griffe unten.
- Mehr Netzdichte lokal: zusätzliche Griffe mit unbenutztem Tag (z. B. „Jaw“).

## 4. Verhalten (Behaviors) und ihre Regler

Neue Puppets haben Dragger, Eye Gaze, Face, Lip Sync, Physics, Transform,
Triggers. Breathe, Auto Blink, Wiggler, Layer Picker, Motion Trigger, Cycle
Layers, Nutcracker Jaw muss man hinzufügen. **Ein Verhalten darf mehrfach
vorkommen** (Vorlagen haben zwei Face-Verhalten: eins für den Kopf, eins für
den Körper), jedes mit eigener Stärke; ein Physics auf einer Gruppe
überschreibt das globale.

| Verhalten | Wichtige Regler | Nutzen für Edy |
|---|---|---|
| **Face** | Head Position/Scale/Tilt Strength, Eyebrow Strength, Raised/Lowered Eyebrow Tilt, Move Eyebrows Together, Eyelid Strength (0 = kein Webcam-Blinzeln), Parallax, **Smoothing (Adobe: ≥ 60 %)**, **Pose-to-Pose Movement** + Minimum Pose Duration | Kippen/Wippen des ganzen Koffers, Brauen; Pose-to-Pose hält Posen statt Dauerbewegung |
| **Physics/Dangle** | Spring Stiffness (bis 200 %; ~100 % starr, ~1 % federnd), Damping, **Squashiness** (flächenerhaltendes Stauchen), Gravity Strength/Direction, Wind Strength/Direction/**Variation**; Collide: Weight, Friction, Bounciness | **Bart**: unabhängig, Hinge/Weld (bei Free fällt er beim Start runter), eigenes Physics |
| **Breathe** | Breaths per Minute, Max/Min Scale, Offset/Direction; skaliert um den Breathe-Griff | nur sparsam; keine sichtbare Dauerschleife |
| **Transform** | Anchor, Position, Scale X/Y, Rotation, Opacity; wirkt nur auf Griffe mit Transform-Tag | **Stauchen/Strecken** eines Netzteils, Anker unten |
| **Dragger** | After Move: **Return to Rest** + Return Duration (z. B. 0,3 s) oder Hold in Place | Neigen und Zurückfedern über einen Griff oben |
| **Auto Blink** | Blinks per Minute, Blink Duration (ms), Randomness | Notlösung; besser Blinzeln gezielt (Trigger/AE) |
| **Eye Gaze** | Strengths, Snap Eye Gaze, Minimum Snap Duration, Smoothing | Augensprünge statt Gleiten |
| **Wiggler** | Wiggliness | **nur Illustrator-Vektoren**, nicht PSD |
| **Layer Picker** | Index/Percentage Offset, **Audio Input** + Audio Sensitivity, Keyboard, Camera; **Minimum Duration** gegen Flackern | Posen nach Lautstärke wählen |
| **Motion Trigger** | Speed Threshold (px/Frame), Minimum Duration; Gruppen At Rest/Moving Left/Right/Up/Down | gezeichnete Lehn-Posen bei Bewegung |
| **Nutcracker Jaw** | Camera/Audio Flappiness; **negativ = bewegt sich nach oben** | Kofferdeckel „klappt“ beim Sprechen |
| **Auto-swap + Leader/Follower** (22.5) | Swap Set mit Auto-swap; Leader-/Follower-Griffe gleichen Namens | gezeichnete Stauch-/Streckposen statt Verformung |
| **Cycle Layers** | Start, Advance Every, Cycle Once/Continuously | Bildfolgen |

**Für Edy nicht brauchbar:** Body, Walk, Limb IK, **Motion Library**
(braucht Body + Limb IK auf derselben Ebene und mindestens einen Arm).

## 5. Lip Sync: Mundformen, Berechnen, Nachbessern

- Gruppe **Mouth** mit **Neutral** (Pflicht), **Smile**, **Surprised**
  (optional, kamerageführt, stumm) und 11 Visemen: **Aa** (früher „Ah“, beide
  Namen gehen), **D, Ee, F, L, M, Oh, R, S, Uh, W-Oo**. Zuordnung: K → S,
  Th → L, B/P → M. Rechtsklick auf ein Visem bietet Alternativen.
- Einstellungen > Lip Sync: **Viseme Detection** (Dichte der Viseme),
  **Version** (Engine; 3.4 von 2020 ist die genaueste), Audio-based Muting,
  Camera-based Muting. Face > Mouth Strength skaliert Viseme **nicht**.
- **Berechnen:** Ton importieren, in die Szene legen, Puppet-Spur wählen,
  **Timeline > Compute Lip Sync Take from Scene Audio**. Mit Skript genauer:
  Ton auswählen, Properties > Transcript > Import (UTF-8-.txt), Puppet- und
  Tonspur wählen, **Compute Lip Sync Take from Scene Audio and Transcript**
  (nur Englisch; Viseme Detection gilt dann nicht).
- **Nachbessern in der Zeitleiste:** Ränder ziehen = kürzen; Rechtsklick =
  anderes Visem oder **Silence**; Alt+Rechtsklick über der Visem-Zeile = Visem
  einfügen; `/` teilt; Anfangsbuchstabe ersetzt; ↑/↓ verschiebt um 1 Frame.
  Bearbeiten > Kopieren überträgt die Lip-Sync-Aufnahme auf andere Puppets.
- **Ausdünnen ist Qualität:** Zappelnde Einzelframes entfernen, M/B/P mind.
  2 Frames, nicht jede Silbe (siehe `schauspiel-und-timing.md` §6).
- **Speech-Aware Animation:** **Timeline > Compute Head Movement from
  Speech** erzeugt eine Camera-Input-Aufnahme für Face (Kopfbewegung und
  Brauen aus der Sprache), **nicht** den Mund. **Bekannter Fehler seit 23.0:
  Ergebnis ruckelt**, Pose-to-Pose glättet es nicht (August 2024 noch
  offen; ob 25/26 behoben, ungeprüft). Umweg laut Moderator: Face-only-
  Replays je Pose, Übergänge über Blend-Griffe. Bleiben die Brauen in der
  Stille „böse“ stehen: Eyebrow Strength senken.

## 6. Aufnehmen in Durchgängen

- **Scharfschalten:** roter Punkt an der Puppet-Spur und an den Verhalten/
  Eingängen. Transform und Physics laufen passiv mit. Jeden Regler kann man
  aufnehmen, wenn man ihn scharfschaltet und während der Aufnahme ändert.
- **Set Rest Pose** vor jeder Webcam-Aufnahme.
- **Takes:** neue Aufnahme liegt oben; **Blend-Griffe** (Quadrate oben an
  den Ecken) blenden in die darunterliegenden über; **≈ 8 Frames** geben
  weiches Ein- und Ausschwingen.
- **Langsamer aufnehmen = glattere Bewegung** (Geschwindigkeit neben Record).
- **Für jeden Griff eine eigene Aufnahme:** zweiten Dragger hinzufügen und
  umbenennen, dann einzeln aufnehmen.
- **Keyframes (seit 3.0):** Stoppuhr, mind. zwei Keys, **F9 = Ease**;
  „Create Take from Keyframes“. Aufnahmen überschreiben Keyframes desselben
  Reglers.
- **Replays:** ca. 1 s einer Geste aufnehmen, Takes wählen, Rechtsklick >
  **Create Replay and Trigger**, „When Trigger Ends“ auf Stop/Sustain. Seit
  23.6 zentral bearbeitbar (Properties > Replays > Edit Replay).
  **Create Blended Hold Replay and Trigger** macht aus einem Reglerwert eine
  auslösbare Pose (z. B. Stauchen auf Taste).
- **Pose-zu-Pose mit Draggern (Adobe):** Dragger auf Hold in Place, posieren,
  als 1-/2-Frame-Take speichern (Strg+1/2/3), Übergänge über Blend-Griffe.
- **Reihenfolge der Durchgänge** („plussing“): 1. Kopfbewegung aus Sprache
  oder Webcam-Face → 2. Face von Hand, langsamer aufgenommen, darübergeblendet
  → 3. Dragger-/Transform-Akzente → 4. Trigger → 5. Keyframe-Feinschliff →
  6. wiederkehrende Gesten als Replays.
- **Szenenkameras** (seit 3.0): Scene-Menü, Camera Transform für Schwenk/
  Zoom; oberste Kamera gewinnt; nicht verwechseln mit „Camera Input“
  (Webcam).
- Bildrate jederzeit änderbar: 12 fps wirkt gestuft, 60 fps glatt. Für den
  Export nach After Effects die Bildrate der AE-Komposition nehmen (25 fps).

## 7. Weniger steif: was wirklich hilft

1. **Biegen statt Schieben:** Kopf und Körper in einem Netz, Pins unten,
   Stäbe an geraden Kanten, Biegezone frei.
2. **Gesichtsteile unabhängig**, Körper nicht.
3. **Mehrere Face-Verhalten** mit unterschiedlicher Stärke (eins führt das
   Gesicht, eins bewegt den Körper weniger und später).
4. **Bart mit eigenem Physics:** niedrige Spring Stiffness, etwas Damping,
   leichter Wind mit Variation.
5. **Zurückfedern:** Dragger mit Return to Rest.
6. **Extreme zeichnen statt verbiegen:** Swap Sets, Auto-swap, Motion Trigger.
   Den Tausch ca. 6 Frames vor Ende der Überblendung starten, dann versteckt
   er sich in der Bewegung.
7. **Webcam-Zittern ist kein Leben:** Ruhepose neu setzen, Licht verbessern,
   Kamera aus, Stärken senken. Smoothing ≥ 60 %.
8. **Grenze erkennen:** Für weiches Nachschwingen, Überlappung und
   Akzent-Timing ist After Effects das stärkere Werkzeug. Dann Lip Sync aus
   Character Animator übernehmen und den Körper in AE animieren
   (`ch-nach-ae.md`).

## 8. Export

- **Datei > Exportieren > PNG-Sequenz und WAV** (Strg+Alt+M): transparente
  PNGs + 48-kHz-Stereo-WAV. **Zuverlässigster Weg mit Alpha.**
- Video mit Alpha über Media Encoder: QuickTime GoPro CineForm RGB 12-bit
  mit Alpha; ProRes 4444 gemischte Berichte (teils schwarzer Hintergrund).
  In 22.3 war Alpha falsch gekennzeichnet (in AE als vormultipliziert
  interpretieren); ab 23.0 behoben.
- Quick Export: nur H.264.
- **Dynamic Link** nach After Effects: Szene ins AE-Projekt ziehen bzw. .chproj
  importieren; aktualisiert live, Character Animator muss nicht laufen.
  Gleiche Versionen nötig; Berichte über kurz verschwindende Figur → dann
  lieber rendern. **Achtung:** Laut Adobe-Forum verbindet sich AE 2027 (27.0)
  nicht mit Character Animator; Umweg AE 26.5 mit Ch 26.0.
- Alle Videowege liefern in After Effects **flaches Bildmaterial**; die
  Puppet-Teile sind dort nicht mehr einzeln bearbeitbar. Ausnahme: Lip Sync
  als Keyframes (`ch-nach-ae.md`).
- Puppet als .puppet exportieren (eigenständig). Datei > Copy Media Files
  into Project Folder sammelt externe Dateien.

## 9. Fehler und Lösungen

| Problem | Lösung |
|---|---|
| Körper wackelt wie ein Wasserbett | falsche/streunende Tags (z. B. Brauen-Tag), Augen ohne Blink-Tags, doppelte Head-Griffe entfernen |
| Körper folgt dem Kopf/verformt sich zu stark | Stäbe setzen statt Kopf krönen; oberste Gruppe Free |
| Stelle bleibt hängen, wenn der Kopf sich bewegt | Kopfgruppe unabhängig oder oberste Gruppe Free |
| Brauen verformen andere Ebenen | „+“ fehlt |
| Brauen bewegen sich nicht | Namen/Tags prüfen, Eyebrow Strength > 0 |
| Ebenen verschwinden | Mesh Island Connection Width ≥ 1 |
| Dangle-Gruppe fällt beim Start | von Free auf Hinge/Weld |
| Langsames Nachrutschen nach Posen | vereinfachen, Contour-Netz, Hold in Place + Pose-Takes, Posen tauschen |
| Return-to-Rest schnappt bei Hinge zurück | Weld, Transform-Tag am Griff oder Fixed nahe dem Gelenk |
| Standard eines Swap Sets bleibt sichtbar | Layer Picker auf die Elterngruppe; leere Standardebene |
| Zittern | Kamera aus und mit Maus testen; Licht; Brille stört |

## 10. Rezept: Edy als Puppet (Ableitung, als Ganzes ungetestet)

1. **PSD:** `+Edy` › `Head` (obere Schale + Gesicht) und `Body` (untere
   Schale), beide nicht unabhängig. In Head: `+Left Eyebrow`, `+Right
   Eyebrow`, `Left Eye`/`Right Eye` (Eyeball, `+Pupil`, Blink), `+Mouth`
   (Viseme), `+Beard`; ggf. `+Handle`, `Jaw` (Deckel).
2. **Rig:** Pins an der Unterkante; kurze waagrechte Stäbe über Deckel und
   Boden, damit die Flächen gerade bleiben und die „Taille“ biegt; Head-
   Ursprung an der Taille. Bart: Ursprung unter dem Mund, Dangle an den
   Spitzen, eigenes Physics.
3. **Grundbewegung:** Face-Position/-Neigung verbiegt die Schale. Rutscht der
   Koffer, Head Position Strength senken. Zweites Face auf Head lässt das
   Gesicht führen.
4. **Akzente:** Transform-Griff oben + Blended Hold Replays fürs Stauchen;
   Dragger oben mit Return to Rest fürs Neigen; Motion Trigger/Auto-swap für
   gezeichnete Lehn-Posen.
5. **Durchgänge:** Kopf aus Sprache → Face von Hand → Akzente → Trigger →
   Keyframes.

---

Quellen: helpx.adobe.com (Character-Animator-Handbuch: behaviors,
export, prepare-artwork, attachment-and-handles, keyframes, scene-cameras,
starter-mode; für die Recherche gesperrt, Inhalte über Suchauszüge) ·
adobe.com/learn/adobe-character-animator (build-animated-face,
create-animated-body, create-animated-eyes-eyebrows, add-physics,
recording-editing-performances, use-triggers, lip-sync-mouth-shapes) ·
pages.adobe.com/character/en/autoswap · community.adobe.com (Feature Focus:
Speech-Aware Animation, More accurate lip sync, Transcript-based lip sync,
Auto-swap, Motion Library; Detailed changes Okt. 2017, Okt. 2018, Apr. 2019;
zahlreiche Fehlerthreads) · electropuppet.com · en.wikipedia.org
(Versionsgeschichte).
