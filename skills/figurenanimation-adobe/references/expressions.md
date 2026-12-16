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
2. Gesten auf Markern (Gesten-Kern)
3. Überschwingen und Nachfedern
4. Verzögerung und Nachschwingen (Bart, Brauen); 4d Kiefer und Schnurrbart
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
  Abspielen `*` auf dem Ziffernblock drücken) tragen die **Geste** als
  Kommentar: `kippen r`, `denken`, `betonen 0.6`, `aufrichten + schuetteln`,
  dazu `Blinzeln`, `Blinzeln lang`. Welche Geste wann, steht in
  `regie-und-gespuer.md`; die Marker kann `scripts/regie_marker.jsx` aus einer
  Textliste setzen. Abschnitt 2b und 8 lesen `thisComp.marker`. Alte Marker
  `A`/`a` funktionieren weiter (= `betonen 1` / `betonen 0.4`).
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

## 2. Gesten auf Markern (Gesten-Kern)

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
Gut zum Verstehen, für eine sprechende Figur aber **zu mechanisch**: `sin·exp`
startet mit voller Geschwindigkeit (ein Zucken), jeder Marker bekommt dieselbe
Bewegung, und danach kehrt alles zur Mitte zurück. Genau das liest sich als
„zuckt in Abständen“. Für Edy deshalb 2b.

**2b · Edy-Gesten-Kern** [A] – Marker sagen, **was** Edy tut, nicht nur
**wo** etwas zuckt. Die Vorlage liegt in `assets/gesten_kern_expression.js`;
`scripts/edy_rig.jsx` setzt alles automatisch.

*Warum so gebaut* (Gründe in `regie-und-gespuer.md` Abschnitt 1):
- **Haltung statt Ausschlag:** `kippen`, `vor`, `denken` usw. sind Haltungen.
  Edy kommt dort an und **bleibt**, bis der nächste Gedanke kommt. Nur
  `betonen`, `hart`, `nicken` kehren zurück, und zwar zur aktuellen Haltung,
  nicht zur Mitte.
- **Jede Geste ist eine eigene Bewegung** mit eigenem Tempo und
  Überschwingen (Tabelle unten), statt eine Schwingung für alles.
- **Weicher Start:** Jede Bewegung beginnt mit Geschwindigkeit null (gedämpfte
  Sprungantwort), kein `sin·exp`-Zucken.
- **Bild vor Ton:** Der Gipfel liegt „Vorlauf zum Ton Frames“ (3) **vor** dem
  Marker. Den Marker setzt man also einfach auf den Vokal des Worts.
- **Reihenfolge statt Gleichtakt:** Jeder Kanal hat einen eigenen Versatz
  (Brauen +2 Frames früher, Neigung −1, Nähe und X −2). Die Brauen führen,
  der Körper folgt.
- **Streuung:** Jeder Marker bekommt aus seiner Zeit einen festen Zufallswert
  (±„Variation %“ auf Stärke und Tempo). Dieselbe Zahl in allen Kanälen,
  also passt alles zusammen, und das Ergebnis ist bei jedem Rendern gleich.
- **Nachgeben:** In einer gehaltenen Haltung sinkt Edy über ca. 1 s um
  „Nachgeben %“ ein (moving hold), statt einzufrieren.
- **Seite bleibt:** `betonen` vertieft die aktuelle Neigung, statt links und
  rechts abzuwechseln.

*Marker-Syntax:* `Geste [l|r] [Stärke] [schnell|langsam] [runter]`, mehrere
mit `+` verbunden. Stärke 0,1 … 2 (Standard 1). Ein Marker mit **Dauer**
(Haltung) löst sich an seinem Ende zur Mitte. Groß/klein und Umlaute egal.
Unbekannte Wörter (`Blinzeln`, `Gedanke`) ignoriert der Kern.

