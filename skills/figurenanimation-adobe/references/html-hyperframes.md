# Figur in HTML: HyperFrames

Wann diese Datei: Das Video entsteht in **HyperFrames** (HTML + GSAP, Frame
für Frame zu MP4 gerendert), im Chat über den Konnektor „HyperFrames by
HeyGen“ oder lokal mit der Kommandozeile (`npx hyperframes`). Für den Film
als Ganzes (Szenen, Grafiken, Schrift) gilt der jeweilige Video-Ablauf; diese
Datei regelt die **sprechende Figur** darin.

Herkunft: [D] = HyperFrames-Doku/Quelltext, GSAP-Doku, Rhubarb-README;
[T] = hier selbst getestet (HyperFrames-CLI 0.10.46, GSAP 3.14.2, Rhubarb
1.14.0, Linux); [A] = Ableitung. Stand Dezember 2026; Quellen in `quellen.md`.

## Inhalt

1. Was in HTML anders ist
2. Die fertige Vorlage `assets/hyperframes_figur.html`
3. Ebenen vorbereiten
4. Mundformen erzeugen
5. Regie in Listen
6. Regeln, damit jeder Frame stimmt
7. Prüfen
8. Im Chat über den Konnektor
9. Grenzen und Fallen

---

## 1. Was in HTML anders ist

- **Keine Expressions, keine Character-Animator-Viseme.** Der Renderer spielt
  nie ab, er springt für jeden Frame auf `t = Frame / fps` [D]. Alles, was
  sich bewegt, muss darum eine **reine Funktion der Zeit** sein: dieselbe
  Zeit ergibt immer dasselbe Bild, auch rückwärts und mit mehreren Workern.
- **Kein fertiger Baustein für Figuren.** Die HyperFrames-Registry (456
  Einträge) hat nichts für Lip Sync, Münder, Viseme, Augen oder Blinzeln
  einer Figur [D]. Nächste Vorbilder: `stop-motion-cadence` (ein Treiber,
  Zustand nur aus der Zeit, Stauchen mit Drehpunkt am Boden) und
  `lottie-character-walk` [D].
- **HyperFrames liefert nur Wortzeiten** (`npx hyperframes transcribe`), keine
  Mundformen [D]. Die Mundformen kommen aus Rhubarb Lip Sync oder aus
  `scripts/mundformen.py` (§4).
- **Avatar-Lip-Sync passt nicht:** HeyGens Lip Sync arbeitet nur auf echtem
  Video (und kostet Credits je Sekunde) [D]. Avatar-Werkzeuge malen ein
  Gesicht in jedem Bild neu; für eine gezeichnete Figur mit Ebenen ist das
  weder steuerbar noch stilsicher. Gezeichnete Figuren tauschen gezeichnete
  Mundformen, wie Character Animator.
- **Eine Figur ist HTML:** Ebenen als `<img>` (oder SVG) in verschachtelten
  `<div>`-Hüllen, eine Hülle je Aufgabe (Ort, Neigung, Stauchen, Kiefer,
  Nachschwingen), weil jede Eigenschaft nur **einen** Schreiber haben darf [D].

## 2. Die fertige Vorlage `assets/hyperframes_figur.html`

Eine Unterkomposition, die dasselbe kann wie das After-Effects-Rig, alles aus
Listen:

| Teil | Was passiert |
|---|---|
| Mund | genau ein Mundbild sichtbar, harter Wechsel (kein Überblenden) |
| Bart = Kiefer | wird bei offenen Formen länger (Fläche bleibt), gleitet 1 Frame vor dem Bildwechsel los, auf schnell (2 Frames), zu langsamer (3 Frames) |
| Schnurrbart = Lippe | hebt sich wenig, presst bei M/B/P, breit bei E/I, schmal bei U/O; Breite folgt dem Kiefer 1 Frame später, Spitzen beginnt früh |
| Körper | **Gesten-Kern** wie in AE (dieselben Gesten, Regler, Streuung): Haltungen, Akzente mit Vorbereitung und Überschwingen, Stauchen mit gleicher Fläche, Neigung aus dem Boden, Hüpfer |
| Bart nachschwingen | hängt dem Ansatz in der Szene nach (Drehung und Länge), wie `expressions.md` §4b, ohne DOM-Messung |
| Brauen | Ausdruck pro Gedanke (freundlich, hoch, staunen, ernst, besorgt, skeptisch, denken, Gruß) plus Kanal Brauen der Gesten; links und rechts ungleich und 1 Frame versetzt |
| Augen | Blick per Liste, Sprung 3 Frames (kleine Sprünge 2) mit 1 Frame Abfedern, rechtes Auge 1 Frame später; Pupillen mit Maske im Augenweiß; kleine Augen-Sprünge in Haltephasen ab ca. 2,5 s (abschaltbar); Blinzeln bei großen Blickwechseln automatisch |
| Blinzeln | schnell zu, kurz zu, langsamer auf (normal, lang, halb); Lid klappt herunter oder Bild „Auge zu“ |

