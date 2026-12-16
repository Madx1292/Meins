# Expression-Bibliothek für elastische Figuren

Fertige After-Effects-Expressions für Stauchen/Strecken, Überschwingen,
Nachschwingen, Augen und Ton. Jede ist so geschrieben, dass sie **auf
gekeyte Animation aufsetzt** (`value + …`), statt sie zu ersetzen: Das
Schauspiel wird von Hand gekeyt, die Expressions liefern Physik und Feinheit.

Herkunft: [Q] = veröffentlichter Code, Quelle angegeben (nur Kommentare
übersetzt). [A] = abgeleitet aus dokumentierten Methoden; die Logik ist
geprüft, in After Effects aber noch nicht gelaufen. Vor dem ersten Einsatz an
einer Kopie testen.

## Inhalt
0. Grundregeln (Sprache, Engine, Steuer-Ebene, Marker)
1. Stauchen und Strecken mit Volumenerhalt
2. Akzente auf Markern (mit Vorbereitung)
3. Überschwingen und Nachfedern
4. Verzögerung und Nachschwingen (Bart, Brauen)
5. Feder-Folger
6. Wiggle, Rauschen, ruhige Drift
7. Ton als Antrieb
8. Blinzeln auf Markern
9. Leistung und Fehlersuche

---

## 0. Grundregeln

- **Sprachunabhängig schreiben:** Effekt-Eigenschaften über die Nummer
  ansprechen, nicht über den Namen: `effect("Stauchen %")(1)` statt
  `effect("Stauchen %")("Slider")`. In einem deutschen After Effects heißt
  die Eigenschaft „Schieberegler“, in einem englischen „Slider“; `(1)`
  funktioniert in beiden. `transform.rotation`, `value`, `time` usw. sind
  immer englisch.
- **Engine:** Datei > Projekteinstellungen > Expressions: **JavaScript**
  (Standard seit CC 2019). `const`/`let` und `if … else` als letzte Zeile
  funktionieren nur dort.
- **Steuer-Ebene:** Ein Nullobjekt „Steuerung“ mit Schieberegler-Steuerungen
  (Effekte > Expression-Steuerungen) bündelt alle Regler. Die Animatorin
  keyt die Regler, die Expressions lesen sie.
- **Marker als Regie:** Kompositionsmarker (ohne ausgewählte Ebene beim
  Abspielen `*` auf dem Ziffernblock drücken) mit Kommentar benennen:
  `A` Hauptakzent, `a` Nebenakzent, `Blinzeln`, `Blinzeln lang`, `Gedanke`.
  Die Expressions in Abschnitt 2 und 8 lesen `thisComp.marker`.
- **Ankerpunkt:** Für Stauchen und Neigen sitzt er an der **Unterkante**
  (Boden, Räder), sonst schwebt die Figur beim Stauchen. Besser als den
  Ebenen-Ankerpunkt zu verschieben: Effekt **Transformieren** (Transform)
  benutzen, dessen Ankerpunkt unten liegt (School of Motion, Jake Bartlett).

## 1. Stauchen und Strecken mit Volumenerhalt

**Prinzip:** Die Fläche bleibt gleich. Breite × Höhe = konstant. Bei
Höhe `h` % ist die Breite `10000 / h` %. Die oft gezeigte Variante
„Breite = 200 − Höhe“ hält nur die Summe konstant, nicht die Fläche
(150 × 50 ergibt 75 % Fläche); nicht verwenden.

**1a · Regler-gesteuert** [A] – auf Skalierung (oder Transformieren-Effekt):
```js
// Regler "Stauchen %" auf der Steuer-Ebene: + = gestaucht, − = gestreckt
var s = thisComp.layer("Steuerung").effect("Stauchen %")(1);
var h = 100 - s;              // Höhe in %
var w = 10000 / h;            // Breite in %: Fläche bleibt gleich
[value[0] * w / 100, value[1] * h / 100];
```
Edy-Werte: Sprechakzent 2–4, Landung nach Hüpfer 6–10, Streckung vor dem
Sprung −4 bis −8.

