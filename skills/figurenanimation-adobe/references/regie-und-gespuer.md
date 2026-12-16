# Regie und Gespür: wann sich was bewegt

Diese Datei beantwortet die Frage hinter „wirkt mechanisch“: Welche Bewegung
passt an welche Stelle, und wann bleibt die Figur besser ruhig? Technik
(Expressions, Rig) steht in `expressions.md` und `scripts/edy_rig.jsx`; hier
geht es um die Entscheidung davor.

Kennzeichen: [Empf.] = eigene Ableitung aus den Quellen. [Auszug] = nur als
Suchauszug oder Zusammenfassung gelesen. „ungeprüft“ = keine Quelle gefunden,
nur Konvention. Frame-Angaben gelten für 25 fps; Disney und Williams zählten
mit 24 fps, der Unterschied (unter 4 %) ist hier vernachlässigt.

## Inhalt
1. Warum es mechanisch wirkt
2. Die Regel: Gedanke → Haltung → Geste
3. Der Regie-Durchgang (vor jedem Marker)
4. Gestenvokabular: Bedeutung → Geste
5. Wann bewegen, wann still
6. Timing-Zahlen
7. Streuung und Kontrast
8. Prüfen: vier Tests
9. Durchgearbeitetes Beispiel
10. Umsetzung im Rig

---

## 1. Warum es mechanisch wirkt

Mechanisch heißt: Die Figur reagiert auf einen Reiz (Marker, Lautstärke),
nicht auf einen Gedanken. Das Publikum hört dann den Takt der Maschine statt
der Absicht der Figur. Die typischen Ursachen:

| Ursache | Warum das stört | Beleg |
|---|---|---|
| Akzent auf jedem betonten Wort | „Mickey Mousing … where you accent everything“ gilt als altbacken. Disneys frühe Dialoge akzentuierten „usually every word … It was not really acting“; *The Golden Touch* (1935) scheiterte genau daran. Zu viele operative Wörter sind „the most common source of overacting“. | Williams S. 110, 311; Thomas & Johnston Kap. 16; Kelly, Tipp 3 |
| Akzente in gleichem Abstand | „The only things on this planet which move at perfect spacing at all times are machines“, wie nach dem Ticken eines Metronoms. Gleich große, gleich schnelle Aktionen in gleichem Rhythmus haben „no texture“. | Kelly, Tipp 14; Navone 2009 |
| Jeder Akzent gleich (gleiche Form, Größe, Dauer) | Ein harter Akzent prallt zurück, ein weicher läuft weiter; dieselbe Aktion fällt in jeder Stimmung anders aus. Ein immer gleiches Wippen ist ein Mechanismus, kein Gedanke. | Williams S. 293 f.; Lasseter 1987 |
| Nach jedem Akzent zurück in die Mitte | Gesten werden verkettet; zurück in die Ruhe geht es erst am Ende der ganzen Einheit. Milt Kahls „Geheimnis“: „progress the action as you speak … go somewhere, anywhere“. Einzelgesten, die jedes Mal in die Ruhe zurückkehren, wirkten in einer Studie **nervöser**; verkettete natürlicher und freundlicher. | Kendon 2004; Williams S. 314; Neff u. a. 2008 |
| Seite wechselt nach Schema (links, rechts, links) | Vorhersagbar = Takt. „A head bobbing back and forth did nothing to develop the character.“ | Thomas & Johnston Kap. 16 |
| Bewegung illustriert Wörter statt Gedanken | „The expression … is illustrating the thoughts of the character and not the words“: pro Gedanke ein Schlüsselausdruck, der in der Stärke wechseln darf, nicht im Gefühl. | Thomas & Johnston Kap. 16; Grotowski bei Neff |
| Bewegung kommt nach der Silbe | Akzente gehören 3 Frames **vor** den Ton, nie danach. | Thomas & Johnston Kap. 16; Williams S. 310 |
| Alle Teile erreichen den Gipfel im selben Frame | „If all the degrees of freedom vary synchronously in phase, the result is motion that usually looks very stiff or ‚computery‘.“ Nicht alle Drehungen, Skalierungen, Verschiebungen haben ihr Extrem im selben Frame. | Kass & Anderson (Pixar) 2008; Lasseter 1987 |
| Größe flattert bei einem starren Körper | Disneys sprechender Türknauf „never changes shape, so it retains its metallic quality“; Flattern fiele bei einer verankerten Figur sofort auf. | Thomas & Johnston Kap. 16 |
| Schwingung startet ruckartig | Eine Sinus-Abkling-Schwingung beginnt mit voller Geschwindigkeit; ohne Ease-in liest sich das als Zucken. | [Empf.] (Rechnung) |