| Geste | Art | Was passiert | Tempo bis Gipfel | Wofür |
|---|---|---|---|---|
| `betonen` | Akzent | kurz größer, Braue hoch, zurück zur Haltung | 4 f | das eine wichtige Wort im Satz |
| `hart` | Akzent | Ausholen, Stauchen nach vorn, Rückfedern | 3 f | Ausruf, „Nein!“, Schluss-Punkt |
| `nicken` | Akzent | kurz einsinken | 4 f | Zustimmung, „genau“ |
| `kippen [l\|r]` | Haltung | zur Seite neigen, Braue hoch | 12 f | Frage, Neugier, Zuhören |
| `aufrichten` | Haltung | strecken, Braue hoch | 10 f | Entschluss, „Aber!“ |
| `sacken` | Haltung | einsinken, Braue runter | 20 f | Enttäuschung, Gewicht |
| `vor` | Haltung | sich nähern, Braue leicht runter | 14 f | Ansprache, Vertraulichkeit |
| `zurueck` | Haltung | Rückweichen mit Neigung, Braue hoch | 6 f | Staunen, Überraschung |
| `zeigen [l\|r]` | Haltung | neigen und ein Stück zur Seite | 10 f | „da drüben“, Verweis |
| `denken` | Haltung | leicht neigen und sinken | 20 f | Überlegen, Pause vor der Antwort |
| `mitte` | Haltung | zurück zur Ruhe | 14 f | Themenende, Neuanfang |
| `schuetteln` | Folge | abklingendes Hin und Her | 5 f je Schlag | Nein, Ablehnung |
| `fegen` | Folge | ein großer Schwung über die Seite | 12 f | „alles“, „überall“ |
| `huepfen` | Sprung | ab- und aufspringen | 5 f | Freude, „los geht's“ |
| `lachen` | Folge | kleines Beben in der Höhe | 2 f | Lachen, Schmunzeln |

Abkürzungen: `alle` = fegen, `nein` = schuetteln, `staunen` = zurueck,
`ueberlegen` = denken, `sprung` = huepfen.

*Aufbau in After Effects* (wenn das Skript nicht laufen kann):
1. Nullobjekt „Steuerung“ mit Schiebereglern (genaue Namen):
   Gesten Staerke % 100 · Gesten Tempo % 100 · Variation % 20 ·
   Vorbereitung % 30 · Nachgeben % 10 · Ueberschwingen % 100 ·
   Vorlauf zum Ton Frames 3 · Weg px 20 · Stauchen % 0 · Ton-Anteil % 0 ·
   Ton unten 4 · Ton oben 14 · Brauen Vorlauf Frames 2 · Brauen px 6 ·
   Bart Nachlauf Frames 3 · Bart Zug Grad pro px 0,05.
2. Sechs weitere Schieberegler, die **Kanäle**: Kanal Neigung, Kanal Hoehe,
   Kanal Naehe, Kanal X, Kanal Y, Kanal Brauen. Auf jeden die Vorlage aus
   `assets/gesten_kern_expression.js`, oben nur `KANAL` und `VORLAUF` ändern
   (Kopfzeile der Datei listet die Werte).
3. Die Körper-Ebene (Unterkomposition mit Gesicht und Bart, Ankerpunkt unten
   Mitte) liest die Kanäle:
```js
// Skalierung
var c = thisComp.layer("Steuerung");
function r(n) { return c.effect(n)(1).value; }
var ton = 0;
try {
  var a = thisComp.layer("Audio Amplitude").effect(3)(1);
  ton = linear(a.smooth(0.15, 5), r("Ton unten"), r("Ton oben"), 0, r("Ton-Anteil %"));
} catch (err) { ton = 0; }
var S = clamp(r("Kanal Hoehe") + r("Stauchen %") + ton, -40, 40);  // + gestaucht
var h = 100 - S;
var w = 10000 / h;                        // Fläche bleibt gleich
var n = 1 + r("Kanal Naehe") / 100;       // Nähe = etwas größer, nicht dicker
var e = [value[0] * w / 100 * n, value[1] * h / 100 * n];
if (value.length > 2) { e.push(value[2]); }
e;
```
```js
// Drehung
var c = thisComp.layer("Steuerung");
function r(n) { return c.effect(n)(1).value; }
value + r("Kanal Neigung");
```
```js
// Position (Dimensionen nicht getrennt)
var c = thisComp.layer("Steuerung");
function r(n) { return c.effect(n)(1).value; }
var weg = r("Weg px");
var e = [value[0] + r("Kanal X") * weg, value[1] + r("Kanal Y") * weg];
if (value.length > 2) { e.push(value[2]); }
e;
```
4. Brauen (Position, in der Gesichts-Komposition). `"Edy Szene"` durch den
   Namen der Hauptkomposition ersetzen; rechte Braue `spaet` 1 und Faktor 0.8:
```js
var c = comp("Edy Szene").layer("Steuerung");
var T = time;                             // + Versatz, falls die Unterkomposition später beginnt
var spaet = framesToTime(0);              // rechte Braue: framesToTime(1)
var px = c.effect("Brauen px")(1).value * 1;   // rechte Braue: * 0.8
var hoch = c.effect("Kanal Brauen")(1).valueAtTime(T - spaet) * px;
var e = [value[0], value[1] - hoch];
if (value.length > 2) { e.push(value[2]); }
e;
```
5. Bart: Abschnitt 4 (Nachlauf hinter der Drehung des Körpers).

*Geprüft in einer Simulation* (25 fps, Startwerte), nicht in After Effects:
Fläche bleibt 100 %; `kippen r` hält ≈ 4,9°; `mitte` kehrt auf 0 zurück;
`betonen` = kleiner Ansatz, dann −1,4 % Höhe und weich zurück; `hart` =
Ausholen +1,4 %, Stauchen −4,4 %, Rückfedern; `fegen` läuft −3,7° → +3,9° → 0;
`schuetteln` klingt ab; Umlaut-Marker werden erkannt. Größte Sprünge pro
Frame nur beim Hüpfen und beim schnellen Rückfedern.

*Feinschliff über die Regler:* Alles zu groß → „Gesten Staerke %“ 70.
Alles zu hektisch → „Gesten Tempo %“ 80 (Werte unter 100 = langsamer).
Wirkt zu gleichförmig → „Variation %“ 30. Zu wabbelig → „Ueberschwingen %“
50. Haltungen wirken eingefroren → „Nachgeben %“ 15.

*Backen:* Wird die Szene schwer, die sechs Kanal-Regler markieren >
Animation > Keyframe-Assistent > **Expression in Keyframes konvertieren**.
Dann lassen sich einzelne Gesten im Diagrammeditor von Hand nacharbeiten.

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

**Achtung, Richtung:** Die naheliegende Formel „Bart dreht wie der Körper vor
`d` Frames“ (`rot.valueAtTime(time - d) - rot.value`) stimmt nur für Teile,
die **vom Drehpunkt weg** nach außen zeigen (Antenne, Feder am Hut). Ein Bart
**hängt nach unten zum Drehpunkt** (Ankerpunkt des Koffers am Boden): Mit
dieser Formel läuft seine Spitze der Bewegung **voraus**. Richtig ist, den
**Weg des Ansatzes** zu messen: Wandert der Ansatz nach rechts, bleibt die
Spitze links zurück (Drehung im Uhrzeigersinn); geht er nach unten, kommt
die Spitze später nach (Bart kurz kürzer).

**4a · Bart in derselben Komposition wie der Körper** [A] – Bart-Ankerpunkt
am Ansatz, Bart dem Körper übergeordnet (Parent):
```js
// Drehung des Barts: Spitze hängt hinter dem Ansatz her
var d = framesToTime(3);                       // 2–4 Frames; schwerer Bart = mehr
function ansatz(t) {
  var p = transform.position.valueAtTime(t);
  return hasParent ? parent.toComp(p, t) : p;  // Ansatz in Kompositions-Pixeln
}
var dx = ansatz(time)[0] - ansatz(time - d)[0];  // + = Ansatz wandert nach rechts
value + clamp(dx * 0.2, -15, 15);              // 0,2 Grad je Pixel Weg
```