**1b · Ebberts: abklingendes Stauchen ab In-Point** [Q]
motionscript.com/expressions-lab-ae65/squash-and-stretch.html
```js
maxDev = 13; // maximale Abweichung in Pixeln
spd = 30;    // Schwinggeschwindigkeit
decay = 1.0; // wie schnell es abklingt
t = time - inPoint;
x = scale[0] + maxDev*Math.sin(spd*t)/Math.exp(decay*t);
y = scale[0]*scale[1]/x;   // Fläche bleibt gleich
[x,y]
```

**1c · Streckung aus der Geschwindigkeit** [A] – Figur streckt sich bei
schnellen senkrechten Bewegungen (ersetzt teilweise Bewegungsunschärfe):
```js
var vy = Math.abs(transform.position.velocity[1]);  // px/s
var k = linear(vy, 0, 1500, 0, 0.08);               // max. 8 % bei 1500 px/s
var s = 1 + k;
[value[0] / s, value[1] * s];
```

## 2. Akzente auf Markern (mit Vorbereitung)

**2a · Adobe-Beispiel: Skalierung schwingt an jedem Ebenenmarker** [Q]
ae-expressions.docsforadobe.dev/introduction/examples
```js
n = 0;
t = 0;
if (marker.numKeys > 0){
    n = marker.nearestKey(time).index;
    if (marker.key(n).time > time) n--;
}
if (n > 0) t = time - marker.key(n).time;
amp = 15;
freq = 5;
decay = 3.0;
angle = freq * 2 * Math.PI * t;
scaleFact = (100 + amp * Math.sin(angle) / Math.exp(decay * t)) / 100;
[value[0] * scaleFact, value[1] / scaleFact];
```
Achtung: Vor dem ersten Marker ist `t = 0`, ab dem Marker beginnt die
Schwingung. Die erste Bewegung geht in die Breite, ist also ein Stauchen.

**2b · Edy-Akzent mit Vorbereitung** [A] – liest Kompositionsmarker
`A`/`a`, streckt sich kurz **vor** dem Marker (Vorbereitung), staucht auf dem
Marker und federt aus. Marker auf den Vokal des betonten Worts setzen.
```js
// Regler auf "Steuerung": "Akzent A %", "Akzent a %", "Vorbereitung %",
// "Akzent Frequenz" (2–4), "Akzent Abklingen" (5–8), "Vorlauf Frames" (3–6)
var c = thisComp.layer("Steuerung");
var ampA  = c.effect("Akzent A %")(1).value;
var ampa  = c.effect("Akzent a %")(1).value;
var prep  = c.effect("Vorbereitung %")(1).value;
var freq  = c.effect("Akzent Frequenz")(1).value;
var decay = c.effect("Akzent Abklingen")(1).value;
var lead  = framesToTime(c.effect("Vorlauf Frames")(1).value);
var m = thisComp.marker;
var s = 0;

function staerke(k) {
  if (k.comment === "A") return ampA;
  if (k.comment === "a") return ampa;
  return 0;
}
// alle Akzente bis jetzt überlagern: Stauchen und Ausschwingen.
// Nicht nur den letzten nehmen, sonst springt die Figur, wenn zwei
// Akzente dicht hintereinander liegen (die alte Schwingung bricht ab).
for (var i = 1; i <= m.numKeys; i++) {
  var k = m.key(i);
  if (k.time > time) break;               // Marker sind zeitlich sortiert
  var t = time - k.time;
  if (staerke(k) !== 0 && decay * t < 12) {
    s += staerke(k) * Math.sin(freq * 2 * Math.PI * t) * Math.exp(-decay * t);
  }
}
// nächster Akzent in der Zukunft: Vorbereitung als kurze Streckung davor
for (var j = 1; j <= m.numKeys; j++) {
  var kn = m.key(j);
  if (kn.time > time && staerke(kn) !== 0) {
    var bis = kn.time - time;              // Zeit bis zum Akzent
    if (lead > 0 && bis < lead) {
      var p = 1 - bis / lead;              // 0 … 1
      s -= prep / 100 * staerke(kn) * Math.sin(Math.PI * p);
    }
    break;
  }
}
var f = 1 + s / 100;
[value[0] * f, value[1] / f];             // Breite mal f, Höhe durch f: Fläche bleibt
```
Geprüft in einer Simulation (25 fps, Startwerte): Streckung beginnt
3 Frames vor dem Marker (bis 102 % Höhe), stärkste Stauchung 2 Frames nach
dem Marker (≈ 102,5 % Breite / 97,5 % Höhe), nach ca. 0,5 s ruhig, Fläche
konstant. `.value` ausdrücklich lesen: Ein Regler-Objekt ist nie `=== 0`.
Startwerte für Edy: Akzent A 4, Akzent a 1,5, Vorbereitung 50 (= halb so
stark wie der Akzent), Frequenz 3, Abklingen 6, Vorlauf 4 Frames.

