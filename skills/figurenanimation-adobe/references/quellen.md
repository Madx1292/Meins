# Quellen, Verlässlichkeit und offene Fragen

Recherche Dezember 2026, Stand der Programme: After Effects 27.0 („2027“,
Nov. 2026), Character Animator 26.0 (Jan. 2026; seit 23.6 nur
Stabilitäts-Updates), Photoshop 2026/2027, Duik Ángela 17.1.21,
HyperFrames-Kommandozeile 0.10.46 mit GSAP 3.14.2, Rhubarb Lip Sync 1.14.0. Jede
Referenzdatei nennt am Ende ihre Quellen; hier steht, wie viel man ihnen
trauen kann und was offen ist.

## Verlässlichkeit

| Stufe | Quelle | Wie verwenden |
|---|---|---|
| 1 | Adobe-Handbücher (helpx.adobe.com), Adobe-Lernseiten (adobe.com/learn), Adobe-Blog, Ankündigungen von Adobe-Mitarbeitern im Forum | gilt, wenn Version passt |
| 1 | Skript- und Expression-Referenz (ae-scripting.docsforadobe.dev, ae-expressions.docsforadobe.dev), Funktionsgeschichte (adobedocs.github.io/after-effects-feature-history) | gilt; Match-Namen von dort |
| 1 | Duik-Dokumentation (duik.org, github.com/RxLaboratory/Duik) | gilt für Ángela 17 |
| 2 | Dan Ebberts (motionscript.com), School of Motion, Okay Samurai, Animation Mentor, Lasseter 1987, Bloop Animation, CG Channel | bewährtes Fachwissen; Zahlen sind Startwerte |
| 2 | Animationsliteratur (Thomas & Johnston, Williams, Hooks) und Fachaufsätze zu Gesten und Sprache (Kendon, McClave, Cassell u. a., Neff u. a.) | Regeln fürs Schauspiel; Zahlen aus Messungen an Menschen, für einen Koffer übertragen [Empf.] |
| 3 | Forumsbeiträge, Erfahrungsberichte, Zweitquellen | Hinweis, kein Beweis; im Text als „laut Forum“ oder „ungeprüft“ markiert |

**Wichtig:** helpx.adobe.com hat die Recherche-Zugriffe gesperrt (403).
Inhalte aus den Handbüchern stammen deshalb aus Suchauszügen und
Zweitquellen und sind in den Dateien entsprechend markiert. Wo es auf den
genauen Wortlaut ankommt, die Handbuchseite selbst öffnen.

## Hauptquellen nach Gebiet

- **Character Animator:** Handbuch (behaviors, prepare-artwork,
  attachment-and-handles, keyframes, export), adobe.com/learn (Gesicht,
  Körper, Augen/Brauen, Physik, Aufnahme, Trigger, Mundformen),
  Feature-Focus-Beiträge (Speech-Aware Animation, Lip Sync, Transkript,
  Auto-swap), Okay Samurai (Vorlagen-PSDs direkt gelesen).
- **Lip Sync nach AE:** Handbuch „Export“ (Suchauszug), Forum
  (Viseme-Reihenfolge, Fehler 2023), Detailed Changes Okt. 2017.
- **After Effects:** Handbuch (Vorkomponieren, Zeitverzerrung,
  Interpolation, Bewegungsunschärfe, Marker), Ankündigungen 26.0–27.0,
  School of Motion (Graph Editor, Unschärfe, Kürzel), Pro Video Coalition.
- **Verformung und Rig:** Puppet-Handbuch (Suchauszug), Adobe-Blog
  2018 (Advanced Puppet Engine), Forum (Null-Steuerungen 25.2), Duik-Doku,
  School of Motion (Rigging-Werkzeuge).
- **Expressions:** Ebberts (Squash and Stretch, Bounce and Overshoot,
  Elastic, Follow the Leader, Audio, Marker-Sync), Expression-Referenz,
  School of Motion, animoplex (Inertial Bounce).
- **Schauspiel:** Lasseter 1987, Animation Mentor Newsletter, CG Channel
  2024, Bloop Animation (Blinzeln), Pluralsight/RMCAD (Lip Sync).