**Einbau:**

1. Datei als `compositions/figur.html` ins Projekt, Ebenen nach
   `assets/figur/` (§3).
2. In `index.html` einen Host setzen, mit derselben Startzeit wie die
   Tonspur (in der Unterkomposition läuft die Zeit ab Host-Start [D]):
   ```html
   <audio id="vo" src="assets/ton.wav" data-start="0" data-volume="1" data-track-index="2"></audio>
   <div id="figur-host" data-composition-id="figur" data-composition-src="compositions/figur.html"
        data-start="0" data-duration="46.5" data-track-index="1"
        data-width="1920" data-height="1080"></div>
   ```
3. Am Root `data-motion-blur="on" data-motion-blur-events="on"`: Die
   Bewegung kommt aus einem `onUpdate`, ohne `-events` bleibt sie scharf [D].
4. In der Vorlage ausfüllen: **1. DATEN** (Listen, §5), **2. FIGUR**
   (Leinwandgröße, Drehpunkte in Leinwand-Pixeln: Boden, Bartansatz,
   Schnurrbart, Augen, Lid-Oberkante, Brauen; Ort in der Szene; Skala),
   **3. REGLER** (gleiche Namen und Startwerte wie in AE, `edy.md` §6),
   dazu `FPS` und `DAUER` (= `data-duration` des Hosts).

**Prüfstand [T]:** Mit Platzhalter-Ebenen und Edys englischem Satz „Hi, I'm
Eddie, and today, let's talk about export controls“ (6 s, 30 fps, Mundformen
aus Rhubarb) im echten HyperFrames gerendert: `lint` 0 Fehler (1 Hinweis:
Datei lang), Render 9 s. Bild für Bild angesehen: Mundformen wechseln, Bart
wird bei offenen Formen länger, Schnurrbart liegt über der Mundoberkante,
Hüpfer mit Strecken, Flug mit Bewegungsunschärfe und Stauchen bei der
Landung, Blinzeln, Blick zur Seite mit Neigung, Brauen-Gruß. In einer
Node-Simulation aller 180 Frames: immer genau ein Mund sichtbar, Pupillen
nie im Gleichschritt, keine Sprünge (Kiefer ≤ 3,4 % je Frame, Schnurrbart
≤ 2 px). **Noch nicht mit Edys echten Ebenen gelaufen:** Drehpunkte und
Pupillenweg müssen an die echte Zeichnung angepasst werden.

## 3. Ebenen vorbereiten

- **Alle Ebenen auf derselben Leinwand** exportieren (gleiche Größe,
  transparent, nicht beschnitten). Dann liegen sie ohne Verschieben
  deckungsgleich, und alle Drehpunkte sind Leinwand-Pixel. In Photoshop:
  Datei > Exportieren > Ebenen in Dateien, ohne „Beschneiden“.
- **Größe:** mindestens Endgröße × größte Skalierung; für 1920 × 1080 reicht
  eine Leinwand in doppelter Anzeigegröße. Hochskalierte PNGs werden weich;
  SVG bleibt scharf [D].
- **Ebenen und Dateinamen** (Reihenfolge von unten nach oben, `photoshop.md`
  §5): `koerper` (mit Wangenbart, ohne Mund, ohne Kinnbart), `bart`
  (Kinnbart = Kiefer), `mund-X` … `mund-H` (nur der Mund, ohne Bart- oder
  Hautflicken), `schnurrbart`, `augen-weiss`, `pupille-l`, `pupille-r`,
  `lid-l`, `lid-r`, `braue-l`, `braue-r`.
- **Münder einer Character-Animator-Puppe weiterverwenden** [A]: X = Neutral,
  A = M, B = S, C = D, D = Aa, E = Oh, F = W-Oo, G = F, H = L
  (`gesicht-und-sprechen.md` §3). Dateien einfach so benennen.
- **Lid:** Entweder eine Lid-Ebene in Körperfarbe, die von der Oberkante
  herunterklappt (`blinzelnArt: "lid"`, erlaubt Halb-Blinzeln), oder das
  geschlossene Auge als Bild (`"bild"`, wie die Blink-Ebene in Ch).
