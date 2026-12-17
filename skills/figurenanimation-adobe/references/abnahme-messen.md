# Abnahme: messen, belegen, erst dann liefern

Die Abnahme für jede sprechende Figur: Was im fertigen Video messbar ist,
wird gemessen. Was nicht besteht, wird nicht geliefert. Werkzeug:
`scripts/abnahme_messen.py`.

## Inhalt

1. Warum gemessen wird
2. Maße der Figur und Mindestgrößen
3. Vor dem Bau: Pixel ausrechnen
4. Ablauf mit dem Werkzeug
5. Die Prüfpunkte im Einzelnen
6. Was das Werkzeug nicht kann
7. Wie die Grenzwerte geprüft wurden
8. Die Lieferung

---

## 1. Warum gemessen wird

An einem echten Erklärfilm (Koffer-Figur, 46 s, 720p) wurde eine Liste zum
Abhaken „erfüllt“: „Blick geht zur Grafik“, „Brauen freundlich beim Gruß“,
„Bart geht mit dem Kiefer“, „12 Mundformen“. Gemessen am fertigen Video war
der Blick zur Tafel 8 px groß (0,35 Augendurchmesser), die Brauen hoben sich
um 7 px, der Bart ging mit 2 % der Gesichtshöhe mit, und der Mund hatte bei
„a“, „o“ und „e“ dieselbe Breite und Höhe. Der Körper stand 8 s still.
Alles war „eingebaut“, aber zu klein, um auf dem Handy gesehen zu werden.

Daraus folgen drei Regeln:

- **Eingebaut ist nicht sichtbar.** Ein Wert in einer Ebene oder Expression
  sagt nichts darüber, wie groß die Bewegung im fertigen Bild ist. Gemessen
  wird am gerenderten Video in Liefergröße.
- **Abhaken ist keine Prüfung.** Wer die Arbeit gemacht hat, sieht, was er
  gemeint hat. Eine Zahl mit Grenzwert hat diese Schwäche nicht.
- **Keine Behauptung ohne Zahl oder Bild.** In der Liefernachricht steht zu
  jedem Punkt der Messwert aus dem Bericht; Wörter wie „deutlich“ oder
  „natürlich“ nur mit Wert und Belegbild.

## 2. Maße der Figur und Mindestgrößen

Alle Grenzwerte sind **relativ zur Figur**, damit sie bei jeder Figur und
jeder Bildgröße gelten:

- **Gesichtshöhe:** Oberkante der Brauen bis Kinn (bei Bart: bis zur
  Bartspitze), im Referenzbild in Pixeln.
- **Augendurchmesser:** Breite einer Pupille bzw. eines Knopfauges; bei
  Augen mit Weiß die Breite der Iris.
- **Brauendicke:** Höhe einer Braue an der dicksten Stelle.

| Punkt | Mindestgröße (Startwert) | Warum |
|---|---|---|
| Blick zur Seite, Knopfaugen | ≥ 1 Augendurchmesser | Ohne Augenweiß sieht man den Blick nur am Ort des ganzen Augenpaars |
| Blick zur Seite, Augen mit Weiß | ≥ 0,35 Augendurchmesser (Iris) | Das Weiß zeigt die Richtung schon bei kleiner Bewegung |
| Körper folgt deutlichem Blick (≥ 0,6 Augendurchmesser) | neigen oder rücken ≥ 2 % der Gesichtshöhe, bei mind. der Hälfte der Blickwechsel | Erst die Augen, dann der Körper; sonst wirkt der Blick aufgesetzt |
| Brauen heben | ≥ 1 Brauendicke (gegen die Augen gemessen) | Darunter liest man keinen Ausdruckswechsel |
| Kiefer/Kinnbart | ≥ 0,5 × Mundöffnung | „Bart ist Kiefer“: Das Kinn geht mit, wenn der Mund aufgeht |
| Schnurrbart | ≥ 0,15 × Mundöffnung | Die Oberlippe hebt sich leicht mit |
| „a“ (Form D) | Mund ≥ 1,3 × so hoch wie bei B/C | Der weite Vokal muss größer sein als Konsonanten und e/i |
| „o/u/w“ (Form F) | Mund ≤ 0,75 × so breit wie bei B/C/D | Rund heißt schmal; ein Oval in drei Größen reicht nicht |
| m/b/p (Form A) | ≥ 90 % der Stellen mind. 2 Frames zu | Fehlende Verschlüsse sieht jeder |
| Pausen ab 0,35 s | Mund in ≥ 80 % der Frames zu | Halb offener Mund in Pausen wirkt tot |
| Lip-Sync-Versatz | Mund 0–3 Frames vor dem Ton | Bild vor Ton wirkt synchron, Bild nach Ton nicht |
| Augen leben | kein Halten > 2,5 s ohne Blinzeln oder Augensprung | Längeres Starren wirkt eingefroren |
| Körper-Stillstand | keine 3 s ohne eigene Bewegung ≥ 1,5 % der Gesichtshöhe | Längerer Stillstand beim Sprechen wirkt wie ein Standbild |

