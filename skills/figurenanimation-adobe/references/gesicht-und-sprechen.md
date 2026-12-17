# Gesicht beim Sprechen: Mund, Bart, Augen, Brauen

Wann diese Datei: Die Figur spricht, und sie soll dabei wie jemand wirken,
der denkt und meint, was er sagt. Gilt für jedes Werkzeug (Character
Animator, After Effects, HTML/HyperFrames). Der Körper steht in
`regie-und-gespuer.md`; hier geht es um das Gesicht.

Herkunft: [Q] = Quelle selbst gelesen; [S] = nur Auszug aus Suchergebnis
(Seite gesperrt); [A] = eigene Ableitung für eine Figur mit Bart und ohne
sichtbare Lippen, Startwert zum Testen. Quellen in `quellen.md` („Gesicht
beim Sprechen“). Frames: 1 Frame = 40 ms bei 25 fps, 33 ms bei 30 fps.

## Inhalt

1. Warum ein sprechendes Gesicht leblos wirkt
2. Zwei Achsen: Kiefer und Lippen (Bart und Schnurrbart)
3. Mundformen: was sitzen muss, was wegfallen darf
4. Timing: Vorlauf, Haltezeit, Pausen
5. Bart und Schnurrbart je Mundform
6. Augen: Sprünge, Blinzeln, Blick zur Grafik
7. Brauen: Ausdruck pro Gedanke
8. Versatz im Gesicht
9. Umsetzung je Werkzeug
10. Prüfen: messen statt abhaken

---

## 1. Warum ein sprechendes Gesicht leblos wirkt

| Sieht so aus | Was das Handwerk sagt |
|---|---|
| Ein Oval wird nur größer und kleiner | Ohne Wechsel zwischen **breit** und **schmal** wirkt Lip Sync „wie ein Mülleimerdeckel, der auf- und zugeht“ (Cliff Nordberg) [S] |
| Nur das Mundloch geht auf, Bart und Schnurrbart stehen still | Sprechen hat zwei unabhängige Achsen: **Kiefer** (auf/zu) und **Lippen** (breit, schmal, rund, gepresst). Fehlen sie, wirkt es wie Bauchreden (JALI, SIGGRAPH 2016) [Q] |
| Mund schließt nie, auch nicht bei „business“, „partner“ | M, B, P **müssen** die Lippen schließen, F und V die Unterlippe an die Zähne bringen (JALI; Rhubarb) [Q] |
| Mund steht in Pausen halb offen | Pause über ca. 350 ms: schließen; 120–350 ms: entspannen; darunter: Form halten (Rhubarb) [Q] |
| Brauen die ganze Zeit gleich (etwa dauernd besorgt) | Ausdruck wechselt **pro Gedanke**, Brauen führen den Wechsel an (Kelly, Lango) [Q/S] |
| Augen starren geradeaus | Stillstehende Augen wirken tot. Sprecher schauen ein Ding **ca. 900 ms bevor** sie es nennen an, und den Zuhörer nur 20–65 % der Zeit (Griffin & Bock 2000; Kendon) [S/Q] |

Eine Faustregel aus der Dialog-Animation: Die Mundform trägt nur einen
kleinen Teil der Wirkung; Augen, Brauen, Kopf und Körper tragen den Rest
[S, unverifiziert]. Ein perfekter Mund rettet ein totes Gesicht nicht.

## 2. Zwei Achsen: Kiefer und Lippen

- **Kiefer** = wie weit der Mund aufgeht, folgt der Lautstärke des Vokals:
  leise 0,1–0,2, mittel 0,3–0,6, laut 0,7–0,9 des größten Werts (JALI) [Q].
  Nicht jeder Vokal geht voll auf; unbetonte Wörter („und“, „the“) bleiben
  für das ganze Wort klein.
- **Lippen** = Form: breit bei E/I, schmal und rund bei U/O/W, gepresst bei
  M/B/P, Unterlippe an den Zähnen bei F/V.
