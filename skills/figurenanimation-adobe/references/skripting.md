# Skripting: After Effects und Photoshop automatisieren (Windows)

Wenn Claude direkt auf dem PC arbeitet, laufen Arbeitsschritte über Skripte
statt über Klicks. Dieses Dokument sagt, was geht, was nicht geht und wie man
es sicher macht. Stand Dez. 2026.

## Inhalt
1. Was womit automatisierbar ist
2. After-Effects-Skripte starten
3. Sprache und Fallen (ExtendScript = ES3)
4. Bausteine für Rigs
5. Puppet-Pins: was ein Skript kann und was nicht
6. Audio in Keyframes per Skript
7. Expression-Engine und Leistung
8. Photoshop-Skripte
9. Arbeitsregeln
10. Mitgelieferte Skripte

---

## 1. Was womit automatisierbar ist

| Programm | Automatisierung | Bemerkung |
|---|---|---|
| After Effects | **ExtendScript (.jsx)** | UXP-Plugins erst Beta (27.1, Nov. 2026); UXP-Skripte frühestens nach NAB 2027. .jsx läuft ohne Enddatum weiter |
| Photoshop | ExtendScript (.jsx) **und** UXP-Skripte (.psjs) | „Keine Pläne, ExtendScript zu entfernen“ (Adobe, Seite von 2022) |
| Character Animator | **gar nicht** | keine Skript-Schnittstelle, kein SDK; Automatisieren nur davor (PSD) und danach (AE) |

## 2. After-Effects-Skripte starten

- **Kommandozeile** (AE läuft schon):
  ```bat
  "C:\Program Files\Adobe\Adobe After Effects 2027\Support Files\AfterFX.exe" -r "C:\Pfad\skript.jsx"
  ```
  `-r` startet **keine** neue Instanz, sondern führt das Skript in der
  offenen aus. Pfad-Muster `…\Adobe After Effects <Jahr>\Support Files\
  AfterFX.exe` (für 2026 belegt). Pfad nicht raten:
  `where /r "C:\Program Files\Adobe" AfterFX.exe`.
- **Anführungszeichen sind launisch:** In cmd brauchte ein Pfad mit
  Leerzeichen Anführungszeichen, über Python `os.system()` ging es nur ohne.
  Schließt sich AE sofort, Anführungszeichen um den Skriptpfad weglassen.
- **`-r` gibt nichts an die Konsole zurück.** Ergebnisse schreibt das Skript
  in eine Datei (Log neben dem Skript), die Shell wartet darauf.
- `-s "code"` führt Code direkt aus; damit lässt sich AE auch starten und ein
  Projekt öffnen. Einen offiziellen Headless-Modus gibt es nicht (aerender
  rendert nur).
- **Voreinstellung „Skripten erlauben, Dateien zu schreiben und auf das
  Netzwerk zuzugreifen“:** seit 2019 unter **Bearbeiten > Voreinstellungen >
  Skripterstellung und Expressions** (das Scripting Guide sagt noch
  „Allgemein“). Ohne sie kann das Skript kein Log schreiben. Bei
  geschlossenem AE in `%APPDATA%\Adobe\After Effects\<Version>\Adobe After
  Effects <Version> Prefs.txt`, Abschnitt `["Main Pref Section v2"]`:
  `"Pref_SCRIPTING_FILE_NETWORK_SECURITY" = "1"` (nur mit Zustimmung ändern).
- **Menü:** Datei > Skripten > Skriptdatei ausführen. Skripte in
  `Scripts\ScriptUI Panels` erscheinen unten im Fenster-Menü (Benutzerordner:
  `%APPDATA%\Adobe\After Effects\<Version>\Scripts\ScriptUI Panels`).
- Debuggen: VS Code mit „ExtendScript Debugger“ (ESTK ist tot).

## 3. Sprache und Fallen (ExtendScript = ES3)

- **ECMAScript 3:** kein `let`/`const`, keine Pfeilfunktionen, kein
  `forEach`, kein natives `JSON`. Dateien UTF-8.