**4b · Bart in der Körper-Unterkomposition** [A] – der Fall bei Edy, weil das
Gesicht mit dem Körper verformt wird: Bewegt wird **außen** (Szene), der Bart
sitzt **innen**. `scripts/edy_rig.jsx` richtet das so ein: Auf dem Bart liegt
eine **Punkt-Steuerung „Bart Schwung“**, die den Ansatz in der Szene misst
und einmal pro Frame ausrechnet, wie weit der Bart nachhängt ([0] Grad,
[1] % Länge). Drehung und Skalierung des Barts lesen das nur ab.
```js
// Bart Schwung > Punkt (auf der Bart-Ebene)
var szene = comp("Edy Szene");                 // Namen anpassen
var koerper = szene.layer("Edy Körper");
var c = szene.layer("Steuerung");
function r(n) { return c.effect(n)(1).value; }
var m = Math.max(1, Math.round(1.25 * r("Bart Nachlauf Frames")));
var fd = thisComp.frameDuration;
var V = 0;   // Szenenzeit = time + V (Startzeiten der Unterkompositionen addieren)
function ansatz(t) {                           // Bartansatz in Szenen-Pixeln
  var p = transform.position.valueAtTime(t - V);
  if (hasParent) { p = parent.toComp(p, t - V); }
  // liegt der Bart noch eine Ebene tiefer (z. B. in "Head"), hier eine Zeile je Stufe:
  // p = comp("Edy Körper").layer("Head").toComp(p);
  return koerper.toComp(p, t);
}
function weich(x, g) { return x / Math.sqrt(1 + (x / g) * (x / g)); }
var T = time + V;
var jetzt = ansatz(T);
// gewichteter Rückblick: Ziel ist, wo der Ansatz vor etwa "Bart Nachlauf
// Frames" war; der kleine negative Teil lässt nach dem Halt einmal überschwingen
var sx = 0, sy = 0, sg = 0;
for (var i = 1; i <= 4 * m; i++) {
  var g = (i <= 2 * m) ? Math.sin(Math.PI * i / (2 * m))
                       : -0.1 * Math.sin(Math.PI * (i - 2 * m) / (2 * m));
  var q = ansatz(T - i * fd);
  sx += g * q[0]; sy += g * q[1]; sg += g;
}
var nx = sx / sg - jetzt[0];
var ny = sy / sg - jetzt[1];
[weich(-nx * r("Bart Zug Grad pro px"), 15), weich(ny * r("Bart Dehnen % pro px"), 8)];
```
```js
// Bart > Drehung
value + effect("Bart Schwung")(1).value[0];
```
```js
// Bart > Skalierung: Länge federt, Fläche bleibt
var k = 1 + effect("Bart Schwung")(1).value[1] / 100;
var e = [value[0] / k, value[1] * k];
if (value.length > 2) { e.push(value[2]); }
e;
```
Geprüft in einer Simulation (25 fps, nicht in AE): Beim Kippen hängt der Bart
nach (Vorzeichen stimmt), schwingt nach dem Halt einmal klein über und ist
nach etwa 0,5 s ruhig; Verzögerung ≈ „Bart Nachlauf Frames“. Die Stärke hängt
davon ab, wie groß Edy im Bild ist (Pixel): Ist er groß, „Bart Zug Grad pro
px“ und „Bart Dehnen % pro px“ verkleinern. Weich begrenzt auf ±15° und ±8 %.
`toComp(punkt, t)` rechnet mit den Expressions des Körpers zur Zeit `t`.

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

**4d · Kiefer und Schnurrbart aus den Visemen** [A] – Bei einer Figur mit
Bart ist der Bart der Kiefer. Öffnet sich nur das Mundloch und Bart und
Schnurrbart stehen still, sieht es aus, als ginge ein Loch auf, nicht als
spräche jemand. Darum leitet das Rig aus dem gerade gezeigten Visem drei
Werte ab und lässt Bart und Schnurrbart damit spielen. Voraussetzung: Die
Mund-Ebene ist eine Unterkomposition mit Zeitverzerrung, wie „Copy Visemes
for After Effects“ sie liefert (Reihenfolge Neutral, Aa, D, Ee, F, L, M, Oh,
R, S, Uh, W-Oo). `edy_rig.jsx` legt das an (Schritt 7).