## 2. Die Regel: Gedanke → Haltung → Geste

- **Ohne Gedanke keine Bewegung:** „Without a thought process, the actions of
  a character are just a series of unrelated motions.“ (Lasseter 1987)
- **Pro Gedanke eine Haltung:** Disney löste das Dialogproblem mit „a
  different body attitude on each phrase … a slight pause at the end of each
  phrase … eliminating all the extraneous moves“. (Thomas & Johnston Kap. 16)
- **Pro Phrase höchstens ein Akzent:** „Hit only the vowels which are
  important. Gloss over the others.“ „We can only project one gesture at a
  time. The whole pose should work toward that one thing.“ (Williams S. 311,
  313 f.)
- **Eine Handlung spielen, bis etwas sie ändert** (Hooks, *Acting for
  Animators*, Prinzip 5).
- **Hierarchie für Edy** [Empf., nach Kendon über Cassell u. a. 2001]:
  - Augen und Brauen: am häufigsten; kleine Akzente und Gedankenwechsel.
  - Oberkante (kleines Heben, Nicken, Neigen): etwa ein Akzent pro Phrase.
  - Ganzer Körper (Neigung, Höhe, Nähe): eine Haltung pro Gedanke.
  - Hüpfer oder neuer Platz: pro Abschnitt oder Thema.
- **Im Gespräch** wechseln Menschen ihre Haltung rund zehnmal häufiger an
  Themengrenzen als mitten im Thema, insgesamt etwa alle 15 Sekunden. Eine
  Trickfigur darf öfter, bis etwa einmal pro Gedanke. (Cassell u. a. 2001;
  [Empf.] für die Trickfigur)

## 3. Der Regie-Durchgang (vor jedem Marker)

Ergebnis ist eine **Regie-Tabelle**. Sie wird der Nutzerin gezeigt, bevor
Marker gesetzt oder Expressions gebaut werden: Sie kennt den Sinn des Textes
am besten und korrigiert Bedeutung schneller als Bewegung.

1. **Text in Gedanken teilen.** Ein Gedanke ist eine Absicht, oft ein bis
   zwei Sätze. Gedankenwechsel markieren.
2. **Absicht als Verb:** Was tut Edy dem Zuschauer gerade an? begrüßen,
   neugierig machen, beruhigen, warnen, begeistern, erklären, einladen.
   (Hooks: Schauspiel ist Tun; Disney: „What should this character do on this
   line—lean forward? Lean back? What is the point here?“)
3. **Haltung pro Gedanke** aus dem Vokabular (§4): aufrichten, vor, zurück,
   kippen, denken, sacken, mitte. Sie bleibt, bis der Gedanke wechselt.
4. **Pro Satz das operative Wort** (eins, höchstens zwei). Entscheiden: Hat es
   ein Bild (Frage, Verneinung, „alle“, Verweis, groß/klein, Freude)? Dann
   die passende Geste. Sonst nur `betonen` oder nur Brauen, oder gar nichts.
   Rund ein Viertel bis zwei Drittel der Fokuswörter bekommen eine
   Kopfbewegung, nicht alle. (Esteve-Gibert u. a. 2017; Shattuck-Hufnagel &
   Ren 2018)
5. **Stille planen:** Am Ende jeder Phrase und in jeder Pause hält Edy die
   Haltung, die Augen leben. Wo erscheint eine Grafik? Dort hält er (die
   Grafik ist der andere Schauspieler) und **schaut sie an**: Blick
   0,5–1 s bevor er das Wort sagt, das sie meint, am Satzende zurück zum
   Zuschauer (`gesicht-und-sprechen.md` §6).