- **Bei einer Figur mit Bart** [A]: Der **Bart ist der Kiefer**: Er wird bei
  offenen Vokalen länger, beim Schließen wieder kürzer (Fläche bleibt
  gleich, also etwas schmaler, wenn er länger wird). Der **Schnurrbart ist
  die Lippe**: Er hebt sich wenig, zeigt den Laut aber über seine Form
  (breiter, schmaler, nach unten gepresst). Der Oberkiefer bewegt sich
  anatomisch nicht, darum bewegt sich der Schnurrbart nur wenige Pixel.
- **Profi-Beispiel „Der Lorax“** (fxguide 2012) [Q]: Man sieht den Mund fast
  nie; „die Form des Schnurrbarts musste viel zeigen“. Den Mund tiefer zu
  schieben, um ihn sichtbar zu machen, hat der Animationsregisseur meist
  verboten, weil „die Figur verloren geht“. Weil Mundwinkel und Wangen
  verdeckt sind, trugen **Augen und Lider** das Lächeln: Augen etwas
  zusammenkneifen, Unterlid mit Ecke, Blick weicher.

## 3. Mundformen: was sitzen muss, was wegfallen darf

Formen wie bei Rhubarb Lip Sync (Preston-Blair-Namen in Klammern) [Q]:

| Form | Aussehen | Laute | Character-Animator-Visem |
|---|---|---|---|
| A (MBP) | geschlossen, leichter Druck | M, B, P | M |
| B (etc) | leicht offen, Zähne zusammen | die meisten Konsonanten (K, S, T), „ii“ | S |
| C (E) | offen | e, ä | D |
| D (AI) | weit offen | a | Aa |
| E (O) | leicht rund, nicht weiter offen als C | o, „er“ | Oh |
| F (U) | gespitzt | u, w | W-Oo |
| G (FV) | Oberzähne auf Unterlippe | F, V | F |
| H (L) | Zunge oben, zwischen C und D offen | L | L |
| X (rest) | Ruhe, Lippen zu, entspannt | Pausen | Neutral |

**Zeichnungen:** Die Mundformen der Figur kommen von der Nutzerin (ihre
Character-Animator-Puppe oder PSD), nicht von Claude. Müssen neue entstehen,
unterscheiden sie sich im **Umriss**: „a“ (D) mind. 1,3-mal so hoch wie B/C,
„o/u/w“ (F) höchstens 0,75-mal so breit wie B/C/D, m/b/p (A) zu. Eine Form
in drei Größen ist kein Lip Sync. Vor dem Einbau ein Formenblatt aller
Formen nebeneinander in Liefergröße zeigen.

A–F sind das Minimum, G, H, X sind Zusatz. Die Zuordnung zu den
Character-Animator-Visemen ist eine Ableitung [A]; damit lassen sich die
Mundzeichnungen einer vorhandenen Ch-Puppe für HTML weiterverwenden.

**Pflicht** (JALI) [Q]: M/B/P geschlossen; F/V Unterlippe an den Zähnen;
bei S, Z, Sch ist der Kiefer fast zu; betonte Vokale groß, unbetonte Wörter
klein.

**Darf wegfallen** [Q]: Laute nur mit der Zunge (L, N, T, D, G, K) ändern die
Lippen nicht, die Lippen nehmen die Form der Nachbarn an. Doppelte Formen
verschmelzen („pop man“ = ein langes M). Runde Formen (U, O, W) beginnen
früh und enden spät und färben die Nachbarn mit. Nicht jede Silbe
animieren; Menschen „verschmieren“ Sätze [S]. Wer jede Silbe trifft, macht
genau das Mechanische, das vermieden werden soll.

## 4. Timing: Vorlauf, Haltezeit, Pausen

- **Bild vor Ton:** Zielform 1–2 Frames vor dem Laut; genau auf dem Ton
  wirkt bei voller Geschwindigkeit zu spät [Q]. Die Bewegung dorthin beginnt
  ca. 120 ms (3 Frames bei 25 fps) vorher, bei U/O/W ca. 150 ms, nach einer
  Pause 140–240 ms (JALI) [Q]. Stark betonte Laute bis 6–8 Frames vorher
  (Escape Studios, Nordberg) [Q].
- **Mindestens 2 Frames je Form**, sonst flackert es (Rhubarb:
  Mindestdauer 70 ms) [Q]. M/B/P 2 Frames halten, dann aufploppen („but“
  ohne B-Schluss liest sich als „ut“) [Q]. U- und O-Formen und den letzten
  Vokal einer Phrase einige Frames länger halten [S].