- **Match-Namen statt Anzeigenamen** (sprachunabhängig, wichtig bei deutschem
  AE):

  | Eigenschaft | Match-Name |
  |---|---|
  | Transformieren-Gruppe | `ADBE Transform Group` |
  | Ankerpunkt | `ADBE Anchor Point` |
  | Position | `ADBE Position` |
  | Skalierung | `ADBE Scale` |
  | Drehung | `ADBE Rotate Z` |
  | Deckkraft | `ADBE Opacity` |
  | Effekte | `ADBE Effect Parade` |
  | Zeitverzerrung | `ADBE Time Remapping` |
  | Marker | `ADBE Marker` |
  | Schieberegler/Winkel/Kontrollkästchen/Punkt/Dropdown | `ADBE Slider Control`, `ADBE Angle Control`, `ADBE Checkbox Control`, `ADBE Point Control`, `ADBE Dropdown Control` |
  | Verformer | `CC Bend It`, `CC Bender`, `ADBE Bulge`, `ADBE MESH WARP`, `ADBE BEZMESH`, `ADBE Geometry2` (Transformieren) |
  | Puppet | `ADBE FreePin3` |

- **`addProperty()` macht alle vorher geholten Verweise auf die
  Effektgruppe ungültig.** Nach jedem Hinzufügen Namen/Wert sofort setzen oder
  `propertyIndex` merken und neu holen.
- Effekte lassen sich umbenennen, der innere Regler („Schieberegler“) nicht.
  In Expressions daher `effect("Name")(1)`.
- `app.project.activeItem` ist `null`, wenn nichts oder mehreres aktiv ist →
  immer `instanceof CompItem` prüfen. `comp.selectedLayers` ist **0-basiert**,
  `comp.layer(i)` **1-basiert**.

## 4. Bausteine für Rigs

```js
app.beginUndoGroup("Rig");                       // ein Schritt rückgängig
var comp = app.project.activeItem;
if (!(comp instanceof CompItem)) throw new Error("Komposition öffnen");
var ctrl = comp.layers.addNull(comp.duration);   // wie Ebene > Neu > Nullobjekt
ctrl.name = "Steuerung";
var fx = ctrl.property("ADBE Effect Parade");
var s = fx.addProperty("ADBE Slider Control");
s.name = "Stauchen %";
s.property(1).setValue(0);                       // sofort, vor dem nächsten addProperty
var body = comp.layer("Edy Körper");
var sc = body.property("ADBE Transform Group").property("ADBE Scale");
if (sc.canSetExpression) {
  sc.expression = '[value[0], value[1]]';
  if (sc.expressionError) { /* Fehler protokollieren */ }
}
app.endUndoGroup();
```

- **Elternschaft:** `layer.parent = p` rechnet einen Ausgleich (kein Sprung);
  `layer.setParentWithJump(p)` behält Rohwerte (springt).
- **Keys:** `setValueAtTime(t, v)`; `setValuesAtTimes([t…], [v…])`;
  `setInterpolationTypeAtKey(i, KeyframeInterpolationType.HOLD)`;
  Easing: `new KeyframeEase(geschw, einfluss)` (Einfluss 0,1–100), je
  Dimension ein Objekt (Skalierung: 3, Position räumlich: 1):
  ```js
  var e = new KeyframeEase(0, 75);
  rot.setTemporalEaseAtKey(2, [e], [e]);
  ```
  `setValue()` wirft einen Fehler, wenn die Eigenschaft schon Keys hat.
- **Zeitverzerrung:** `layer.canSetTimeRemapEnabled`, `layer.timeRemapEnabled
  = true`, dann `layer.property("ADBE Time Remapping")`. Beim Einschalten
  entstehen Keys an In- und Out-Punkt.
- **PSD importieren als Komposition mit Ebenengrößen:**
  ```js
  var io = new ImportOptions(new File("C:\\Pfad\\edy.psd"));
  if (io.canImportAs(ImportAsType.COMP_CROPPED_LAYERS)) io.importAs = ImportAsType.COMP_CROPPED_LAYERS;
  var item = app.project.importFile(io);   // Ergebnis mit instanceof CompItem prüfen
  ```