6. **Gesicht pro Gedanke:** Brauen-Ausdruck je Gedanke (Grundausdruck
   freundlich, Sorge nur bei Warnungen), Blinzeln an Gedankenwechseln, Blick
   als eigene Spalte (`gesicht-und-sprechen.md` §6–7).
7. **Rhythmus prüfen:** Abstände ungleich? Groß und klein gemischt? Schnell
   und langsam gemischt? Kein Schema bei der Seite?
8. **Marker-Liste schreiben** (Zeit, Kommentar, ggf. Dauer) für
   `scripts/regie_marker.jsx` oder zum Setzen von Hand; in HTML dieselben
   Einträge als Listen (`html-hyperframes.md` §5).

**Vorlage Regie-Tabelle:**

| Zeit | Text | Gedanke / Absicht | Haltung | Geste (Marker) | Tempo | Blick | Ausdruck (Brauen) | Warum |
|---|---|---|---|---|---|---|---|---|
| 0:00,9 | „… deinem **Koffer** …“ | neugierig machen | vor | `vor 0.7` | 14 f | Zuschauer | freundlich, Brauen leicht runter | vertraulich, zieht heran |
| 0:03,2 | „… diese **Liste** …“ (Tafel erscheint 0:02,0) | zeigen | zeigen l | `zeigen l` | 10 f | ab 0:02,3 zur Tafel, am Satzende zurück | hoch | Zuschauer folgt dem Blick zur Grafik |

## 4. Gestenvokabular: Bedeutung → Geste

Marker-Namen wie im Rig (§10). Tempo = Frames, bis die Geste ankommt.