Die Werte sind Startwerte (siehe §7). Eine Figur darf bewusst still halten,
etwa in einer dramatischen Pause; dann steht die Ausnahme mit Zeit und
Grund in der Regie-Tabelle und im Liefertext, und die Augen leben weiter.

**Aufzählungen und Tafeln:** Jede Tafel, die erscheint, bekommt einen
Blickwechsel zu ihr (0,5–1 s vor dem Wort, das sie meint) und eine kleine
Hinwendung des Körpers; zwischen zwei Tafeln kurz zurück zum Zuschauer. Wer
fünf Tafeln mit einem einzigen gehaltenen Seitenblick bedient, fällt beim
Stillstand und bei den Augen durch.

**Knopfaugen** (schwarze Punkte ohne Weiß): Der Blick wird durch das ganze
Augenpaar gezeigt (beide Pupillen um ≥ 1 Augendurchmesser verschieben, nicht
nur „die Iris“) und durch die Hinwendung des Körpers. Zusätzlich hilft eine
Braue, die sich zur Blickseite hebt.

## 3. Vor dem Bau: Pixel ausrechnen

Startwerte aus Rezepten sind oft in Pixeln einer Ebene angegeben. Ist die
Figur im Bild klein, bleibt davon fast nichts. Darum vor dem Bau:

1. Gesichtshöhe im fertigen Bild in Pixeln ablesen (Standbild der
   Einstellung, z. B. aus `abnahme_messen.py schnitte`).
2. Mindestgrößen aus §2 in Pixel umrechnen: Beispiel Gesichtshöhe 275 px,
   Augendurchmesser 24 px, Brauendicke 18 px: Blick ≥ 24 px, Brauen ≥ 18 px,
   Körperneigung ≥ 6 px, Stillstand-Schwelle 4 px.
3. Steht die Figur in einer Einstellung kleiner (Totale), gelten die Werte
   dieser Einstellung. Bei Ebenen-Skalierung umrechnen: Wert in der Ebene =
   Wert im Bild ÷ Skalierung.
4. In AE und HTML die Regler so einstellen, dass die Ausschläge diese Pixel
   erreichen, nicht nur „etwas“ tun.

## 4. Ablauf mit dem Werkzeug

Benötigt Python 3 mit numpy und Pillow sowie ffmpeg. Ton und Video bleiben
lokal. Fehlt etwas davon, das sagen und das Video als **ungeprüft**
kennzeichnen, nicht als fertig.

1. **Rendern** in Liefergröße (oder eine Probe-Szene daraus).
2. **Schnitte finden:**
   `python3 abnahme_messen.py schnitte film.mp4 --aus pruefung/`
   Liefert die Schnitte und je Schnitt ein Standbild mit Koordinatengitter.