- **Lächeln über die Augen:** Wer eine Unterlid-Ebene hat, kann sie für
  „freundlich“ leicht anheben (Lorax-Prinzip, `gesicht-und-sprechen.md` §2);
  in der Vorlage nicht eingebaut.

## 4. Mundformen erzeugen

**a) Rhubarb Lip Sync (am genauesten)** – kostenloses Kommandozeilenprogramm,
läuft unter Windows, macOS und Linux ohne Installation aus dem Release-ZIP
[D/T]:

```
ffmpeg -i ton.mp3 -ac 1 -ar 16000 ton.wav          # Rhubarb liest nur WAV/OGG
rhubarb -f json --extendedShapes GHX -q -d text.txt -o rhubarb.json ton.wav    # Englisch
rhubarb -r phonetic -f json --extendedShapes GHX -q -o rhubarb.json ton.wav    # Deutsch und andere
python3 scripts/mundformen.py rhubarb.json --fps 30 --ton ton.wav > mund.json
```

- Englisch: Standard-Erkenner mit Textdatei `-d` (genauer). Deutsch:
  `-r phonetic`; die Textdatei wirkt dort laut Quelltext gar nicht [D].
- `mundformen.py` legt 1 Frame Vorlauf und 2 Frames Mindestdauer darüber,
  ergänzt Kiefer- und Schnurrbartwerte, skaliert den Kiefer nach Lautstärke
  (`--ton`) und **verwirft Rhubarbs `metadata`**: Darin steht der volle
  Dateipfad der WAV.
- Gemessen an Edys 46-s-Tonspur [T]: Englisch-Erkenner 16 s Rechenzeit,
  phonetisch 3 s; die beiden stimmen in 70 % der Frames überein. Qualität mit
  deutscher Sprache hier nicht geprüft.

**b) Ohne Rhubarb: aus Wortzeiten** – `scripts/mundformen.py` schätzt die
Laute aus der Schreibung:

```
npx hyperframes transcribe ton.wav --model small --language de --json   # deutsche Wortzeiten
python3 scripts/mundformen.py assets/transcript.json --sprache de --fps 30 --ton ton.wav > mund.json
```

- **Falle Deutsch:** Das Standardmodell `small.en` übersetzt Deutsches ins
  Englische; immer `--model small --language de` (oder Parakeet) [D].
  Whisper erfindet über Stille gern „Thank you.“: Wörter in der Schluss-Stille
  löschen [D].
- Gegen Rhubarb gemessen [T]: M/B/P-Verschlüsse zu 87 % getroffen (Rhubarb
  phonetisch: 80 %), gleiche Form in rund der Hälfte der Frames. Gut genug
  als Ersatz; Rhubarb vorziehen, wenn es laufen kann.

**c) Von Hand nachbessern** nach `gesicht-und-sprechen.md` §3–4: Schlüsse,
F/V, betonte Vokale, Pausen. Die Liste `MUND` ist Klartext.

## 5. Regie in Listen

Die Listen kommen aus der Regie-Tabelle (`regie-und-gespuer.md` §3), Spalten
„Geste“, „Blick“, „Ausdruck“. Zeiten in Sekunden ab Host-Start (auch
„0:14.60“). Beispiel für „Hi, I'm Eddie, and today, let's talk about export
controls.“ (Wörter: Hi 14,66 · today 16,66 · export 18,16 s) [A]:

```js
const GESTEN   = [[14.70, "huepfen"], [16.70, "kippen r 0.6"], [18.20, "betonen"]];
const BLICK    = [[17.30, "rechts"],          // ~0,9 s vor "export controls" zur Tafel
                  [19.40, "kamera"]];         // Satzende: zurück zum Zuschauer
const BLINZELN = [[16.10, "normal"]];         // Gedankenwechsel nach "Eddie,"
const BRAUEN   = [[0, "freundlich"],          // Grundausdruck
                  [14.50, "gruss"],           // Begrüßung
                  [16.60, "hoch"]];           // neues Thema
```

- Gesten-Marker sitzen auf dem Vokal des Worts (bei `huepfen` auf dem
  Absprung); die Bewegung kommt 3 Frames früher an (Regler „Vorlauf zum Ton
  Frames“).
- Blick zur Grafik 0,5–1 s **vor** dem Wort, das sie meint; großer Sprung →
  die Vorlage blinzelt mit. Erscheint die Grafik später, zuerst die Grafik,
  dann der Blick.
- Brauen-Ausdruck an Gedankengrenzen, nicht gleichzeitig mit einer großen
  Geste, nicht in den ersten/letzten 8 Frames einer Einstellung.
- Dieselbe Regie kann als Markerliste für AE dienen (`regie_marker.jsx`):
  die Gesten-Strings sind identisch.