```js
// 3D-Punkt-Steuerung "Mund Werte" auf der Mund-Ebene
// [Kiefer 0..1, Schnurrbart hoch -1..1, Schnurrbart breit -1..1]
// Reihenfolge: Neutral, Aa, D, Ee, F, L, M, Oh, R, S, Uh, W-Oo
var J = [0, 1, 0.2, 0.25, 0.1, 0.35, 0, 0.6, 0.3, 0.15, 0.45, 0.3];
var H = [0, 0.6, 0.1, 0.2, -0.15, 0.25, -0.35, 0.25, 0.1, 0.1, 0.2, 0.05];
var B = [0, 0.1, 0.25, 0.4, 0.1, 0.1, 0.05, -0.2, 0, 0.3, -0.25, -0.45];
var fdM = source.frameDuration;
function slot(t) {
  var v = timeRemap.valueAtTime(t);
  var s = Math.round(v >= 0.5 ? v : v / fdM);   // Sekunden oder Frames
  return (s < 0 || s > 11) ? 0 : s;
}
var n = 1;   // Glätten über ±n Frames (Regler "Mund Glaetten Frames")
var fd = thisComp.frameDuration, sj = 0, sh = 0, sb = 0, sg = 0;
for (var i = -n; i <= n; i++) {
  var g = n + 1 - Math.abs(i);
  var s = slot(time + i * fd);
  sj += g * J[s]; sh += g * H[s]; sb += g * B[s]; sg += g;
}
[sj / sg, sh / sg, sb / sg];
```

```js
// Schnurrbart > Position: hebt sich bei offenem Mund, drückt bei M/B/P
var w = thisComp.layer("Mund").effect("Mund Werte")(1).value;
var px = 4;   // Regler "Schnurrbart px"
var e = [value[0], value[1] - w[1] * px];
if (value.length > 2) { e.push(value[2]); }
e;
```

```js
// Schnurrbart > Skalierung: breiter bei E/I, schmaler bei U/O
var w = thisComp.layer("Mund").effect("Mund Werte")(1).value;
var b = 1 + w[2] * 5 / 100;   // Regler "Schnurrbart breit %"
var e = [value[0] * b, value[1]];
if (value.length > 2) { e.push(value[2]); }
e;
```

Der Bart bekommt den Kiefer in seiner Skalierung dazu: Faktor
`1 + Kiefer · Kiefer Dehnen % / 100` auf die Länge, die Breite geteilt
(Fläche bleibt). Im Rig steckt das in derselben Expression wie das
Nachfedern (§4b). Liegen Mund, Bart und Schnurrbart in verschiedenen
Kompositionen, gleicht das Rig den Zeitversatz der Ebenen aus.

Geprüft in einer Simulation (25 fps, nicht in AE): Bei „Aa“ wird der Bart
≈ 7 % länger und der Schnurrbart hebt sich 2,4 px, bei M drückt er 0,8 px
nach unten, bei W-Oo wird er 2 % schmaler; in Pausen steht alles still.
Kurze M-Schlüsse (2 Frames) werden durch das Glätten weicher; wer sie hart
will, stellt „Mund Glaetten Frames“ auf 0. Das Mundbild selbst wechselt
immer hart, geglättet wird nur, was Bart und Schnurrbart tun.

Für HTML oder andere Werkzeuge, die keine Ch-Viseme haben: dieselben Werte
je Mundform A–H/X liefert `scripts/mundformen.py` (`html-hyperframes.md`).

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
// Marker, deren Kommentar "Blinzeln" oder "Gedanke" enthält, lösen aus,
// auch zusammen mit einer Geste: "denken + Gedanke", "zurueck + Blinzeln"
var normal = [1, 2, 2, 1, 1, 0];          // 2 zu, 1 halten, 3 auf (Bloop)
var lang   = [1, 1, 2, 2, 2, 1, 1, 1, 0]; // 3 zu, 2 halten, 4 auf
var mk = comp("Edy Szene").marker;        // Komposition mit den Regie-Markern
var f = thisComp.frameDuration;
var bild = 0;
for (var i = mk.numKeys; i >= 1; i--) {
  var k = mk.key(i);
  if (k.time > time) continue;
  var c = k.comment.toLowerCase();
  if (c.indexOf("blinzeln") >= 0 || c.indexOf("gedanke") >= 0) {
    var kurz = c.indexOf("lang") < 0 && c.indexOf("gedanke") < 0;
    var folge = kurz ? normal : lang;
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