3. **figur.json anlegen** (Vorlage: `python3 abnahme_messen.py vorlage`):
   - `referenz`: Zeit eines neutralen Bildes (Mund zu, Blick geradeaus) und
     `koerper` = Box um die ganze Figur in diesem Bild `[x, y, b, h]`.
   - `gesicht_hoehe_px`, `auge_durchmesser_px`, `braue_dicke_px`,
     `augen_art` (`knopf` oder `mit_weiss`), alles im Referenzbild.
   - `teile`: Boxen im Referenzbild für `pupille_l`, `pupille_r`,
     `braue_l`, `braue_r`, `mund` (der geschlossene Mund mit etwas Rand),
     optional `kinn` (Kinn bzw. Bartspitze) und `schnurrbart`.
   - `haut`: eine kleine Box mit glatter Haut nahe am Gesicht (für die
     Mundmessung: das Mundinnere ist dunkler als die Haut).
   - `sprechen`: Anfang und Ende der Rede der Figur.
   - `schnitte`: je Einstellung `von`, `bis` und die Körperbox am Anfang
     der Einstellung.
4. **Lautliste** (`--laute`): die Liste, nach der der Mund animiert wurde
   (Rhubarb-TSV oder `mundformen.py --vorlauf 0 --format tsv`). Kam der Lip
   Sync aus Character Animator, Rhubarb auf den Ton laufen lassen. Ohne
   Lautliste gilt der Mund als nicht geprüft.
5. **Messen:**
   `python3 abnahme_messen.py messen film.mp4 figur.json --laute laute.tsv --aus pruefung/`
   Ergebnis: `bericht.txt`, `bericht.json`, `belege.png` (Blick, Brauen und
   Formenblatt in Handygröße), `spur.csv` (jede Zahl je Frame).
6. **Nicht bestanden:** beheben, neu rendern, neu messen. Die Zeitangaben im
   Bericht zeigen, wo.
7. **Alle messbaren Punkte bestanden:** `belege.png` und den Film auf
   Handygröße ansehen, dann die Augen-Tests aus §6.

Funktioniert das Werkzeug an einem Film nicht (Treffer sehr niedrig, Werte
offensichtlich falsch), das offen sagen und in `spur.csv` nachsehen, nicht
die Grenzwerte lockern, bis es passt.

## 5. Die Prüfpunkte im Einzelnen

- **lipsync:** Verschiebung zwischen „Mund offen“ und Lautstärke, bei der
  beide am besten zusammenpassen. Ziel 0 bis 3 Frames Bild vor Ton.
- **pausen:** Stille ab 0,35 s (30 dB unter laut); je 3 Frames am Rand
  zählen nicht. Ziel: Mund in ≥ 80 % zu.
- **mundformen (Info):** Anzahl der Mundumrisse und Formenblatt. Kein Urteil:
  In echter Sprache steht die leicht offene Form B in gut der Hälfte der
  Frames; die Anzahl sagt nicht, ob die richtige Form zum Laut kommt.
- **laut_weit, laut_rund, laut_mbp:** Mundhöhe bei „a“ gegen B/C, Mundbreite
  bei „o/u/w“ gegen B/C/D, Verschlüsse bei m/b/p. Zu wenige Frames einer Form
  → „nicht prüfbar“; dann eine Stelle mit diesem Laut selbst ansehen.
- **kiefer, schnurrbart:** Wie weit Kinn (gegen den Schnurrbart) und
  Schnurrbart (gegen den Körper) zwischen „zu“ und „weit offen“ wandern, im
  Verhältnis zur Mundöffnung.
- **blick:** Seitliche Verschiebung beider Pupillen gegen das Gesicht, ohne
  Blinzel-Frames. Seitlich, weil Stauchen und Strecken des Körpers sonst
  einen Blick nach oben oder unten vortäuschen.
- **hinwendung:** Bei jedem deutlichen Blickwechsel (≥ 0,6
  Augendurchmesser in 0,5 s): Neigt sich der Körper (oberes gegen unteres
  Stück) oder rückt er in Blickrichtung? Rücken zählt nur bei ruhiger
  Kamera (kein Zoom).
- **augen_leben:** längstes Halten ohne Blinzeln oder Augensprung.
- **brauen:** Hebung der Brauen gegen die Augen, in Brauendicken.
- **stillstand:** eigene Bewegung des Körpers (Lage, Größe, Neigung,
  Stauchung) nach Abzug langsamer Kamerafahrten (gleitendes Mittel über
  1 s). Längster Abschnitt unter der Schwelle.

## 6. Was das Werkzeug nicht kann

