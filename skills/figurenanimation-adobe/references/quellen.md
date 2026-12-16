# Quellen, Verlässlichkeit und offene Fragen

Recherche Dezember 2026, Stand der Programme: After Effects 27.0 („2027“,
Nov. 2026), Character Animator 26.0 (Jan. 2026; seit 23.6 nur
Stabilitäts-Updates), Photoshop 2026/2027, Duik Ángela 17.1.21. Jede
Referenzdatei nennt am Ende ihre Quellen; hier steht, wie viel man ihnen
trauen kann und was offen ist.

## Verlässlichkeit

| Stufe | Quelle | Wie verwenden |
|---|---|---|
| 1 | Adobe-Handbücher (helpx.adobe.com), Adobe-Lernseiten (adobe.com/learn), Adobe-Blog, Ankündigungen von Adobe-Mitarbeitern im Forum | gilt, wenn Version passt |
| 1 | Skript- und Expression-Referenz (ae-scripting.docsforadobe.dev, ae-expressions.docsforadobe.dev), Funktionsgeschichte (adobedocs.github.io/after-effects-feature-history) | gilt; Match-Namen von dort |
| 1 | Duik-Dokumentation (duik.org, github.com/RxLaboratory/Duik) | gilt für Ángela 17 |
| 2 | Dan Ebberts (motionscript.com), School of Motion, Okay Samurai, Animation Mentor, Lasseter 1987, Bloop Animation, CG Channel | bewährtes Fachwissen; Zahlen sind Startwerte |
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
   in einer Simulation geprüft, aber noch nicht in AE/PS gelaufen.

## Neu prüfen, wenn …

- eine neue AE- oder Ch-Version erscheint (Funktionsgeschichte und
  Forum-Ankündigungen lesen, Tabelle in `after-effects-grundlagen.md` §1
  ergänzen);
- die Nutzerin eine andere Sprachversion der Programme nutzt (Menünamen);
- ein Skript in echtem AE/PS gelaufen ist (Ergebnis hier und in
  `skripting.md` §10 eintragen).