- **Aufploppen, langsam schließen:** Der Mund springt ohne Zwischenbild auf
  und schließt über eine Zwischenform (D → C → A, C/D → E → F)
  (Rhubarb) [Q]. Der Kiefer bekommt höchstens 1 Frame Weichheit beim Öffnen,
  etwas mehr beim Schließen [S].
- **Pausen** (Rhubarb) [Q]:

| Pause | Mund | 25 fps | 30 fps |
|---|---|---|---|
| unter 120 ms | vorige Form halten | < 3 Frames | < 4 Frames |
| 120–350 ms | entspannen (D→C, C→B, E→C, F→B, G→X) | 3–9 Frames | 4–10 Frames |
| über 350 ms | schließen, Ruhe-Mund X | > 9 Frames | > 10 Frames |

- **Vor dem ersten Wort** Bart und Mund ganz leicht öffnen (Einatmen), am
  Phrasenende weich schließen statt zuklappen [S/A].
- `scripts/mundformen.py` setzt Vorlauf, Mindestdauer, Pausenregeln,
  Zwischenformen und Stärke (Lautstärke oder Wortart) um.

## 5. Bart und Schnurrbart je Mundform [A]

Startwerte, Werte 0 bis 1 (Kiefer) bzw. −1 bis 1 (Schnurrbart). Sie stehen
so in `mundformen.py`, im After-Effects-Rig (`expressions.md` §4d) und in der
HTML-Vorlage; dort gelten sie mal den Reglern „Kiefer Dehnen %“,
„Schnurrbart px“, „Schnurrbart breit %“.

| Form | Bart (Kiefer) | Schnurrbart hoch | Schnurrbart breit | Sichtbare Öffnung |
|---|---|---|---|---|
| X | 0 | 0 | 0 | zu, entspannt |
| A | 0 | −0,35 (presst) | +0,05 | keine |
| B | 0,15 | +0,1 | +0,3 | schmaler Schlitz |
| C | 0,55 | +0,35 | +0,25 | mittel, breit |
| D | 1 | +0,6 | +0,1 | weit offen |
| E | 0,45 | +0,25 | −0,15 | rund, mittel |
| F | 0,3 | +0,05 | −0,45 | kleiner Kreis |
| G | 0,1 | −0,15 | +0,1 | Schlitz |
| H | 0,65 | +0,35 | +0,1 | offen, Zunge oben |

- Kiefer und Schnurrbart hoch werden mit der Stärke der Silbe skaliert;
  Verschlüsse (A, G) immer voll, sonst liest man sie nicht.
- Fläche bleibt: Was der Bart an Länge gewinnt, gibt er an Breite ab.
- Die Bartspitze hängt 1–2 Frames nach (Folgebewegung) [A].
- Wer mehr will: eigene Schnurrbart-Zeichnungen je Mundform (Forum-Praxis
  in Character Animator: mehrere Schnurrbart-Formen als Viseme taggen) [Q].

## 6. Augen: Sprünge, Blinzeln, Blick zur Grafik

**Augen-Sprünge (Darts)** [S/Q]: 2–3 Frames, ohne Zwischenstufen in die neue
Position, 1 Frame Abfedern; neuer Blickpunkt 3–4 Frames. In Haltephasen
zeigen sie, dass die Figur wahrnimmt; zu viele wirken schwammig. Beide
Augen nicht im selben Frame. Iris leicht unter dem Oberlid wirkt
sympathisch; Weiß rundum heißt Schreck [S].

**Blinzeln** [Q]: schnell zu, kurz zu, langsamer auf: 2 · 1 · 3 Frames bei
25 fps (≈ 7 Frames bei 30 fps; diese Länge fanden Testpersonen bei einer
Cartoon-Figur am natürlichsten). Lang (Gedankenwechsel) 3 · 2 · 4. Ganz
schließen; Halb-Blinzeln gibt es auch. Nicht im Takt, sondern an
Gedankenwechseln, nach langem Starren und **bei großen Blickwechseln**
(Menschen blinzeln bei 97 % der Blicksprünge über 33°) [S]. Im Gespräch
blinzeln Menschen ca. 26-mal pro Minute; eine Figur braucht weniger, aber
nie eine lange Starre (Faustregel: kein Halten über ca. 2 s ohne Blinzeln
oder Augen-Sprung [A]).