- **Ob es gut aussieht.** Es misst, ob genug passiert, nicht ob das
  Richtige passiert. Nach bestandener Messung mit dem Auge prüfen:
  - Takt-Test: Der nächste Akzent ist nicht vorhersagbar, keine zwei Gesten
    gleich (`regie-und-gespuer.md` §8).
  - Mitte-Test: innerhalb eines Gedankens kein Zurück in die Mitte.
  - Stummfilm-Test: Frage, Verneinung, Freude ohne Ton erkennbar.
  - Mund im Bart sauber, keine Flicken, nichts blitzt, auch gestaucht
    (bei 200–400 % ansehen).
  - Ausdruck passt zum Satz (Begrüßung freundlich, nicht besorgt).
- **Kameraschwenks** werden bei der Hinwendung nicht herausgerechnet, nur
  Zooms. Bei einem Schwenk zählt nur das Neigen.
- **Mehrere Figuren:** eine Figur pro Messung; für eine zweite eine eigene
  figur.json.
- **Grafiken, Texte, Ton:** nicht Teil dieser Messung.

## 7. Wie die Grenzwerte geprüft wurden

- **Gegen einen Film, der zu steif war:** Der Film aus §1 fällt bei Mund
  (laut_weit 1,03, laut_rund 0,83), Kiefer (0,18), Schnurrbart (0,02), Blick
  (0,35), Hinwendung (kein deutlicher Blickwechsel), Augen (3,4 s), Brauen
  (0,41) und Stillstand (7,9 s, 21,0–28,9 s) durch. Er besteht bei
  Lip-Sync-Versatz, Pausen und m/b/p. Das deckt sich mit dem Ansehen Bild
  für Bild.
- **Zweite Fassung desselben Films** (neue Mundzeichnungen, Bart geht mit
  dem Kiefer): besteht jetzt Kiefer (0,60), fällt aber bei m/b/p durch (14
  von 25; Bild für Bild bestätigt: beim „p“ in „export“ bleibt der Mund
  offen). Blick, Brauen, Hinwendung und Stillstand sind unverändert; die
  Messung zeigt also auch, was zwischen zwei Fassungen nicht angefasst wurde.
- **Gegenprobe:** Aus einem Standbild derselben Figur wurde ein grober
  Testclip mit großen Bewegungen gebaut (Blick 1,2 Augendurchmesser mit
  Neigung 2,5°, Brauen 1,3 Dicken, Akzente mit Stauchen, Mundformen nach
  Rhubarb). Er besteht alle Punkte. Die Gegenprobe deckte zwei Fehler im
  Werkzeug auf, die behoben sind (freigelegte Haut zählte als Mund; ein
  großer Blick nach einem kleinen Augensprung wurde übersehen), und eine
  falsche Regel (die häufigste Mundform darf in Sprache über 50 % liegen).
- **Mit `mundformen.py` statt Rhubarb als Lautliste** fällt die Gegenprobe
  beim Mund durch, weil die Schätzung aus dem Text nur in etwa der Hälfte
  der Frames dieselbe Form trifft. Darum: die Lautliste nehmen, nach der
  animiert wurde, oder Rhubarb.
- **Offen:** Die Grenzwerte sind an einer Figur kalibriert. Sie sind
  begründet, aber nicht an vielen Figuren bestätigt. Ein Film, der alle
  Punkte besteht, kann trotzdem hölzern wirken; ein Film, der knapp
  durchfällt, kann gut sein. Dann Wert, Bild und Begründung nennen und die
  Nutzerin entscheiden lassen, statt die Grenze still zu verschieben.

## 8. Die Lieferung

Die Liefernachricht enthält:

1. Das Ergebnis der Messung, Punkt für Punkt mit Wert und Ziel (aus
   `bericht.txt`), und `belege.png`.
2. Was nicht prüfbar war und warum.
3. Was mit dem Auge geprüft wurde (§6) und was dabei auffiel.
4. Bewusste Ausnahmen (z. B. eine gehaltene Pause) mit Zeit und Grund.

Fällt ein Punkt durch und lässt er sich nicht beheben (es fehlen etwa
Mundzeichnungen oder Ebenen), wird nicht als fertig geliefert. Dann genau
sagen, was fehlt und was es braucht.