- **Ankerpunkt verschieben ohne Springen:** Rechteck mit
  `layer.sourceRectAtTime(t, false)` holen, neuen Anker berechnen, Position
  um die Differenz × Skalierung ausgleichen (nur bei Drehung 0 und ohne Keys
  auf Anker/Position; sonst der Nutzerin überlassen).

## 5. Puppet-Pins: was ein Skript kann und was nicht

- **Skripte können den Puppet-Effekt hinzufügen, aber keine funktionierenden
  Pins anlegen.** Per `addProperty("ADBE FreePin3 PosPin Atom")` angelegte
  Pins sind grau und wirkungslos (Konsens 2013–2025, Expertenantwort 2023).
- **Arbeitsteilung:** Die Nutzerin setzt die Pins mit der Maus, das Skript
  findet sie und verdrahtet sie (Expressions, Nullobjekte). Oder seit 25.2
  eingebaut: Pin auswählen > Ebene > Erstellen > Null-Steuerungen für
  Positionspunkte.
- Hierarchie: `ADBE FreePin3` › `ADBE FreePin3 ARAP Group` › `ADBE FreePin3
  Mesh Group` › `ADBE FreePin3 Mesh Atom` („Mesh 1“) › `ADBE FreePin3 PosPins`
  › `ADBE FreePin3 PosPin Atom` („Puppet Pin n“) › Position. „Mesh 1“ findet
  man zuverlässig nur per rekursivem Durchlauf.
- Expression-Pfad zu einem Pin (Ebenenraum):
  `thisComp.layer("L").effect("Puppet").arap.mesh("Mesh 1").deform("Puppet Pin 1").position`
  (bei deutschem AE heißen Effekt und Pins anders → im Programm per
  Pick-Whip erzeugen lassen).

## 6. Audio in Keyframes per Skript

Nur als Versuch, mit Rückfall auf Handarbeit:
```js
comp.openInViewer();                                   // Komp braucht Fokus
for (var i = 1; i <= comp.numLayers; i++) comp.layer(i).selected = false;
tonEbene.selected = true;
var id = app.findMenuCommandId("Convert Audio to Keyframes");
if (!id) id = app.findMenuCommandId("Audio in Keyframes konvertieren");
if (id) app.executeCommand(id); else throw new Error("Menübefehl nicht gefunden");
```
Die Menü-ID ändert sich je Version (5014 … 5028, 2057): nie fest eintragen.

## 7. Expression-Engine und Leistung

- Per Skript: `app.project.expressionEngine = "javascript-1.0";`
  (`"extendscript"` = Legacy). JavaScript-Engine (ES2018) laut Adobe bis zu
  5× schneller. Einzeiliges `if/else` ohne Klammern bricht dort → immer
  Klammern.
- `posterizeTime()` wird seit 17.0 einmal pro Komp berechnet; konstante
  Expressions erkennt AE selbst.
- Schleifen über vergangene Frames (`valueAtTime` in Schleifen) werden mit
  Komp-Länge teurer. Lange Verweisketten zwischen Ebenen vermeiden: ein
  Steuer-Null für alle.
- `nextKey()`/`previousKey()` (26.0) nur in der JavaScript-Engine.

## 8. Photoshop-Skripte

- **ExtendScript (.jsx)** läuft weiter. Gruppe anlegen und verschieben:
  ```js
  var g = doc.layerSets.add(); g.name = "Mouth";
  ebene.move(g, ElementPlacement.INSIDE);
  ```
  Beim Verschieben ändern sich Indizes → nicht per Index-Schleife
  verschieben; gesperrte und Hintergrundebenen werfen Fehler.
- **UXP (.psjs):** Datei > Skripten > Durchsuchen; Änderungen nur in
  `core.executeAsModal(...)`; `doc.createLayerGroup({name, fromLayers})`,
  `layer.move(ziel, constants.ElementPlacement.PLACEINSIDE)`, `batchPlay`
  (Deskriptoren über „Als JavaScript kopieren“ im Aktionen-Bedienfeld,
  Entwicklermodus).