**Augen führen:** Erst die Augen, dann der Körper (2–4 Frames später) [Q/A].

**Blick zur Grafik** [S/A] – das stärkste Mittel in Erklärvideos:

1. Sprecher sehen ein Ding **ca. 900 ms bevor** sie es benennen an
   (Griffin & Bock 2000). Zuschauer folgen diesem Blick und finden die
   gemeinte Grafik früher (Hanna & Brennan 2007).
2. Darum: Grafik erscheint → Augen springen 0,5–1 s **vor** dem Wort, das
   sie meint, zur Grafik (blinzeln, wenn der Sprung groß ist) → Körper folgt
   leicht (`zeigen l/r`) → Blick bleibt beim Nennen → zurück zum Zuschauer
   zum Satzende oder zur Kernaussage.
3. Sprecher schauen am Anfang komplexer Sätze eher weg (denken) und am
   Phrasenende zum Gegenüber (Kendon) [Q]. Grundhaltung im Erklärvideo:
   Blick in die Kamera; kurze Denk-Blicke zur Seite oder nach oben.

**Groß genug** [A, gemessen]: Ein Blick zur Grafik, den man auf dem Handy
nicht sieht, gibt es nicht. Bei Augen mit Weiß reicht eine Iris-Verschiebung
ab ca. 0,35 Augendurchmesser. Bei **Knopfaugen** (schwarze Punkte ohne Weiß)
zeigt nur der Ort des ganzen Augenpaars die Richtung: beide Pupillen um
mindestens einen Augendurchmesser verschieben und den Körper mitnehmen
(neigen oder rücken, ≥ 2 % der Gesichtshöhe). An einem echten Film waren
0,35 Augendurchmesser bei Knopfaugen auf dem Handy nicht als Blick zu
erkennen. Werte für die eigene Figur vor dem Bau in Pixel umrechnen
(`abnahme-messen.md` §3).

**Tafeln und Aufzählungen** [A]: Jede Tafel bekommt ihren eigenen
Blickwechsel (0,5–1 s vor dem Wort) und eine kleine Hinwendung; zwischen
zwei Tafeln kurz zurück zum Zuschauer. Ein einziger gehaltener Seitenblick
über mehrere Tafeln wirkt wie ein Standbild.

## 7. Brauen: Ausdruck pro Gedanke

- **Augen zeigen den Gedanken, dann beginnen die Brauen** den
  Ausdruckswechsel; vor dem Sprechen gehen die Brauen hoch, bevor der Mund
  aufgeht (Kelly; Weg) [S/Q].
- **Pro Gedanke, nicht pro Wort.** Der Wechsel kommt vor oder nach einer
  großen Körperbewegung (gleichzeitig wird er übersehen), an einer ruhigen
  Stelle, nicht in den ersten oder letzten 8 Frames einer Einstellung
  (Kelly, Lango) [Q].
- **Brauen im Sprechfluss** (Flecha-García 2006) [Q]: Brauen gehen am Anfang
  neuer Themen und bei Handlungsanweisungen hoch; **die meisten Betonungen
  haben kein Brauenheben.** Pro Satz höchstens eines, kurz vor dem
  Schlüsselwort.
- **Freundlich statt besorgt** (FACS) [S]: Besorgt = innere Brauenenden
  hoch und zusammen (Dach-Form). Freundlich = Brauen entspannt, eher etwas
  offen; das Lächeln sitzt bei einer Figur ohne Mundwinkel in den **Augen**
  (Unterlid hoch, Augen etwas schmaler). Eine Figur, die freundlich
  einlädt, braucht als Grundausdruck „freundlich“, nicht „besorgt“; Sorge
  nur bei Warnungen.
- **Brauen-Gruß:** kurzes Hochziehen und zurück, ca. 1/5 s, Anstieg ca.
  100 ms (4–5 Frames) [S] – zur Begrüßung oder bei „schauen Sie mal“.