- **Regie und Gespür** (`regie-und-gespuer.md`): Thomas & Johnston, *The
  Illusion of Life* (Phrasing, „Golden Touch“); Williams, *The Animator's
  Survival Kit* (Akzente, „Mickey Mousing“); Kelly und Larson im
  Animation-Mentor-Newsletter (Spacing, Haltungen); Navone, „Rhythm and
  Texture“; Kass & Anderson, Pixar 2008 (Phasenversatz statt Gleichtakt);
  Neff u. a. 2008 (Gesten verketten statt einzeln); Kendon 2004 und McClave
  2000 (Kopfbewegungen beim Sprechen); Cassell u. a. 2001
  (Haltungswechsel an Themengrenzen); Dael u. a. 2012 (Körperausdruck von
  Gefühlen); Esteve-Gibert u. a. 2017, Shattuck-Hufnagel & Ren 2018, Tiede
  u. a. 2019 (Geste vor der Silbe); Nirme u. a. 2024; Perlin & Goldberg 1996
  (gesteuerter Zufall); Hooks, *Acting for Animators*; Interviews zu
  WALL-E und BB-8 (Figuren ohne Gesicht oder Hände).
- **Gesicht beim Sprechen** (`gesicht-und-sprechen.md`):
  - Mundformen und Timing: Rhubarb Lip Sync (README und Quelltext
    `timingOptimization.cpp`, `pauseAnimation.cpp`, `animationRules.cpp`,
    `tweening.cpp`, github.com/DanielSWolf/rhubarb-lip-sync); Edwards u. a.
    2016, *JALI* (SIGGRAPH; Kiefer und Lippen als zwei Achsen); Adobe
    „Lip sync mouth shapes“ (Character Animator); Escape Studios (2022,
    Mund vor dem Ton); Pluralsight (2013); Figma Resource Library;
    Toon Boom Learn [S].
  - Bart: fxguide 2012 zu *The Lorax* (Schnurrbart als Lippen); Adobe-Forum
    (Schnurrbart ohne Mund, Kinnbart mit Kiefer) [Forum].
  - Augen: Bloop Animation (Blinzeln, Augen-Sprünge); AnimSchool (Augen);
    Trutoiu u. a. 2011 (Blinzelprofil, Disney Research); Evinger u. a. 1994
    (Blinzeln bei großen Blicksprüngen) [S]; Griffin & Bock 2000 und
    Hanna & Brennan 2007 (Blick geht dem Wort voraus, ca. 900 ms) [S];
    Ho, Foulsham & Kingstone 2015 (Blick beim Sprechen und Zuhören);
    Doherty-Sneddon & Phelps 2005 (Wegschauen beim Nachdenken) [S].
  - Brauen und Versatz: Flecha-García 2006 (Brauen im Dialog); AnimSchool
    (Brauen); FACS-Referenz (AU1/AU2/AU4) [S]; Shawn Kelly im
    Animation-Mentor-Newsletter; Polish Notes nach Keith Lango
    (Zweitquelle); CG Channel 2024.
  - Bücher, nicht eingesehen: Williams, *The Animator's Survival Kit*
    (Dialog); Blair, *Cartoon Animation*; Hooks, *Acting for Animators*.
- **HTML/HyperFrames** (`html-hyperframes.md`): hyperframes.heygen.com
  (Kompositionen, Datenattribute, Determinismus, GSAP, Lint-Regeln,
  Kommandozeile, Rendern, Bewegungsunschärfe, Ton), Skill und Quelltext im
  Repository github.com/heygen-com/hyperframes (u. a.
  `references/types/character.md`, GSAP-Adapter, Whisper-Normalisierung),
  Registry; gsap.com (CSS-Plugin, `timeline.set`, SteppedEase); Rhubarb
  README, Release 1.14.0 und `PhoneticRecognizer.cpp`. Hier selbst getestet:
  Kommandozeile 0.10.46 (`lint`, `render`), Rhubarb 1.14.0 unter Linux.
- **Photoshop:** adobe.com/learn (Character Animator), Okay Samurai,
  Photoshop Training Channel, PHLEARN, Forum (Ebenenstile, Smart Objects).
- **Skripting:** Skript-Referenz, Forum (Kommandozeile, Voreinstellung,
  Menü-IDs, Puppet-Pins per Skript), Adobe Developer (UXP, batchPlay).

## Offene Fragen und Widersprüche

1. **Copy Visemes for After Effects: Sekunden oder Frames?** Handbuch
   (korrigiert Feb. 2023): je Visem eine Sekunde. Forum 2019: Frames. →
   Beim ersten Einfügen die Key-Werte ansehen (`ch-nach-ae.md`).
2. **AE 27.0 ↔ Character Animator:** laut Forum keine Verbindung (Dynamic
   Link); Umweg AE 26.5 + Ch 26.0 oder über Render. Copy/Paste der Viseme ist
   davon vermutlich nicht betroffen (ungeprüft).
3. **Speech-Aware Animation ruckelt** seit Ch 23.0; ob 25/26 behoben, offen.
4. **Puppet-Bewegungsunschärfe** mit halber Probenzahl: Hinweis aus
   Zweitquelle, ungeprüft.