Dasselbe Muster funktioniert auf **Drehung** (Neigung auf dem Akzent):
Akzente mitzählen und jeden zweiten mit −1 multiplizieren, damit Edy nicht
immer zur selben Seite kippt; letzte Zeile `value + s * 1.5 * richtung;`
(1,5 ° je Prozentpunkt, Regler „Neigung Richtung“ ±1). Fertig ausgeschrieben
in `scripts/edy_rig.jsx`, das beide Expressions setzt.

## 3. Überschwingen und Nachfedern

**Physik (Ebberts):** Überschwingen ist eine harmonische Schwingung mit
abklingender Amplitude. Ein Aufprall ist eine Folge von Parabeln, deren
Frequenz steigt. Aufprall nicht mit `Math.abs(sin)` vortäuschen.
motionscript.com/articles/bounce-and-overshoot.html

**3a · Keyframe-Überschwingen (Ebberts)** [Q] – für jede gekeyte
Eigenschaft. Die Stärke kommt aus der Geschwindigkeit, mit der der letzte
Keyframe erreicht wird.
```js
freq = 3;
decay = 5;
n = 0;
if (numKeys > 0){
  n = nearestKey(time).index;
  if (key(n).time > time) n--;
}
if (n > 0){
  t = time - key(n).time;
  amp = velocityAtTime(key(n).time - .001);
  w = freq*Math.PI*2;
  value + amp*(Math.sin(t*w)/Math.exp(decay*t)/w);
}else
  value
```
**Wichtigste Falle:** Mit Easy Ease am Ziel-Keyframe ist die
Ankunftsgeschwindigkeit ≈ 0 und die Expression tut fast nichts. Den
eingehenden Einfluss am Ziel-Keyframe klein halten oder linear ankommen
lassen (mtmograph.com: „works best with a Linear keyframe“).

**3b · Inertial Bounce (Animoplex-Fassung)** [Q]
gist.github.com/animoplex/aafd6a157282351c8dfeea385d969ef2
```js
amp = 5.0; freq = 2.0; decay = 4.0;
n = 0;
if (numKeys > 0) {
  n = nearestKey(time).index;
  if (key(n).time > time) { n--; }
}
if (n == 0) { t = 0; } else { t = time - key(n).time; }
if (n > 0 && t < 1) {
  v = velocityAtTime(key(n).time - thisComp.frameDuration/10);
  value + v*(amp/100)*Math.sin(freq*t*2*Math.PI)/Math.exp(decay*t);
} else {
  value;
}
```
Fallen: Nach genau 1 s wird hart abgeschnitten. Bei kleinem `decay`
springt der Wert dann sichtbar. Abhilfe [A]: `t < 1` durch `t < 3` ersetzen
oder `decay` ≥ 4 lassen. Bei sehr langen Zeiten soll
`/Math.exp(decay*t)` Probleme machen (Forum, ungeprüft); robust ist
`*Math.exp(-decay*t)`.

**3c · Aufprall nach Keyframe (Ebberts, „bounce back“)** [Q] mit
`e = .7; g = 5000; nMax = 9;`: für Hüpfer und Landungen, nicht fürs
Sprechen. Code: motionscript.com/articles/bounce-and-overshoot.html oder
schoolofmotion.com/blog/after-effects-bounce-expression. `e` = Elastizität
(niedriger = steifer), `g` = Schwerkraft (höher = schwerer).