## 6. Regeln, damit jeder Frame stimmt [D]

- Pro Komposition **eine** pausierte GSAP-Timeline, nach dem Aufbau unter
  ihrer ID in `window.__timelines` registrieren.
- Verboten: `requestAnimationFrame`, `setTimeout`/`setInterval`,
  `Date.now()`, ungeseedetes `Math.random()`, `repeat: -1`, Netzabrufe
  während des Renders, `play()`/`pause()` an Medien.
- CSS-`@keyframes` gehen (endlich, `animation-fill-mode: both`); CSS-
  `transition` nicht (läuft auf Browseruhr).
- Kein CSS-`transform` auf Elementen, die GSAP bewegt; Bewegung über
  Transforms statt `left/top/width/height`; nie Deckkraft eines `.clip`
  animieren, sondern ein Kind.
- `tl.set(…, 0)` an Position 0 wird bei Zeit 0 nicht gezeichnet:
  Startzustand ins CSS.
- Zwei Tweens oder Timelines nie auf dieselbe Eigenschaft desselben
  Elements; darum die Hüllen.
- Keine DOM-Messung in Callbacks; einmal beim Aufbau messen.
- Mundbilder nicht per `src` tauschen (Bild lädt erst beim Wechsel), sondern
  alle Münder laden und genau einen sichtbar schalten [D/T].

## 7. Prüfen

- `npx hyperframes lint` vor jedem Render. Der Hinweis
  `composition_file_too_large` bei der Vorlage ist harmlos.
- Standbilder an exakten Zeiten: `npx hyperframes snapshot . --at 14.7,16.2
  --zoom '#fg-mund' --zoom-scale 3` (an Formwechseln, Pausen, Gesten) [D].
- Kurzer Probe-Render: `npx hyperframes render --start 14 --end 20 --quality
  draft -o probe.mp4` [D].
- Bewegungsbögen: `npx hyperframes keyframes . --selector "#fg-tilt" --shot
  bogen.png` [D].
- Grobe Synchronprüfung: `npx hyperframes measure sync probe.mp4 --roi
  x,y,w,h` misst den Versatz zwischen Mundbewegung und Lautstärke (kein
  Lautvergleich) [D].
- Danach die Messung am Render: `scripts/abnahme_messen.py` mit der
  Lautliste, nach der der Mund animiert wurde (`abnahme-messen.md`).
- Telemetrie der Kommandozeile abschalten: `HYPERFRAMES_NO_TELEMETRY=1`
  (oder `DO_NOT_TRACK=1`) [T].

## 8. Im Chat über den Konnektor

Ohne Kommandozeile läuft HyperFrames über den Konnektor (Projekt anlegen und
bearbeiten, rendern). Die Werkzeuge und die Anleitung des Konnektors zuerst
lesen. Für die Figur:

- Ebenen der Figur hochladen lassen (§3) und ins Projekt nach
  `assets/figur/` legen; die Vorlage als `compositions/figur.html`.
- Mundformen: `mundformen.py` in der Code-Umgebung des Chats ausführen, wenn
  es eine gibt (nur Python, keine Pakete); Wortzeiten aus einem Transkript
  mit Zeiten. Sonst die Nutzerin bitten, Rhubarb am PC laufen zu lassen
  (§4 a) und die JSON hochzuladen.
- Vor dem Endrender kurze Ausschnitte rendern und Standbilder an
  Formwechseln ansehen; dann am Render messen (`abnahme-messen.md`).

## 9. Grenzen und Fallen

- **Kein Dauer-Atmen:** Die HyperFrames-eigene Figuren-Anleitung empfiehlt
  Atmen und Blinzeln im Leerlauf [D]. Dieser Skill bleibt dabei: keine
  sichtbare Dauerschleife; Leben in Haltephasen kommt aus Augen-Sprüngen,
  Blinzeln an Gedankenwechseln und dem Nachgeben in die Haltung.
- **Lottie** spielt keine After-Effects-Expressions ab; wer aus AE nach
  Lottie exportiert, muss vorher in Keys umwandeln [D].
- **Dünne farbige Konturen** fransen in MP4 (4:2:0) aus:
  `render --chroma-subsampling 444` (langsamer, nicht jeder Player) [D].
- **Viele große Ebenen, Weichzeichner, Filter** bremsen die Vorschau, nicht
  das Ergebnis [D].
- Lokale Renders können je Rechner um ein Pixel abweichen; bitgleich nur mit
  `--docker` [D].
- Ganz kurze Formen (unter 1 Frame) fallen beim Rendern zwischen zwei Frames
  heraus; darum 2 Frames Mindestdauer [D/T].