- **Starten von der Kommandozeile:**
  `"C:\Program Files\Adobe\Adobe Photoshop <Jahr>\Photoshop.exe" "C:\Pfad\skript.jsx"`
  (Windows-Backslashes). Warnung „Nur Skripte aus vertrauenswürdigen
  Quellen“: Skripte im Ordner `Presets\Scripts` gelten als vertrauenswürdig;
  `WarnRunningScripts 0` in `PSUserConfig.txt` schaltet sie ab (nur mit
  Zustimmung).
- **Windows-COM:** `Photoshop.Application` mit `DoJavaScript` (z. B. aus
  Python/PowerShell) steuert die offene Instanz. After Effects hat kein COM.

## 9. Arbeitsregeln

1. **Vorher sichern:** Projekt/PSD als Kopie speichern (Versionsnummer im
   Namen), dann skripten. Jeder Lauf in **einer** Rückgängig-Gruppe.
2. **Erst lesen, dann schreiben:** Komposition, Ebenennamen, vorhandene
   Expressions und Keys auslesen und ins Log schreiben, bevor etwas geändert
   wird. Nie bestehende Expressions oder Keys ungefragt überschreiben.
3. **Match-Namen**, Effekte erst anlegen, dann per gespeichertem Index holen.
4. Nach jedem `expression = …` `expressionError` prüfen und loggen.
5. Puppet-Pins setzt der Mensch; das Skript verdrahtet.
6. Menübefehle (Audio in Keyframes) nur als Versuch; bei Fehlschlag um den
   Klick bitten.
7. Ergebnis immer ansehen (Vorschau oder gerenderte Probe), nicht nur das Log.

## 10. Mitgelieferte Skripte (`scripts/`)

| Skript | Programm | Was es tut |
|---|---|---|
| `edy_rig.jsx` | AE | Steuer-Null mit Reglern und sechs Kanal-Reglern mit dem **Gesten-Kern** (liest Gesten-Marker wie `kippen r`, `denken`, `betonen`); Ankerpunkt des Körpers an die Unterkante; Skalierung (Stauchen mit Volumenerhalt, Nähe), Drehung und Position lesen die Kanäle; Brauen-Position aus „Kanal Brauen“ (führt den Körper), Bart hängt dem Ansatz in der Szene nach (Punkt-Steuerung „Bart Schwung“, misst über die Unterkompositionen hinweg mit `toComp`); Kiefer: Mund-Ebene mit Zeitverzerrung bekommt „Mund Werte“ (Kiefer, Schnurrbart hoch, breit je Visem), der Bart wird bei offenen Vokalen länger, die Ebene „Schnurrbart“ hebt sich und drückt bei M/B/P; stellt beim Umstieg vom alten Rig „Vorbereitung %“ von 50 auf 30 und „Bart Zug Grad pro px“ von 0,05 auf 0,2; schreibt ein Log |
| `regie_marker.jsx` | AE | `MODUS = "einlesen"`: liest `regie.txt` (Zeilen `Zeit Kommentar \| Dauer`, Zeit als Sekunden, m:ss.xx, mm:ss:ff oder h:mm:ss:ff) und setzt Kompositionsmarker; warnt bei Zeiten nach dem Kompositionsende. `MODUS = "ausgeben"`: schreibt die vorhandenen Marker als Liste `regie_aus_ae.txt` |
| `mund_komposition.jsx` | AE | ordnet in der geöffneten Mund-Komposition die Visem-Ebenen im Character-Animator-Raster an (1 s je Visem, umstellbar auf Frames) |
| `mundformen.py` | Python 3 (ohne Zusatzpakete) | macht aus Wortzeiten (TSV `Start Ende Wort` oder JSON, etwa aus einem lokalen Transkript) eine Liste von Mundformen A–H/X mit Kiefer- und Schnurrbartwerten; Deutsch oder Englisch, Mund 1 Frame vor dem Ton, Mindesthaltezeit 2 Frames, Ruhe-Mund nach Pausen. Ausgabe JSON für HTML/HyperFrames oder TSV. Ersatz, wenn Rhubarb Lip Sync nicht verfügbar ist (`html-hyperframes.md`) |
| `abnahme_messen.py` | Python 3 mit numpy und Pillow, ffmpeg | misst am fertigen Video, ob das Spiel sichtbar ist: Lip-Sync-Versatz, Mund in Pausen, Mund je Laut (mit Lautliste aus Rhubarb oder `mundformen.py`), Kiefer und Schnurrbart im Verhältnis zur Mundöffnung, Blick in Augendurchmessern, Hinwendung des Körpers, Augen, Brauen in Brauendicken, Stillstand; verfolgt die Figur über Schnitte und Zooms; schreibt Bericht, Belegbild in Handygröße und die Spur je Frame (`abnahme-messen.md`) |
| `ps_ebenen_pruefen.jsx` | PS | listet den Ebenenbaum und meldet fehlende/falsch geschriebene Character-Animator-Namen, „+“-Fehler, ausgeblendete Ebenen, Smart Objects in Rig-Teilen |