## 4. Verzögerung und Nachschwingen (Bart, Brauen)

**Prinzip:** Ein Teil zeigt den Wert eines anderen mit Verzögerung:
`andere.valueAtTime(time - d)`. Immer auf die führende Ebene verweisen, nicht
auf die jeweils darüberliegende: Ketten von Verweisen bremsen das Rendern.
Um **alle** Eigenschaften einer Unterkomposition zu verzögern: Zeitverzerrung
mit `time - d`. (motionscript.com/mastering-expressions/follow-the-leader.html)

**4a · Bart hängt dem Körper nach** [A] – Bart-Ankerpunkt oben am
Ansatz. Liegt der Bart **in derselben Komposition** wie der Körper und ist
ihm übergeordnet:
```js
// Drehung des Barts
var src = thisComp.layer("Körper").transform.rotation;
var d = framesToTime(3);                 // 2–4 Frames; leichter Bart = weniger
value + (src.valueAtTime(time - d) - src.value);
```
Damit dreht der Bart in der Welt so, wie der Körper vor `d` Frames stand:
Er schleppt nach und schwingt aus, wenn der Körper stoppt.

**4b · Bart in der Körper-Unterkomposition** [A] – der häufigere Fall bei
Edy, weil das Gesicht mit dem Körper verformt werden soll. Die Bewegung des
Körpers passiert dann **außen** (Hauptkomposition), der Bart sitzt **innen**:
```js
// Drehung des Barts innerhalb der Unterkomposition "Edy Körper"
var aussen = comp("Edy Szene").layer("Edy Körper");   // Namen anpassen
var d = framesToTime(3);
var r = aussen.transform.rotation;
var px = aussen.transform.position;
var dreh = r.valueAtTime(time - d) - r.value;          // Drehung nachschleppen
var zug = (px.valueAtTime(time - d)[0] - px.value[0]) * 0.05; // seitlicher Zug: 0,05 °/px
value + dreh - zug;
```
Vorzeichen von `zug` beim ersten Test prüfen: Bewegt sich der Körper nach
rechts, muss die Bartspitze nach links hängen.

**4c · Brauen führen** [A] – Statt die Brauen vorzuziehen, den Körper
verzögern: Die Animatorin keyt einen **Taktgeber**-Null (Neigung, Höhe,
Stauchen). Die Brauen lesen ihn direkt, der Körper mit 1–2 Frames,
der Bart mit 4–5 Frames Verzögerung. So führt automatisch, wer führen soll.
```js
// auf der Körper-Drehung
var tg = thisComp.layer("Taktgeber").transform.rotation;
value + tg.valueAtTime(time - framesToTime(2));
```
Ungleiche Brauen: der linken 1 Frame, der rechten 2 Frames Verzögerung
geben und die Ausschläge unterschiedlich groß wählen (kein Twinning).

## 5. Feder-Folger (Ebberts) [Q]

motionscript.com/design-guide/elastic.html. Rechnet jedes Bild von vorn,
wird in langen Kompositionen langsam. Teilt durch null, wenn beide Ebenen
exakt übereinander liegen.
```js
restLength = 20;
damp = .95;
leader = thisComp.layer("leader");
fDur = thisComp.frameDuration;
currFrame = Math.round(time / fDur);
p2 = position.valueAtTime(0);
v2 = 0;
for (f = 0; f <= currFrame; f++){
  t  = f*fDur;
  p1 = leader.transform.position.valueAtTime(t);
  delta = p2 - p1;
  nDelta = normalize(delta);
  a = 2 * nDelta * (length(delta) - restLength) * fDur;
  v2 = (v2 - a) * damp;
  p2 += v2;
}
p2
```
Für Edy meist unnötig: 4a/4b mit Überschwingen (3a) auf dem Bart ist
schneller und leichter zu steuern.

## 6. Wiggle, Rauschen, ruhige Drift

- `wiggle(freq, amp, octaves=1, amp_mult=0.5, t=time)`: `octaves=1` ist am
  glattesten. Nur eine Achse: `w = wiggle(2,50); [w[0], value[1]]`. Gleich
  auf beiden Achsen: `v = wiggle(5,10); [v[0], v[0]]`.
  (ae-expressions.docsforadobe.dev, motionscript.com)