5. **Ebenenstile auf Ebenen** beim Import in Ch/AE: Verhalten uneinheitlich
   beschrieben → einrechnen oder in Smart Object packen.
6. **Preise** von Kaufwerkzeugen: ungeprüft, vor Empfehlung nachsehen.
7. Einzelne Animation-Mentor-Tipps nur als Suchausschnitt gesehen
   (in `schauspiel-und-timing.md` markiert).
8. **Mitgelieferte Skripte:** gegen die dokumentierte API geschrieben und
   in einer Simulation geprüft, aber noch nicht in AE/PS gelaufen. Das gilt
   auch für den Gesten-Kern und `regie_marker.jsx`.
9. **Gesten-Zahlen** (Vorlauf 3 f, Haltungswechsel 10–20 f, ein Akzent pro
   Satz, ca. 25 % der Fokuswörter mit Kopfgeste) stammen aus Animationslehre
   und Messungen an Menschen. Für einen Koffer übertragen, also Startwerte.
   Ob eine Kopfneigung bei Fragen typisch ist, war in den Quellen nicht
   eindeutig belegt.
10. **Keith Lango** (oft zitiert zu Haltung und Gestik) war nicht
    erreichbar; nichts aus seinen Texten direkt übernommen. Die „Polish
    Notes“ in `gesicht-und-sprechen.md` sind eine Zweitquelle nach ihm.
11. **Rhubarb auf Deutsch:** Für andere Sprachen als Englisch gibt es nur
    den lautbasierten Erkenner (`-r phonetic`), der den Text ignoriert. Wie
    gut er deutsche Sprache trifft, ist nicht gemessen. An englischem Ton,
    gemessen gegen den englischen Erkenner: Der lautbasierte traf 80 % der
    M/B/P-Schlüsse, `mundformen.py` aus Wortzeiten 87 %.
12. **Mund-Vorlauf im HTML-Weg:** 1 Frame als Startwert (Handbuch-Lehre
    1–2 Frames); ob im fertigen Render 2 besser wirken, am echten Clip
    prüfen.
13. **HTML-Vorlage** (`assets/hyperframes_figur.html`): mit Platzhalter-
    Ebenen geprüft und gerendert, noch nicht mit den Ebenen einer echten
    Figur. Lage von Bartansatz, Augen und Brauen muss je Figur eingetragen
    werden.
14. **Bart- und Schnurrbartwerte je Mundform** (`gesicht-und-sprechen.md`
    §5) sind eigene Ableitung [A] aus JALI und dem Lorax-Beispiel, keine
    gemessenen Werte. Am Clip nachstellen.
15. **Hausstil gegen HyperFrames-Leitfaden:** Der Figuren-Leitfaden von
    HyperFrames empfiehlt eine Atem-Schleife im Leerlauf; dieser Skill
    bleibt bei „keine sichtbare Dauerschleife“ (Kernprinzip 7).
16. **Grenzwerte der Abnahme-Messung** (`abnahme-messen.md` §2): begründet
    und an einer Figur kalibriert (ein zu steifer Film fällt durch, eine
    Gegenprobe besteht), nicht an vielen Figuren bestätigt. Bei der zweiten
    und dritten Figur prüfen, ob Urteil der Messung und Urteil der Nutzerin
    übereinstimmen, und die Werte dann hier festhalten.
17. **Mundmessung mit `mundformen.py` als Lautliste:** Taugt nur, wenn der
    Mund auch nach dieser Liste animiert wurde; gegen einen nach Rhubarb
    animierten Clip trifft sie zu wenig (Mund fällt fälschlich durch).

## Neu prüfen, wenn …

- eine neue AE- oder Ch-Version erscheint (Funktionsgeschichte und
  Forum-Ankündigungen lesen, Tabelle in `after-effects-grundlagen.md` §1
  ergänzen);
- die Nutzerin eine andere Sprachversion der Programme nutzt (Menünamen);
- ein Skript in echtem AE/PS gelaufen ist (Ergebnis hier und in
  `skripting.md` §10 eintragen);
- eine neue HyperFrames-Version erscheint (Determinismus-Regeln,
  Lint-Regeln und Kommandozeile in `html-hyperframes.md` §6–7 abgleichen);
- die HTML-Vorlage zum ersten Mal mit echten Ebenen gelaufen ist;
- die Abnahme-Messung an einer weiteren Figur gelaufen ist (Grenzwerte
  gegen das Urteil der Nutzerin abgleichen, `abnahme-messen.md` §7).