Die vier `.jsx`-Skripte sind gegen die dokumentierte API geschrieben und so weit geprüft,
wie es ohne Adobe-Programme geht: Syntax als ES3, Probelauf gegen ein
nachgebautes AE-/PS-Objektmodell, die erzeugten Expressions mit Zahlen
durchgerechnet (Haltungen bleiben, Akzente kehren zur Haltung zurück, Fläche
konstant, keine Sprünge bei dicht liegenden Gesten, Umlaute in Markern).
Kiefer und Schnurrbart sind mit einer Visem-Folge durchgerechnet (Bart länger bei „Aa“, Schnurrbart drückt bei M, in Pausen Ruhe). `mundformen.py` lief hier mit echten Wortzeiten eines 46-s-Videos (259 Formen, kürzeste 2 Frames). `abnahme_messen.py` lief an einem echten 720p-Film und an einer Gegenprobe (Ergebnis in `abnahme-messen.md` §7). **In echtem AE/PS sind die `.jsx`-Skripte noch nicht gelaufen:** Beim ersten Einsatz an
einer Kopie testen, das Log lesen und das Ergebnis in der Vorschau ansehen.

**Gesten-Kern an zwei Stellen:** `edy_rig.jsx` enthält den Kern als
Zeichenkette `KERN` (mit Platzhaltern `__KANAL__`, `__STEUERUNG__`,
`__VORLAUF__`), `assets/gesten_kern_expression.js` denselben Kern zum
Einfügen von Hand. Wer den Kern ändert, ändert beide Stellen gleich.

Einstellungen stehen jeweils oben im Skript: `UEBERSCHREIBEN`,
`ANKER_SETZEN`, `BRAUEN`, `MELDUNG` (edy_rig), `MODUS` (regie_marker), `EINHEIT` = "Sekunde"/"Frame"
(mund_komposition), `MELDUNG` (alle; `false` für Läufe per Kommandozeile).

---

Quellen: ae-scripting.docsforadobe.dev (Overview, Application, Project,
CompItem, LayerCollection, Layer, AVLayer, Property, PropertyGroup,
KeyframeEase, ImportOptions, Preferences, Match-Namen, Changelog) ·
ae-expressions.docsforadobe.dev · community.adobe.com (Kommandozeile,
Voreinstellung Skriptzugriff, Menübefehl-IDs, Puppet-Pins per Skript,
Headless-Wunsch, Photoshop-Kommandozeile, WarnRunningScripts, Ch-Skripting-
Wunsch, AE-2027-Ankündigung) · forums.creativeclouddeveloper.com (UXP in AE) ·
developer.adobe.com (UXP Migration Center, Photoshop UXP, batchPlay,
executeAsModal, Legacy-Erweiterbarkeit) · hyperbrew.co (Command-IDs) ·
creativecow.net · github.com/loonghao/photoshop-python-api.