- **Amplitude animieren ist sicher, Frequenz animieren springt.** Lösung:
  Frequenz aufsummieren und als Zeit übergeben (motionscript.com/articles/speed-control.html).
- `noise(t)`: Perlin-Rauschen −1…1, benachbarte Eingaben ergeben
  benachbarte Werte, also natürlich wirkend: `value + 1.2*noise(time*0.4)`.
- `posterizeTime(12.5)` als erste Zeile: Expression rechnet nur 12,5-mal pro
  Sekunde, das wirkt wie „auf Zweien“ bei 25 fps.
- **Ruhige Drift aus zufälligen, weich verbundenen Abschnitten (Ebberts)** [Q]
  motionscript.com/mastering-expressions/random-2.html, angepasst auf
  „aufsetzen“ und kleine Werte:
```js
segMin = 1.5; segMax = 3;   // Dauer eines Abschnitts in s
minVal = -1;  maxVal = 1;   // Grad
end = 0; j = 0;
while (time >= end){
  j += 1;
  seedRandom(j, true);
  start = end;
  end += random(segMin, segMax);
}
endVal = random(minVal, maxVal);
seedRandom(j-1, true);
dummy = random();           // Wegwerfwert, damit der Zufall stimmt
startVal = random(minVal, maxVal);
value + ease(time, start, end, startVal, endVal)
```
**Hausstil:** Keine sichtbare Dauerschleife (Atmen/Pulsieren im
Leerlauf). Die Drift bleibt bei ±1°, ist unregelmäßig und wird beim
Sprechen vom Schauspiel überdeckt. Wirkt sie als Schweben, weglassen.

## 7. Ton als Antrieb

- **Animation > Keyframe-Assistent > Audio in Keyframes konvertieren**
  (Convert Audio to Keyframes) analysiert **nur den Arbeitsbereich** und
  **alle** Tonquellen der Komposition. Es entsteht ein Null „Audio
  Amplitude“ mit drei Reglern: Linker Kanal, Rechter Kanal, Beide Kanäle
  (jedes Bild ein Keyframe). → In einer Unterkomposition **nur mit der
  Sprecherstimme** umwandeln, sonst stört Musik. Wertebereich vorher im
  Diagrammeditor ablesen (Ebberts).
- **1:1-Zuordnung wirkt mechanisch:** Lautstärkespitzen sind nicht die
  Betonungen. Ton nur als **kleine Schicht (2–3 %)** auf dem gekeyten
  Schauspiel oder als Auslöser verwenden; die echten Akzente per Marker (2b)
  oder von Hand.

**7a · Grundzuordnung (Ebberts)** [Q] motionscript.com/design-guide/basic-audio.html
```js
minAudio = 0; maxAudio = 15; maxStretch = 2.0;
audioLev = thisComp.layer("Audio Amplitude").effect("Both Channels")("Slider");
stretch = linear(audioLev, minAudio, maxAudio, 1.0, maxStretch);
value * stretch
```
In einem deutschen After Effects heißen Effekt und Regler anders. Robust:
`thisComp.layer("Audio Amplitude").effect(3)(1)` (3. Effekt = beide Kanäle).

**7b · Leise Mit-Atem-Schicht** [A] – Edy wird beim Sprechen minimal
breiter, geglättet:
```js
var a = thisComp.layer("Audio Amplitude").effect(3)(1);
var lev = a.smooth(.15, 5);                 // Box-Filter, ungerade Anzahl Proben
var k = linear(lev, 4, 14, 0, 2.5);         // 4/14 aus dem Diagramm ablesen; max. 2,5 %
var s = 1 + k/100;
[value[0]*s, value[1]/s];
```

**7c · Schwelle mit weichem Abklingen (Ebberts, „VU-Meter“)** [Q] –
sofortiger Anstieg, 300 ms Rückgang:
```js
decay = .3;
a = thisComp.layer("Audio Amplitude").effect(3)(1);
maxVal = a.value;
t = thisComp.frameDuration;
while (t < decay){
  temp = a.valueAtTime(time - t);
  maxVal = Math.max(maxVal, easeOut(t, 0, decay, temp, 0));
  t += thisComp.frameDuration;
}
maxVal
```

