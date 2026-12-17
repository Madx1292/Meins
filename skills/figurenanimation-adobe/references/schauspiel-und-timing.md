# Schauspiel und Timing für eine sprechende Figur ohne Hände

Eine Figur ohne Arme hat keine Gesten. Alles, was ein Mensch mit den Händen
sagt, muss hier der Körper sagen: Neigen, Stauchen, Strecken, Drehen, Hüpfen.
Das Gesicht (Brauen, Augen, Bart, Mund) liefert die Feinheiten. Die Quelle
der Belege steht am Ende jedes Abschnitts; [Empf.] heißt: eigene Empfehlung
aus der Recherche, nicht wörtlich belegt.

Diese Datei sagt, **wie** eine Bewegung gebaut ist. **Wann** sich Edy
bewegt, welche Geste zu welchem Gedanken passt und warum etwas mechanisch
wirkt, steht in `regie-und-gespuer.md`. Erst dort entscheiden, dann hier
ausführen.

## Inhalt
1. Betonungen finden (operative Wörter)
2. Reihenfolge im Körper: wer führt, wer folgt
3. Vorbereitung, Atem, Akzent, Nachschwingen
4. Halten ohne tot zu wirken
5. Blinzeln und Augen
6. Lip Sync: Timing-Regeln
7. Timing-Tabelle: Wie viele Zwischenbilder bedeuten was
8. Lehren aus Objektfiguren (Luxo Jr.)
9. Dosis für einen Erklärvideo-Erzähler

---

## 1. Betonungen finden (operative Wörter)

- Jeder Satz hat ein, höchstens zwei **operative Wörter**. Dort sitzt die
  größte Körperbewegung, die größte Haltungsänderung und der größte
  Gesichtswechsel. Zu viele Akzente sind die häufigste Ursache für
  Überspielen. (Animation Mentor Newsletter 0106)
- **Kontrast:** Andere betonte Wörter bewusst vorbeiziehen lassen, nur mit
  einer kleinen Kopfbewegung. Nicht jede Lautstärkespitze ist eine Betonung.
  (Animation Mentor 1006)
- Der Extremwert der Bewegung landet auf dem **Vokal** des operativen Worts
  oder kurz davor: Bild kommt vor dem Ton, sonst wirkt die Bewegung wie eine
  Reaktion auf das eigene Wort. Den Körper (bei Edy: den ganzen Koffer) ein,
  zwei Frames früher in die Extremposition bringen, die anderen Teile ein
  paar Frames später. (Animation Mentor 0307; Zahlen in
  `regie-und-gespuer.md` §6: weich 1–2 f, normal 3 f, hart 4–5 f vorher)
- Gleichmäßigen Rhythmus brechen: Abstände, Stärken und Tempi unterschiedlich
  halten. (CG Channel, „10 subtle tricks“, 2024; der Gesten-Kern streut über
  „Variation %“, den Rest macht die Regie)