- **Asymmetrie:** unwillkürliche Gefühle (Überraschung, Schreck) eher
  symmetrisch, gewollte (Skepsis, Neugier) asymmetrisch. Nie spiegelgleich
  (kein Twinning). Beide Brauen als Einheit denken, äußeres Ende zuerst,
  inneres folgt im Bogen [Q].

## 8. Versatz im Gesicht

Nichts im Gesicht ändert sich im selben Frame (Lango; Kelly) [Q/S]:

| Reihenfolge | Teil | Versatz |
|---|---|---|
| 1 | Augen: Gedanke, Sprung, Lidform, ggf. Blinzeln | 0 |
| 2 | Brauen beginnen den Ausdruckswechsel | +1–3 Frames |
| 3 | Kiefer (Bart) öffnet | 1–2 Frames vor dem Laut |
| 4 | Lippenbreite (Schnurrbart) | 1–2 Frames nach dem Kiefer, außer bei U/O (früh) |
| 5 | Brauen seitlich | 2 Frames später |
| 6 | Bartspitze | 1–2 Frames Nachlauf [A] |
| – | Körper bei Blickwechsel | Augen zuerst, Körper 2–4 Frames später |

Welche Reihenfolge genau, ist weniger wichtig, als **dass** versetzt wird.

## 9. Umsetzung je Werkzeug

- **Character Animator:** Lip Sync berechnen und nachbessern
  (`character-animator.md` §5). Bart als Kiefer: Kinnbart über
  „Jaw“/Nutcracker Jaw, Schnurrbart über dem Mund als eigene Ebene oder je
  Visem eigene Schnurrbart-Zeichnungen. Blick: Eye Gaze mit Tasten-Triggern
  für „zur Tafel schauen“. Brauen-Ausdrücke als Trigger je Gedanke.
- **After Effects:** `scripts/edy_rig.jsx` verbindet Bart und Schnurrbart mit
  den Ch-Visemen (`expressions.md` §4d), die Brauen mit dem Kanal Brauen.
  Blick, Blinzeln und Ausdruckswechsel nach der Regie-Tabelle als Keys oder
  mit `expressions.md` §8 (Blinzeln auf Markern).
- **HTML/HyperFrames:** `assets/hyperframes_figur.html` macht alles aus
  Listen: Mundformen (aus Rhubarb oder `mundformen.py`), Gesten, Blick,
  Blinzeln, Brauen-Ausdruck pro Gedanke (`html-hyperframes.md`).

In jedem Werkzeug gilt: Blick und Brauen stehen in der **Regie-Tabelle**
(`regie-und-gespuer.md` §3), Spalten „Blick“ und „Ausdruck“, und werden mit
der Nutzerin abgestimmt, bevor gebaut wird.

## 10. Prüfen: messen statt abhaken

Ob die Regeln oben im fertigen Video ankommen, wird gemessen
(`abnahme-messen.md`, Skript `scripts/abnahme_messen.py`): Mund je Laut,
Kiefer und Schnurrbart im Verhältnis zur Mundöffnung, Blickweite in
Augendurchmessern, Hinwendung, Brauen in Brauendicken, Augen und
Stillstand. Die Grenzwerte sind relativ zur Figur (§2 dort).

Was die Messung nicht sieht, mit dem Auge prüfen (Ton aus, bei 200–400 %
und in Handygröße):

1. **Ton aus:** Liest es sich noch als Sprechen und als Gedanke?
2. **Nicht jede Silbe:** keine Form kürzer als 2 Frames, kein Flackern;
   betonte Vokale größer, unbetonte kleiner.
3. **F/V sichtbar, S/Sch mit engem Kiefer.**
4. **Blinzeln** schnell zu, langsamer auf, ganz geschlossen, an Gedanken-
   und Blickwechseln, nicht im Takt.
5. **Ausdruck pro Gedanke** und passend zum Satz; keine Dauer-Emotion.
6. **Asymmetrie und Versatz:** Brauen, Augen, Kiefer, Schnurrbart nie im
   selben Frame; kein Twinning.
7. **Gleichförmigkeit:** Sind alle Haltezeiten und Übergänge etwa gleich
   lang? Dann variieren.
8. **Mund im Bart sauber:** keine Kante, kein Flicken, kein zweiter Bart
   um den Mund (`photoshop.md` §5), auch in gestauchten Posen.