**7d · Wackeln bei Überschreiten einer Schwelle (Ebberts)** [Q] –
motionscript.com/design-guide/audio-trigger.html. Jedes Überschreiten
startet ein abklingendes Stauchen (`[value[0]*wobble, value[1]/wobble]`).
Für Edy nur mit kleiner Amplitude (`amp` 3–5 statt 25), sonst zappelt er
bei jeder Silbe.

## 8. Blinzeln auf Markern [A]

Augen als Unterkomposition mit drei Bildern: Bild 0 offen, Bild 1 halb,
Bild 2 zu (jedes ein Frame lang). Zeitverzerrung aktivieren, diese
Expression auf **Zeitverzerrung**:
```js
// Kompositionsmarker "Blinzeln", "Blinzeln lang" oder "Gedanke" lösen aus
var normal = [1, 2, 2, 1, 1, 0];          // 2 zu, 1 halten, 3 auf (Bloop)
var lang   = [1, 1, 2, 2, 2, 1, 1, 1, 0]; // 3 zu, 2 halten, 4 auf
var mk = comp("Edy Szene").marker;        // Komposition mit den Regie-Markern
var f = thisComp.frameDuration;
var bild = 0;
for (var i = mk.numKeys; i >= 1; i--) {
  var k = mk.key(i);
  if (k.time > time) continue;
  var c = k.comment;
  if (c === "Blinzeln" || c === "Gedanke" || c === "Blinzeln lang") {
    var folge = (c === "Blinzeln") ? normal : lang;
    var n = Math.floor((time - k.time) / f + 0.001);
    if (n < folge.length) bild = folge[n];
    break;
  }
}
bild * f;
```
Liegen die Marker in derselben Komposition, `comp("Edy Szene").marker`
durch `thisComp.marker` ersetzen. Die Rechnung setzt voraus, dass die
Unterkompositionen in der Szene bei 0 beginnen (sonst stimmen Szenenzeit und
`time` nicht überein). Sind sie verschoben, den Versatz addieren:
`var T = time + Startzeit;` und überall `T` statt `time` verwenden.
Bei einer schnellen Drehung den Marker zur Mitte oder zum Ende der Drehung
setzen.

## 9. Leistung und Fehlersuche

- Schleifen über alle Frames (Feder-Folger, 7d) machen lange Kompositionen
  langsam. Abhilfe: `posterizeTime()` als erste Zeile, Schleifen kurz
  halten, Expression nach dem Feinschliff mit **Animation > Keyframe-
  Assistent > Expression in Keyframes konvertieren** festschreiben (wenn
  nichts mehr geändert wird).
- Gelbes Warnband unter der Komposition: Klick darauf zeigt Zeile und Fehler.
- `velocityAtTime` braucht Keyframes auf derselben Eigenschaft; ohne
  Keyframes liefert 3a/3b nichts.
- Bei verschachtelten Kompositionen gilt `time` der jeweils eigenen
  Komposition. Verzögerungen zwischen Kompositionen über `comp("Name")`
  lesen, nicht über Elternbeziehungen.
- Zahlen mit Komma: In Expressions **immer Punkt** (`0.05`), auch in einem
  deutschen After Effects.

---

Quellen: ae-expressions.docsforadobe.dev (Beispiele, Property-Objekt,
Zufallszahlen, globale Funktionen) · motionscript.com (Dan Ebberts:
squash-and-stretch, bounce-and-overshoot, elastic, follow-the-leader,
random-2, speed-control, basic-audio, audio-trigger, marker-sync) ·
gist.github.com/animoplex (Inertial Bounce) · schoolofmotion.com
(Squash-&-Stretch-Rig, Bounce-Expression) · mtmograph.com (Overshoot,
Graph Editor) · community.adobe.com (VU-Meter-Abklingen, Convert Audio to
Keyframes) · Adobe After Effects Handbuch (Convert Audio to Keyframes).