| Bedeutung im Text | Geste (Marker) | Was Edy tut | Tempo | Beleg |
|---|---|---|---|---|
| Neuer Gedanke, neues Thema | neue Haltung: `aufrichten`, `vor`, `denken`, `kippen`, `mitte` | Haltungswechsel, dann halten | 10–20 | Cassell 2001; Thomas & Johnston Kap. 16 |
| Fokuswort ohne eigenes Bild | `betonen` | weicher Akzent nach oben, kleines Ausholen nach unten, läuft langsam aus | 4 hin | Williams S. 293 f., 310 |
| Nachdruck („muss“, „nie“, „Achtung“) | `hart` | stärker ausholen, zum Extrem schnappen, zurückprallen, mind. 6 f halten | 3 hin | Williams S. 293 f.; Thomas & Johnston Kap. 16 |
| Zustimmung („ja“, „genau“, „richtig“) | `nicken` | kurzes Stauchen der Oberkante, zurück | ca. 12 gesamt | [Auszug] McClave 2000; [Empf.] |
| Verneinung („nein“, „nicht“, „nie“) | `schuetteln` | kleines Hin und Her, nur auf dem Verneinungswort | 5 je Ausschlag | [Auszug] Kendon 2002 |
| Ganzheit („alle“, „jeder“, „die ganze …“) | `fegen l` / `fegen r` | **ein** seitlicher Schwenk über das Wort, kein Schütteln | 12 je Strecke | [Auszug] McClave 2000, 2007 |
| Aufzählung, Alternativen | `kippen l`, dann `kippen r` | jeder Punkt eine eigene Position; bei Wiederholung dieselbe | 10–12 | [Auszug] McClave 2007 |
| Verweis auf etwas im Bild („hier“, „dort“, „diese“) | `zeigen l` / `zeigen r` | Augen zuerst, dann Neigung und kleiner Schritt dorthin, halten | 10 | McClave 2000; Lasseter 1987 |
| Bildhaftes Wort (groß, wächst, schwer, fällt) | `aufrichten`, `sacken`, `huepfen` | die Form spielt das Wort | auf der betonten Silbe | McNeill über Shattuck-Hufnagel & Ren 2018 |
| Frage an den Zuschauer | `kippen` + Brauen hoch | am Phrasenende neigen und **halten** (≥ 12 f in die Pause) | 12 | Brauen: [Auszug]; seitliche Neigung als Fragezeichen ungeprüft (Animationskonvention) |
| Neugier, Vertrauliches, „pass auf“ | `vor` | näher heran, leicht gestaucht, halten | 14 | Dael u. a. 2012 |
| Überraschung, Zweifel, Sorge | `zurueck` (bei Schreck `schnell`) | zurückweichen, leicht gestreckt und weg | 4–8 | Dael u. a. 2012; Thomas & Johnston Kap. 16 |
| Stolz, Erfolg, Begeisterung | `aufrichten` (+ `betonen`) | groß, oben leicht zurück | 10 | [Auszug] Tracy & Robins 2004; Dael u. a. 2012 |
| Freude, Aufbruch („los geht's“) | `huepfen` | Hüpfer mit Ausholen und Landung; selten, pro Abschnitt | ca. 25 gesamt | Lasseter 1987; Dael u. a. 2012 |
| Enttäuschung, „leider“, Müdigkeit | `sacken` (oft `langsam`) | absinken, Brauen runter, länger halten | 20+ | Dael u. a. 2012; Lasseter 1987 |
| Nachdenken („hmm“, „mal sehen“) | `denken` | leicht zusammenziehen und neigen, Brauen zuerst | 20 | Thomas & Johnston Kap. 3 (Timing); Neff |
| Unsicher („vielleicht“, „ich glaube“) | `kippen 0.6 + sacken 0.4 langsam` | seitlich wiegen, etwas sinken, kein harter Akzent | 15–20 | [Auszug] McClave 2000 |
| Plötzliche Erkenntnis | Haltungswechsel mit `schnell` | schneller Wechsel | 4–8 | Thomas & Johnston Kap. 16 |
| Lachen | `lachen` | drei kleine, abnehmende Stöße | ca. 30 gesamt | Dael u. a. 2012 (unterbrochen, hüpfend) |
| Gedehntes Wort („sooo …“) | gleiche Haltung, `1.3 langsam` | Haltung langsam verstärken | Wortlänge | Thomas & Johnston Kap. 16 |
| Satz- oder Gedankenende | keine neue Geste | Haltung halten und nachgeben lassen | 8–16 halten | Hadar u. a. 1983 [Auszug]; Thomas & Johnston Kap. 3 |
| Pause, Grafik erscheint | keine Geste | still; Augen, Blinzeln auf dem Gedankenwechsel | — | Lasseter 1987 |

Gegensätze machen Gesten lesbar: Nach `sacken` wirkt `aufrichten` doppelt,
nach Stille wirkt jede Geste. Nicht jede Zeile braucht eine Geste.

## 5. Wann bewegen, wann still

1. **Nach Gedanken planen, nicht nach Wörtern.** Erst die Gedankenwechsel
   markieren, dann die Haltungen, zuletzt die Akzente.
2. **Große Körperwechsel an Grenzen:** Haltung, Hüpfer, neuer Platz gehören an
   den Anfang eines Gedankens oder Themas. (Cassell 2001)
3. **Ein Akzent pro Phrase,** in langen höchstens zwei. Die übrigen
   Betonungen überspielen oder nur mit Brauen tragen. (Williams S. 311 f.)
4. **Akzentart nach Bedeutung:** weich (`betonen`) läuft weiter, hart
   (`hart`) prallt zurück. Kopfakzente gehen meist nach oben, mit Ausholen
   nach unten; nach unten (`betonen runter`) für schwere oder traurige
   Sätze. (Williams S. 293 f., 310; [Empf.] für „runter“)
5. **Innerhalb eines Gedankens nie zurück in die Mitte.** Gesten verketten,
   die Rückkehr (`mitte` oder Marker-Dauer) erst am Gedankenende. (Kendon;
   Williams S. 314)
6. **Stille am Phrasenende:** Sprecher gehen an Satzgrenzen von Bewegung in
   Ruhe über. Gehaltene Haltung 8–16 f, die Form des letzten Worts bleibt.
   (Hadar 1983 [Auszug]; Thomas & Johnston Kap. 3, 16)
7. **Stille ist nicht tot:** Menschen sind „never still“. Bei Edy kommt das
   Leben aus Augen, Blinzeln und dem Nachgeben in die Haltung, **nicht** aus
   einer Atem- oder Schwebeschleife (Hausstil). Jede Restbewegung ist kleiner
   als jeder Akzent. (Barba bei Neff; [Empf.])
8. **Halten, wenn das Gesicht gelesen werden soll.** Zu viel Körperbewegung
   „made it impossible for the audience to see the expression“. Ausdruck am
   Ende einer Bewegung wechseln, nicht mittendrin. (Thomas & Johnston Kap. 16;
   Williams S. 321)
9. **Erst der Gedanke, dann der Körper:** Brauen und Augen ändern sich zuerst,
   der Körper folgt ein paar Frames später. „There's always a split second of
   'thinking time'.“ (Williams S. 322; Lasseter 1987)
10. **Bild vor Ton:** 2–4 f, bei harten Akzenten 4–5 f. Nie zu spät.
    (Thomas & Johnston Kap. 16; Williams S. 310)
11. **Bedeutungsgeste nur auf dem Fokuswort.** Ein Schlüsselwort an anderer
    Stelle im Satz verdient keine eigene Illustration. (Grotowski bei Neff)
12. **Eine Idee zur Zeit im Bild:** Erscheint eine Grafik, hält Edy oder
    reagiert minimal, so wie in *Luxo Jr.* immer nur eine Figur Wichtiges tut.
    (Lasseter 1987)
13. **Kontrast verstärkt:** Das Auge geht zu dem, was sich bewegt, nachdem es
    still war. Eine Geste gegen die vorherige Haltung setzen.
14. **Klein und formfest:** Eine kleine, starre Figur braucht kleine
    Bewegungen; große wirken albern. Verformung sparsam, kein Flattern.
    (BB-8-Animator [Auszug]; Thomas & Johnston Kap. 16)
15. **Nichts zweimal gleich:** Größe, Tempo und Seite jeder Geste variieren;
    Brauen, Oberkante und Körper um ein paar Frames versetzt. (Lasseter 1987)
16. **Energie folgt der Stimme:** Leise Sätze, kleine Gesten; laute Sätze,
    größere. (Hadar 1983 über Tiede u. a. 2019)
17. **Ein Höhepunkt pro Szene:** alles andere kleiner, langsamer, darauf
    hinführend oder davon lösend. Gefühle wachsen „in spurts and rushes,
    separated by moments of thought“. (Kelly, Tipp 14)
18. **Drei Tempi:** In jeder Szene langsame, mittlere und schnelle
    Bewegungen. Nur schnell ist langweilig, weil der Kontrast fehlt. (Navone)
19. **Ränder ruhig halten:** In den ersten und letzten 6–8 Frames einer
    Einstellung keinen Ausdruckswechsel und keinen schnellen Haltungswechsel;
    das Publikum orientiert sich noch. (Kelly, Tipp 4; Ollie Johnston, Notiz 25)
20. **Augen blinzeln aus einem Grund,** nie nach Zufall („randomblinkitis“).
    (Kelly)

## 6. Timing-Zahlen

| Was | Frames (25 fps) | Quelle |
|---|---|---|
| Akzent vor dem Ton | 3 (hart 4–5, weich 1–2) | Thomas & Johnston Kap. 16 |
| Harte Kopfbewegung vor der Modulation, Mund genau auf dem Ton | 3–4 | Williams S. 310 |
| Blinzeln schließt vor dem Akzent | 3–4 | Thomas & Johnston Kap. 16 |
| Langsame Drift ohne Ausholen beginnt vor dem Akzent | 3–8 | Thomas & Johnston Kap. 16 |
| Haltungswechsel: knapp / freundlich / interessiert / nachdenklich | 10 / 12 / 14–16 / 20 | Timing-Tabelle Thomas & Johnston Kap. 3, auf Zweiern gerechnet [Empf.] |
| Akzent lesbar halten | ≥ 6 | Williams S. 293 (Scan teils unleserlich) |
| Gehaltene Haltung am Phrasenende | 8–16 (mind. 5, sicherer 8) | Thomas & Johnston Kap. 3; Williams S. 293 |
| Disney-Take (großer Akzent) | 16: Ausholen 4, hoch 3, Extrem nur 2 halten, Setzen 8; gelesen wird die gesetzte Pose | Williams S. 286 |
| Warner-Take | 14: runter 6, „Pop“ 1, Setzen 6 | Williams S. 287 |
| Gesten ohne Rückkehr verketten | Abstand unter ca. 1,5 s (37 f) | Neff u. a. 2008 |
| Natürlich wirkender Akzent beginnt vor dem Wort | ca. 520 ms (13 f), Gipfel am Wortanfang; nie nach der betonten Silbe | Dimitrova 2016 und McNeill 1992 über Nirme u. a. 2024 |
| Versatz zwischen Teilen | 1–2 (Brauen, Füße), 2–4 (lose Teile), 4–6 für sichtbares Entzwillingen | Lasseter 1987; Kelly, Tipp 17; Williams S. 290, 325 |
| Schreck: Ausholen / Strecken / Setzen | 4–6 / 2–4 / 8–12 | [Empf.] nach Williams („Takes“) |
| Wahrnehmungsgrenze Bild vor Ton | ca. +45 ms (Ton früher) bis −125 ms (Ton später) | ITU-R BT.1359 [Auszug] |

Bild bis 3 Frames vor dem Ton (120 ms) fällt nicht auf; ein zu spätes Bild
fällt viel früher auf. [Empf.]

## 7. Streuung und Kontrast

- **Gleiche Aktion, anderes Gefühl:** Luxo Jr. hüpft vor und nach dem
  geplatzten Ball verschieden; zwei Figuren tun dasselbe nie gleich.
  (Lasseter 1987)
- **Erst Bedeutung, dann Zufall:** Art und Größe einer Geste wählt die Regie
  (§3, §4). Zufall nimmt nur den Rest an Mechanik: ±10–20 % Größe, ±1 Frame
  Tempo. (Williams, Kelly; [Empf.] für die Zahlen)
- **Größe und Tempo streuen:** Im Rig streut jede Geste um ±20 % (Regler
  „Variation %“), fest pro Marker, also bei jedem Rendern gleich. Mehr als
  ±30 % wirkt zufällig statt lebendig. [Empf.]
- **Kleine Akzente bleiben klein:** Bei Akzenten wirkt die Stärke
  überproportional (0.5 ergibt etwa ein Drittel, 1.5 fast das Doppelte), so
  wie man Wichtiges hart und Nebensächliches kaum betont. (Nach Eiserloh:
  Wirkung steigt nicht linear; [Empf.] für Akzente)
- **Seite nicht hin und her:** Ohne Angabe bleibt die Neigung meist auf der
  bisherigen Seite (etwa 70 %), damit sich ein Gedanke entwickelt. „Good
  animation has an inconsistent rhythm, making it less predictable.“
  (Navone; Williams S. 314; [Empf.] für 70 %)
- **Teile nicht im Gleichschritt:** Im Rig erreicht die Höhe den Gipfel
  zuerst, die Neigung 1 Frame, Nähe und Seitenschritt 2 Frames später; die
  Brauen 2 Frames vorher, rechts 1 Frame nach links. (Kass & Anderson 2008;
  Lasseter 1987)
- **Rhythmus brechen:** Akzente nicht im gleichen Abstand. Liegen Betonungen
  gleichmäßig, ein oder zwei bewusst „mit einer kleinen Kopfbewegung
  vorbeiziehen lassen“. (Kelly, Tipp 14)
- **Kein Zyklus:** Ein fester Akzent, der an jedem Marker neu startet, ist
  ein Zyklus mit wechselnder Länge, und „cycles … look just like what they
  are“. (Williams S. 111)
- **Groß gegen klein, schnell gegen langsam, Bewegung gegen Stille:** pro
  Gedanke eine größere Bewegung, der Rest klein; ein schneller Wechsel wirkt
  erst neben einem langsamen.
- **Kein Twinning:** links und rechts, Brauen und Körper nie im selben Frame.

## 8. Prüfen: vier Tests

1. **Takt-Test:** Ton aus, mitklopfen. Kann man den nächsten Akzent
   vorhersagen (gleicher Abstand, gleiche Größe, Seite im Wechsel), ist es
   mechanisch. [Empf.]
2. **Stummfilm-Test:** Ohne Ton ansehen. Erkennt man, wo gefragt, betont,
   verneint, gefreut wird? Wenn alles gleich aussieht, fehlt die Bedeutung.
   (Chaplin bei Lasseter: Gefühl muss in der Silhouette lesbar sein)
3. **Gleichheits-Test:** Zwei beliebige Gesten nebeneinander: unterscheiden
   sie sich in Art, Größe oder Tempo? [Empf.]
4. **Mitte-Test:** Kehrt Edy nach jedem Akzent in dieselbe Mitte zurück, ist
   es ein Ticken. Innerhalb eines Gedankens bleibt er in der Haltung. [Empf.]

## 9. Durchgearbeitetes Beispiel

Text (8 s): „Weißt du, was mit deinem Koffer passiert, nachdem du ihn
abgegeben hast? Die meisten denken: Er verschwindet einfach. Aber nein! Er
geht auf eine richtige Reise – und ich zeig sie dir.“

**Mechanisch** wäre: ein gleiches Wippen auf Koffer, passiert, abgegeben,
meisten, denken, verschwindet, einfach, nein, richtige, Reise, zeig. Elf
gleiche Zuckungen in acht Sekunden, abwechselnd links und rechts.

**Mit Regie** (Zeiten angenommen):

| Zeit | Text | Gedanke / Absicht | Haltung | Geste (Marker) | Tempo | Gesicht | Warum |
|---|---|---|---|---|---|---|---|
| 0,9 | „… deinem **Kof**fer …“ | neugierig machen | vor | `vor 0.7` | 14 | Blick zum Zuschauer | vertraulich, holt ihn heran |
| 2,3 | „… **ab**gegeben hast?“ | Frage stellen | vor, geneigt | `kippen r 0.8` | 12 | Brauen hoch, halten | Frage am Phrasenende, dann Pause halten |
| 3,2 | (Pause) | — | halten | — (`Blinzeln`) | — | Blinzeln auf Gedankenwechsel | Stille, Gesicht lesbar |
| 3,9 | „Die meisten **den**ken:“ | Irrtum vorführen | denken | `denken` | 20 | Brauen zusammen | neuer Gedanke, neue Haltung |
| 4,8 | „Er ver**schwin**det einfach.“ | Bild: verschwinden | sacken | `sacken 0.7` | 14 | Blick nach unten | Form spielt das Wort |
| 5,2 | (Pause) | — | halten | — | — | Augen | Stille vor dem Widerspruch |
| 5,9 | „Aber **nein**!“ | widersprechen | aufrichten | `aufrichten + schuetteln` | 10 / 5 | Brauen hoch | Kontrast: aus dem Sacken hoch, Schütteln nur auf „nein“ |
| 7,2 | „… richtige **Rei**se …“ | begeistern | aufrichten | `betonen` | 4 | Brauen kurz hoch | ein Akzent, kein neuer Wechsel |
| 8,1 | „… ich **zeig** sie dir.“ | einladen | zeigen | `zeigen r` mit Dauer 1,2 s | 10 | Augen zuerst nach rechts | Verweis zur Grafik; danach löst er sich zur Mitte |

Ergebnis: sechs Bewegungen statt elf, fünf verschiedene Arten, zwei geplante
Stillen. Marker-Liste für `regie_marker.jsx`:

```
0.9   vor 0.7
2.3   kippen r 0.8
3.2   Blinzeln
3.9   denken
4.8   sacken 0.7
5.9   aufrichten + schuetteln
7.2   betonen
8.1   zeigen r   | 1.2
```

## 10. Umsetzung im Rig

- **Marker-Kommentar:** `Geste [l|r] [Stärke] [schnell|langsam] [runter]`,
  mehrere mit `+` (z. B. `vor + kippen l 0.6`). Stärke als Zahl (0.5, 1.5;
  Komma geht auch). Alte Marker `A`/`a` = `betonen 1` / `betonen 0.4`.
  Unbekannte Wörter (`Blinzeln`, `Gedanke`) bewegen den Körper nicht.
- **Marker sitzt auf dem Vokal der betonten Silbe.** Die Geste kommt dort
  „Vorlauf zum Ton Frames“ (Start 3) früher an und beginnt entsprechend
  früher.
- **Haltungen bleiben** bis zur nächsten Haltung. Ein Haltungs-Marker mit
  Dauer (Marker auf die gewünschte Länge ziehen) löst sich am Ende zur
  Mitte. Jede neue Haltung ist vollständig: `sacken` nach `kippen r` richtet
  die Neigung wieder auf; soll beides bleiben, `sacken + kippen r`.
- **Akzente** (`betonen`, `hart`, `nicken`, `schuetteln`, `fegen`, `lachen`,
  `huepfen`) setzen sich auf die Haltung und kommen zurück. `betonen` in
  einer geneigten Haltung neigt etwas tiefer, statt die Seite zu wechseln.
- **Kanäle:** Der Gesten-Kern rechnet auf der Ebene „Steuerung“ die Regler
  „Kanal Neigung“, „Kanal Hoehe“, „Kanal Naehe“, „Kanal X“, „Kanal Y“,
  „Kanal Brauen“. Im Diagrammeditor sieht man so den Ablauf. Zum Feinschliff
  von Hand: Regler auswählen, **Animation > Keyframe-Assistent > Expression
  in Keyframes konvertieren** (Convert Expression to Keyframes), dann Keys
  verschieben.
- **Regler:** „Gesten Staerke %“, „Gesten Tempo %“, „Variation %“,
  „Vorbereitung %“, „Nachgeben %“, „Ueberschwingen %“, „Vorlauf zum Ton
  Frames“, „Weg px“, „Brauen Vorlauf Frames“, „Brauen px“. Startwerte in
  `edy.md` §6.
- **Code:** `assets/gesten_kern_expression.js` (zum Einfügen von Hand),
  `scripts/edy_rig.jsx` (legt alles an), `scripts/regie_marker.jsx` (Marker
  aus einer Liste; gibt vorhandene Marker als Liste aus).

---

Quellen: Thomas & Johnston, *Disney Animation: The Illusion of Life* (1981),
Kap. 2, 3, 16, 17 (Scan archive.org/details/TheIllusionOfLifeDisneyAnimation) ·
Williams, *The Animator's Survival Kit* (Seitenzahlen des Scans
archive.org/details/the-animators-survival-kit) · Lasseter, „Principles of
Traditional Animation Applied to 3D Computer Animation“ (SIGGRAPH 1987) ·
Neff, „Lessons from the Arts“ (cs.ucdavis.edu/~neff/papers/LessonsFromTheArts.pdf;
Stanislavski, Grotowski, Delsarte, Laban, Barba) · Cassell, Nakano, Bickmore,
Sidner & Rich, „Non-Verbal Cues for Discourse Structure“ (MERL TR-2001-24) ·
Dael, Mortillaro & Scherer (2012), *Emotion* 12(5) · Esteve-Gibert u. a.
(2017), *JASA* 141(6) · Shattuck-Hufnagel & Ren (2018), *Front. Psychol.* 9 ·
Tiede, Mooshammer & Goldstein (2019), *Front. Psychol.* 10 (fasst Hadar u. a.
1983 zusammen) · Kendon, *Gesture* (2004), S. 111 f., zitiert bei Haviland,
„Different strokes“ · McClave (2000), *J. Pragmatics* 32 [Auszug]; McClave
u. a. (2007), *Gesture* 7(3) [Auszug] · Hooks, *Acting for Animators*
(Prinzipien nach actingcoachscotland.co.uk) · Interviews: *WALL-E*
(movies.ie), BB-8 (popsci.com), Magic Carpet (Time 1992; keine Quelle zur
Technik der Quasten gefunden) · ITU-R BT.1359 [Auszug] · Kelly, „Tips“ im Animation-Mentor-Newsletter
(newsletters.animationmentor.com, Ausgaben 0106, 0206, 0307, 0609, 0906, 1006,
1205) · Navone, „Rhythm and Texture“ (blog.navone.org, 2009) · Kass &
Anderson, „Animating Oscillatory Motion with Overlap: Wiggly Splines“ (Pixar
Tech Memo 06-06a, 2008) · Neff, Kipp, Albrecht & Seidel, „Gesture Modeling
and Animation Based on a Probabilistic Re-creation of Speaker Style“ (ACM TOG
27(1), 2008) · Ollie Johnston, Vortragsnotizen · Larson, Notizen 1983
(Animation Mentor) · Nirme u. a. (2024), *Front. Psychol.* · Perlin &
Goldberg, „Improv“ (SIGGRAPH 1996). Keith Langos Texte waren nicht
erreichbar.