- **Nicht jede Betonung bekommt eine Bewegung.** Eine Bewegung auf jedem
  betonten Wort heißt bei Disney „Mickey Mousing“ und wirkt mechanisch
  (Williams, *The Animator's Survival Kit*). Haltung pro Gedanke, Akzent nur
  dort, wo der Sinn sitzt.

**Arbeitsweise:** Erst die Regie-Tabelle (`regie-und-gespuer.md` §3), dann
Audio in der Komposition, Wellenform mit `LL` einblenden, beim Abspielen mit
`*` (Ziffernblock) Marker setzen oder die Liste mit `regie_marker.jsx`
einlesen. Jeder Marker trägt die Geste als Kommentar (`kippen r`, `denken`,
`betonen` …), dazu `Gedanke` / `Blinzeln` für die Augen. Diese Marker
steuern den Gesten-Kern (`expressions.md` §2b). Alte Marker `A`/`a` gelten
als `betonen 1` / `betonen 0.4`.

## 2. Reihenfolge im Körper: wer führt, wer folgt

- **Die Brauen führen** fast jeden Ausdruckswechsel an, ein bis zwei Frames
  vor dem Rest. Brauen bewegen sich diagonal: nach oben auseinander, nach
  unten zusammen. Die seitliche Bewegung 2 Frames später als die senkrechte
  wirkt „fleischiger“. (Animation Mentor 1205; CG Channel)
- **Die Augen führen den Kopf.** (Lasseter 1987)
- **Mundwinkel hängen 1–2 Frames nach**, außer bei U und O. (CG Channel)
- **Kein Twinning:** Linke und rechte Seite nie spiegelgleich und nie
  gleichzeitig. Teile um 1–2 Frames versetzen, Brauen unterschiedlich weit.
  (Animation Mentor 0307; Lasseter)
- **Ausdruckswechsel vor oder nach einer großen Bewegung**, nie mittendrin:
  dort geht er unter. (Lasseter)
- **Nachschwingen nach Gewicht:** Schwere, lose Teile hängen länger nach und
  brauchen länger zum Ausschwingen. Leichte Teile folgen schneller.
  (Lasseter)

**Für Edy [Empf.]:** Brauen → (1–2 f) → Koffer-Körper → (2–3 f) → Bart.
Augen bewegen sich vor dem Körper. Ein Griff oder Riemen (falls vorhanden)
hängt noch länger nach als der Bart.

## 3. Vorbereitung, Atem, Akzent, Nachschwingen

- **Vorbereitung (Anticipation):** Ohne sie wirken Aktionen abrupt und
  steif. Je schneller die Aktion, desto größer die Vorbereitung. (Lasseter)
- **Atem:** Früh einplanen. Hörbares Einatmen vor einem Satz ist der
  natürliche Moment für eine kleine Streckung. (CG Channel)
- **Für Edy [Empf.]:** Vor dem Satz eine leichte Streckung nach oben auf dem
  Einatmen (das ist Atem und Vorbereitung zugleich), auf dem operativen Wort
  ein kurzes Stauchen mit Neigung zum Zuschauer, danach Nachschwingen und
  Ruhe.
- **Ablauf eines Akzents:** Vorbereitung (Gegenbewegung, 3–6 f) → schneller
  Weg (2–4 f) → Extrem kurz vor oder auf dem Vokal → Überschwingen (1–2 f
  danach) → langes Einschwingen **in die aktuelle Haltung**, nicht zurück
  zur Mitte.

## 4. Halten ohne tot zu wirken

- Zu viel Bewegung wirkt schwammig, völliger Stillstand wirkt tot.
  In die Haltung hineinbremsen: entweder mit einer Überschwing-Pose ein paar
  Frames nach der Schlüsselpose, die dann zurückfedert, oder mit einem langen,
  langsamen Ease-in. (Animation Mentor 0609)
- „Solange die Augen leben, kann der Körper fast völlig stillstehen.“
  (Animation Mentor 0609)
- Die Restbewegung folgt der Richtung des letzten Schwungs und beginnt nicht
  zu früh. (AnimSchool Blog)
- **Abgrenzung zum Hausstil:** Atmen, Schweben oder Pulsieren als
  Dauerschleife im Leerlauf ist verboten. Bei einer Figur ist das kein
  Widerspruch: Ihr Halt lebt aus Augen, Blinzeln auf Gedankenwechsel und dem
  Ausschwingen des letzten Akzents, nicht aus einer Schleife. Wo eine
  Drift nötig ist, ist sie winzig (±1°), langsam und unregelmäßig, nie ein
  sichtbarer Puls.

## 5. Blinzeln und Augen

- Nicht nach Uhr blinzeln („alle zwei Sekunden“ ist der schlechteste Rat).
  Blinzeln gehört auf **Gedankenwechsel**, auf **schnelle Kopf- bzw.
  Körperdrehungen** und auf **große Blickwechsel**. Schnelles
  Mehrfachblinzeln wirkt schüchtern/nervös, gar keins wirkt intensiv.
  (Animation Mentor 1105)
- **Frames** (Bloop Animation; bei 25 fps):
  - normal: 2 zu, 1 halten, 3 auf (≈ 240 ms)
  - schnell: 2 zu, 3 auf
  - lang (Gedankenwechsel, lange Drehung): 3 zu, 2 halten, 4 auf
- Bei langsamen Blinzlern „kleben“ die Lider ein paar Frames. (CG Channel)
- Während einer schnellen Drehung zur Mitte oder zum Ende hin blinzeln.
  (Animation Mentor, nur als Suchausschnitt gesehen, ungeprüft)
- **Augensprung (Dart):** etwa 3 Frames (Start, ein Zwischenbild, Ziel),
  Blickwechsel 3–4 f. Zuhörer wandern im Dreieck (Auge, Auge, Mund). (Bloop;
  CG Channel)

## 6. Lip Sync: Timing-Regeln

- Mund **1–2 Frames vor dem Ton** öffnen. Ein Mund genau auf dem Tonframe
  wirkt zu spät. (Pluralsight, „believable lip sync“)
- **M, B, P** mindestens 2 Frames geschlossen halten, dann aufploppen.
  (Pluralsight; Animation Mentor, ungeprüft)
- Nicht jede Silbe animieren. Bei lauten Stellen übertreiben. (Pluralsight)
- Realistischer Stil: Mundformen mindestens 2 Frames halten. (RMCAD)
- Erst Körper und Kopf blocken, dann das Gesicht. (Animation Mentor,
  ungeprüft)
- **Für Edy:** Wirkt der Mund aus Character Animator zu spät, die Mund-Ebene
  in After Effects 1–2 Frames nach vorn schieben und mit dem Auge prüfen.
  Zappelt der Mund, in Character Animator die Visem-Spur ausdünnen (siehe
  `character-animator.md`).

## 7. Timing-Tabelle: Wie viele Zwischenbilder bedeuten was

Kopfneigung zwischen zwei Posen (Thomas & Johnston, zitiert bei Lasseter):

| Zwischenbilder | Wirkung |
|---|---|
| 0 | von gewaltiger Kraft getroffen |
| 2 | nervöses Zucken |
| 4 | knappe Anweisung |
| 5 | freundliches „Hier drüben“ |
| 7 | versucht, besser zu sehen |
| 9 | wägt ab, denkt nach |
| 10 | dehnt einen verspannten Muskel |

Zwei Rotationskurven 3 Frames gegeneinander versetzt ergeben ein Oval, 6
Frames (bei einem 24-Frame-Zyklus) einen Kreis: gut für Achter-Bewegungen
aus Neigung und Wippen. (CG Channel)

## 8. Lehren aus Objektfiguren (Luxo Jr., Lasseter 1987)

- Ein Objekt muss sich nicht verformen, um zu stauchen: Die Lampe staucht,
  indem sie sich zusammenfaltet, und streckt sich, indem sie sich ganz
  ausfährt.
- Der Arm trägt Vorbereitung, Stauchen/Strecken und Nachschwingen jedes
  Sprungs. Beim Landen rotiert er zwei Frames nach dem Aufsetzen des Fußes.
- Der Fuß ist schwer und bleibt am Boden.
- **Gefühl liegt im Timing:** aufgeregt = schnelle Sprünge, Kopf oben, kurz am
  Boden. Traurig = langsam, lange am Boden, Kopf unten.
- **Persönlichkeit liegt darin, wie viel Körper benutzt wird:** Der Vater
  stößt den Ball nur mit dem Schirm, der Sohn wirft sich mit dem ganzen
  Körper hinein.
- Sekundäre Aktion (das Kabel) bleibt untergeordnet.
- In der Silhouette inszenieren (Dreiviertel- oder Seitenansicht lesbar).
- Volumenerhalt lernt man am halbvollen Mehlsack: Er zeigt Gefühl ohne
  Gesicht und ohne Glieder.

**Übertragen auf Edy [Empf.]:**
- Der ganze Körper ist der Kopf. Auf operativen Wörtern zum Zuschauer neigen.
- Stauchen mit dem Ankerpunkt am Boden (Räder, Unterkante).
- Hat der Koffer einen Deckel oder eine obere Hälfte: Stauchen als
  „Zusammenfalten“ (Luxo-Prinzip), Unterteil schwer und ruhig.
- Bart leicht, 2–3 f Verzögerung, schnelles Ausschwingen.
- Brauen führen den Körper um 1–2 f, links und rechts ungleich.

## 9. Dosis für einen Erklärvideo-Erzähler [Empf.]

- Pro Gedanke eine Haltung, die bleibt; höchstens ein großer Körperakzent
  pro Satz, auf dem operativen Wort: Neigung/Kippen ±4–8°, Stauchen
  höchstens 4 %. Manche Sätze bekommen bewusst keinen.
- Andere betonte Silben nur mit Brauen oder einem kleinen Nicken (≤ 2°).
- Koffer ist halbstarr: ±2–4 % Verformung beim Sprechen, ±6–10 % bei Hüpfern
  und Landungen, Strecken nur in Bewegungsrichtung. (Werte abgeleitet aus
  School of Motion: Ball 130 % gestreckt, 80 % gestaucht; „ein
  Bowlingball verformt sich kaum, ein Stressball stark“)
- Blinzeln auf Gedankenwechsel, nicht nach Takt.

---

Quellen: Lasseter, „Principles of Traditional Animation Applied to 3D
Computer Animation“ (1987), evl.uic.edu/aej/527/papers/lasseter.pdf ·
Animation Mentor Newsletter-Archiv (newsletters.animationmentor.com, Ausgaben
0106, 0307, 0609, 1006, 1105, 1205) · cgchannel.com/2024/10/10-subtle-tricks-to-improve-your-character-animation ·
bloopanimation.com/blinking-animation · pluralsight.com (Lip-Sync-Tipps) ·
rmcad.edu (Lip Sync like a pro) · blog.animschool.edu/?p=858 ·
schoolofmotion.com (Squash & Stretch).
