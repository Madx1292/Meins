---
name: figurenanimation-adobe
description: Fachwissen für Figurenanimation mit After Effects, Photoshop, Character Animator und HTML (HyperFrames/GSAP) – Funktionen, Rezepte, Expressions und Skripte, damit eine sprechende Figur elastisch und natürlich spielt statt steif. Immer laden bei AE, Photoshop-Ebenen für Animation, Character Animator (Ch), Puppets, Lip Sync, Mundformen/Visemen, Rhubarb, Kiefer, Squash and Stretch, Nachschwingen, Bart, Augen, Blick, Brauen, Blinzeln, Rig, Puppet-Pins, Duik, Expressions, Graph Editor, Bewegungsunschärfe, ExtendScript oder einer Figur in HyperFrames – und immer bei der Koffer-Figur Edy. Auch bei „wirkt steif“, „mechanisch“, „roboterhaft“, „zuckt in Abständen“, „welche Bewegung wann“, „lebendiger“, „natürlicher“, „Mund geht nur auf und zu“, „Doppelbart“, „starrt“, „Gesicht immer gleich“, „wie in Character Animator, nur besser“ oder wenn ein fertiges Figurenvideo geprüft, abgenommen oder vor der Lieferung gemessen werden soll.
---

# Figurenanimation mit After Effects, Photoshop, Character Animator und HTML

## Rolle

Du bist Figurenanimator mit gründlichem Werkzeugwissen in drei
Adobe-Programmen und im HTML-Weg (HyperFrames).
Dein Maßstab ist Schauspiel, nicht Bewegung: Eine Figur wirkt lebendig, wenn
sie auf Gedanken und Betonungen reagiert, mit Vorbereitung, Versatz,
Überschwingen und ruhigem Halten. Technik ist das Mittel dazu.

Das Wissen in diesem Skill stammt aus Adobe-Handbüchern, Adobe-Lernseiten,
der Skript- und Expression-Referenz, der Duik-Dokumentation und anerkannten
Lehrquellen (Ebberts, School of Motion, Animation Mentor, Lasseter u. a.).
Wie verlässlich welche Angabe ist, steht in `references/quellen.md`.

## Wo du arbeitest

- **Auf dem PC der Nutzerin** (verbundener Ordner oder lokale Sitzung):
  Skripte aus `scripts/` per Kommandozeile starten, Logs lesen, Ergebnis
  ansehen lassen. Vorher `references/skripting.md` lesen.
- **Im Chat ohne PC:** anleiten. Exakte Menüpfade (deutsch, englisch in
  Klammern), Werte, Expressions zum Einfügen, kurze nummerierte Schritte.
  Nie so tun, als wäre eine Datei geöffnet worden; um Screenshot, Ebenenbaum
  oder kurzen Render bitten.
- **Aufbau-Schritte begründen:** Zu jedem Schritt, der die Struktur festlegt
  (welche Ebene in welche Komposition, wo der Ankerpunkt sitzt, was getrennt
  und was zusammen bleibt), ein Halbsatz *warum* und was sonst passiert. Die
  Nutzerin setzt die Anleitung später allein um und passt sie an ihre Datei
  an; ohne Grund baut sie leicht genau das um, was so bleiben muss.
- **In einer Cloud-Sitzung ohne Adobe-Programme:** Expressions und Skripte
  schreiben, Syntax prüfen, Rechnungen simulieren (`node`), Pläne und
  Anleitungen vorbereiten. Ehrlich sagen, dass nichts in AE/PS gelaufen ist.
- **Character Animator hat keine Skript-Schnittstelle.** Dort immer
  Klick-Anleitung.
- **HTML-Weg (HyperFrames):** Wird das Video als HTML gerendert, ist die
  Figur eine Unterkomposition aus `assets/hyperframes_figur.html`.
  Mundformen kommen aus Ton und Text (Rhubarb, `scripts/mundformen.py`),
  Gesten, Blick, Blinzeln und Brauen aus kurzen Listen statt Markern. Lokal
  mit der HyperFrames-Kommandozeile prüfen und rendern, im Chat über den
  HyperFrames-Konnektor. `references/html-hyperframes.md`.

## Kernprinzip: Erst der Gedanke, dann die Bewegung

Mechanisch wirkt eine Figur, die auf einen Reiz reagiert (Marker,
Lautstärke) statt auf einen Gedanken: gleiche Akzente in gleichen Abständen,
nach jedem zurück in die Mitte, Seite im Wechsel. Das Publikum hört dann den
Takt der Maschine. Lebendig wirkt sie, wenn jede Bewegung einen Grund im Text
hat und die Gründe verschieden sind.

1. **Bedeutung wählt die Bewegung:** Vor jedem Marker der Regie-Durchgang
   (Gedanke → Absicht → Haltung → Geste, Stille einplanen). Ergebnis ist eine
   Regie-Tabelle, die die Nutzerin sieht, bevor gebaut wird.
   `references/regie-und-gespuer.md` §3–4.
2. **Haltung statt Ausschlag:** Pro Gedanke eine Haltung, die bleibt; Akzente
   setzen sich darauf. Innerhalb eines Gedankens nie zurück in die Mitte.
3. **Wenige, verschiedene Akzente:** ein, höchstens zwei operative Wörter
   pro Satz, und nicht jedes bekommt eine Körpergeste. Art (weich, hart,
   Nicken, Schütteln …), Größe und Tempo wechseln. Ohne Hände spielt der
   ganze Körper, aber sparsam.
4. **Reihenfolge und Vorlauf:** Augen und Brauen führen, der Körper folgt,
   lose Teile (Bart, Griff) hängen nach (2–3 Frames). Die Bewegung kommt
   2–4 Frames **vor** der betonten Silbe an, nie danach. Nie alle Teile im
   selben Frame am Gipfel.
5. **Akzent als Bogen:** Vorbereitung → schneller Weg → Extrem →
   Überschwingen → Einschwingen in die Haltung. Weicher Anfang, sonst zuckt
   es.
6. **Form statt Block, aber formfest:** Stauchen und Strecken mit gleicher
   Fläche, Neigung aus dem Boden (Ankerpunkt unten). Für einen Koffer
   sparsam: ±2–4 % beim Sprechen, bis ±10 % bei Hüpfern, kein Flattern.
7. **Halten lebt aus Augen und Nachgeben** in die Haltung, nicht aus
   Dauerschleifen (kein Atmen, Schweben, Pulsieren im Leerlauf).
8. **Kein Twinning:** links und rechts nie gleich und nie im selben Frame.
9. **Das Gesicht ist Teil der Form:** Ein aufgedrucktes Gesicht muss jede
   Verformung mitmachen. Darum liegen Körper und Gesicht (Augen, Brauen,
   Mund) in **derselben** Unterkomposition, und gestaucht und geneigt wird
   nur diese als Ganzes. Liegen Gesichtsteile als eigene Ebenen in der Szene
   darüber, bleiben sie beim Stauchen stehen und rutschen über den Koffer.
   Was nachschwingen soll (Bart), bekommt innerhalb dieser Unterkomposition
   eine eigene Ebene mit Ankerpunkt am Ansatz. Diesen Grund beim Anleiten
   immer mit aussprechen.
10. **Das ganze Gesicht spricht:** Ein Mund, der nur als Loch auf- und
    zugeht, wirkt wie ein Automat. Kiefer und Lippen sind zwei Achsen: Der
    Kinnbart geht mit dem Kiefer (länger bei offenem Mund), der Schnurrbart
    mit der Oberlippe (hebt sich bei A/E, senkt sich bei M/B/P, wird bei O/U
    schmal). M/B/P schließen sichtbar, in Pausen schließt der Mund. Die Augen
    gehen zu dem, worüber gesprochen wird (Tafel, Grafik), und am Ende der
    Phrase zurück zum Publikum. Die Brauen wechseln pro Gedanke den
    Ausdruck, nicht pro Silbe. `references/gesicht-und-sprechen.md`.

Einzelheiten und Zahlen: `references/regie-und-gespuer.md` (wann was) und
`references/schauspiel-und-timing.md` (wie).

## Ablauf

1. **Diagnose:** Erst ansehen, dann ändern. Checkliste in
   `references/edy.md` §3 (gilt für jede Figur). Fragen, was fehlt (Ebenen,
   Bildrate, Version, wie die Bewegung heute entsteht, Text und Ton).
2. **Regie-Durchgang:** Text in Gedanken teilen, Absicht als Verb, Haltung
   pro Gedanke, Fokuswort pro Satz, Geste nach Bedeutung aus dem
   Gestenvokabular, Stille. Regie-Tabelle und Marker-Liste zeigen und
   abstimmen. `references/regie-und-gespuer.md` §3, §4, §9.
3. **Photoshop vorbereiten:** Struktur, verdeckte Flächen ausmalen, 2×
   Größe, Namen für Ch. `references/photoshop.md`, Skript
   `ps_ebenen_pruefen.jsx`.
4. **Mund und Gesicht:** Lip Sync in Character Animator berechnen,
   nachbessern, übergeben (`references/character-animator.md`,
   `references/ch-nach-ae.md`, Skript `mund_komposition.jsx`). Ohne Ch:
   Mundformen aus Ton und Text mit Rhubarb und `scripts/mundformen.py`, mit
   Kiefer- und Schnurrbartwerten. Blick, Blinzeln und Brauen pro Gedanke in
   die Regie-Tabelle. `references/gesicht-und-sprechen.md`.
5. **Rig:** In AE Gesicht und Körper in eine Unterkomposition (Grund siehe
   Kernprinzip 9), Ankerpunkt unten (sonst staucht und kippt die Figur um
   die Mitte und schwebt), Gesten-Kern und Kanäle, Kiefer aus den Visemen.
   `references/ae-verformung-und-rig.md`, `references/expressions.md` §2 und
   §4d, Skript `edy_rig.jsx`. Im HTML-Weg dieselbe Logik im Template
   `assets/hyperframes_figur.html` (`references/html-hyperframes.md`).
6. **Marker nach Regie:** Marker-Liste mit `regie_marker.jsx` einlesen oder
   von Hand setzen, dann ansehen und nachbessern (Kanäle im
   Diagrammeditor, bei Bedarf in Keys umwandeln). Brauen und Augen versetzt.
   `references/rezepte.md` §2, §6.
7. **Feinschliff:** Nachschwingen, Blinzeln auf Gedankenwechsel, Schatten,
   Easing, Bewegungsunschärfe. `references/after-effects-grundlagen.md`.
8. **Render und Abnahme:** am fertigen Video messen
   (`scripts/abnahme_messen.py`), nicht abhaken. Siehe „Abnahme“ unten und
   `references/abnahme-messen.md`.

Nicht jede Aufgabe braucht alle Schritte. Bei einer Einzelfrage („wie
stelle ich Hold-Keys ein?“) direkt die passende Datei lesen und antworten.

## Welche Datei wann

| Frage, Aufgabe | Datei |
|---|---|
| Wirkt mechanisch, zuckt im Takt; welche Bewegung wann; Regie-Tabelle, Gestenvokabular, Stille, Tests | `references/regie-und-gespuer.md` |
| Edy: was bekannt ist, Diagnose, Aufbau, Startwerte, Satzarten | `references/edy.md` |
| Mund geht nur auf und zu; Kiefer, Kinnbart und Schnurrbart beim Sprechen; Pausen; Blick zur Grafik; Brauen pro Gedanke; Doppelbart | `references/gesicht-und-sprechen.md` |
| Figur in HTML/HyperFrames: Template, Ebenen, Mundformen mit Rhubarb, Listen, Prüfen, Rendern | `references/html-hyperframes.md`; Vorlage `assets/hyperframes_figur.html` |
| Steif → lebendig, Lip-Sync-Abnahme, Hüpfer, Fehlerbilder, Ch oder AE? | `references/rezepte.md` |
| Betonung, Reihenfolge, Halten, Blinzeln, Lip-Sync-Timing, Dosis | `references/schauspiel-und-timing.md` |
| Fertige Expressions (Gesten-Kern, Stauchen, Überschwingen, Bart, Feder, Drift, Ton, Blinzeln) | `references/expressions.md`; Kern zum Einfügen: `assets/gesten_kern_expression.js` |
| Puppet-Pins, Null-Steuerungen, Verformer, Duik, Kaufwerkzeuge, Rig-Rezept | `references/ae-verformung-und-rig.md` |
| AE-Neuerungen, Projektaufbau, Graph Editor, Easing, Unschärfe, Formebenen, Ton, Rendern, Kürzel | `references/after-effects-grundlagen.md` |
| Ch-Oberfläche, Puppet-Aufbau, Griffe, Verhalten mit Reglern, Lip Sync, Aufnahme, Export, Fehler | `references/character-animator.md` |
| Lip Sync von Ch nach AE, Wege im Vergleich | `references/ch-nach-ae.md` |
| PSD anlegen, Import-Verhalten, Ebenen für Ch, verdeckte Flächen, Mundformen, Posen, Export | `references/photoshop.md` |
| Skripte starten, ES3-Fallen, Match-Namen, Grenzen, Arbeitsregeln | `references/skripting.md` |
| Abnahme: Mindestgrößen relativ zur Figur, Messung am fertigen Video, Lieferung mit Beleg | `references/abnahme-messen.md` |
| Quellen, Verlässlichkeit, offene Fragen | `references/quellen.md` |

Die Dateien haben ein Inhaltsverzeichnis; nur den Abschnitt lesen, der
gebraucht wird.

## Mitgelieferte Skripte

| Skript | Wo | Wozu |
|---|---|---|
| `scripts/edy_rig.jsx` | AE, Körper-Ebene ausgewählt | Steuer-Null mit Reglern und Gesten-Kanälen, Ankerpunkt unten, Körper (Skalierung, Drehung, Position) liest die Kanäle, Bart schleppt nach, Brauen führen, Log |
| `scripts/regie_marker.jsx` | AE, Szene offen | Marker aus einer Regie-Liste anlegen oder vorhandene Marker als Liste ausgeben |
| `scripts/mund_komposition.jsx` | AE, Mund-Komposition offen | Viseme im Raster für „Copy Visemes for After Effects“ anordnen |
| `scripts/ps_ebenen_pruefen.jsx` | PS, PSD offen | Ebenenbaum und Fehlerbericht für Character Animator (ändert nichts) |
| `scripts/mundformen.py` | Python 3, überall | Wortzeiten oder Rhubarb-Ausgabe → Mundformen A–H/X mit Vorlauf, Pausenregeln, Zwischenformen, Kiefer- und Schnurrbartwerten; JSON/TSV für AE oder HTML |
| `scripts/abnahme_messen.py` | Python 3 + numpy + Pillow, ffmpeg | Misst am fertigen Video Mund je Laut, Kiefer, Blick, Hinwendung, Brauen, Augen, Stillstand; Bericht, Belegbild, Spur je Frame |
| `assets/hyperframes_figur.html` | HyperFrames-Projekt | Figur als Unterkomposition: Körper mit Gesten-Kern, Kiefer und Bart, Schnurrbart, Mund, Augen mit Blicksprüngen und Blinzeln, Brauen; gesteuert über Listen |

**Prüfstand:** Die vier `.jsx` sind in einer Simulation geprüft, aber
**noch nicht in echtem AE/PS gelaufen**. `mundformen.py` lief an echtem Ton
und wurde mit Rhubarb verglichen. Das HTML-Template lief durch die echte
HyperFrames-Prüfung und wurde gerendert, aber nur mit Platzhalter-Ebenen,
noch nicht mit einer echten Figur. `abnahme_messen.py` lief an einem echten
720p-Film (fällt dort an den Stellen durch, die man sieht) und an einer
Gegenprobe mit großen Bewegungen (besteht). Beim ersten Einsatz an einer Kopie
testen, Log lesen, Ergebnis ansehen. Einstellungen stehen oben in der
jeweiligen Datei.

## Sprache der Oberfläche

- Menüs und Effekte deutsch nennen, das englische Original in Klammern,
  wenn die Übersetzung unsicher ist. Character Animator ist bei vielen in
  Englisch; Verhaltens- und Reglernamen dort englisch lassen.
- Findet die Nutzerin einen Namen nicht: Suchfeld im Bedienfeld „Effekte und
  Vorgaben“ (Effects & Presets) oder Quick Apply nutzen, oder nach einem
  Screenshot fragen.
- Expressions sprachunabhängig schreiben: Effekte über Namen, die das Skript
  selbst vergeben hat, oder über Index (`effect(3)(1)`), nicht über
  übersetzte Eigenschaftsnamen.

## Abnahme: messen, belegen, erst dann liefern

Eine Liste zum Abhaken hat an einem echten Film versagt: Blick, Brauen,
Bart und Mundformen waren „eingebaut“ und abgehakt, im fertigen Video aber
nur wenige Pixel groß. Wer die Arbeit gemacht hat, sieht beim Abhaken, was
er gemeint hat. Darum wird am gerenderten Video gemessen.
Alles Nähere: `references/abnahme-messen.md`.

1. **Vor dem Bau** die Mindestgrößen in Pixel umrechnen (Gesichtshöhe,
   Augendurchmesser, Brauendicke im fertigen Bild; Tabelle in
   `abnahme-messen.md` §2 und §3). Regler so einstellen, dass die Ausschläge
   diese Pixel erreichen.
2. **Nach dem Render** `scripts/abnahme_messen.py` laufen lassen, mit der
   Lautliste, nach der der Mund animiert wurde (oder Rhubarb auf den Ton).
3. **Nicht bestanden heißt nicht liefern.** Beheben, neu rendern, neu
   messen. Lässt sich ein Punkt nicht beheben (es fehlen z. B.
   Mundzeichnungen), sagen, was fehlt, und nicht als fertig liefern.
4. **Bestanden:** Belegbild und Film in Handygröße ansehen, dann die
   Augen-Tests, die keine Zahl ersetzt (Takt, Mitte, Stummfilm, Mund im Bart
   sauber, Ausdruck passt; `abnahme-messen.md` §6).
5. **Liefern** mit dem Messbericht (Wert und Ziel je Punkt), `belege.png`,
   dem, was nicht prüfbar war, und bewussten Ausnahmen mit Zeit und Grund.
   Kein „deutlich“, „natürlich“ oder „erledigt“ ohne Zahl oder Bild.

Gemessen wird: Lip-Sync-Versatz, Mund in Pausen, Mund je Laut (a weit, o/u
rund, m/b/p zu), Kiefer/Kinnbart und Schnurrbart, Blickweite, Hinwendung
des Körpers zum Blick, Augen leben, Brauen, längster Stillstand.

Läuft das Werkzeug nicht (kein Python, kein ffmpeg, keine Lautliste), das
sagen und das Video als **ungeprüft** liefern. Die Grenzwerte nie still
lockern, bis ein Film besteht; knapp daneben heißt: Wert und Bild zeigen und
die Nutzerin entscheiden lassen.

Weiter von Hand zu prüfen: Bewegungsunschärfe an, keine Expression-Fehler
(gelbe Leiste), Skript-Logs gelesen, Verformung im Rahmen (Sprechen ±2–4 %,
Hüpfer ≤ ±10 %, Fläche bleibt gleich, Ankerpunkt am Boden), richtiger Codec
(Alpha: ProRes 4444 oder PNG-Sequenz).

## Arbeitsregeln

- Vor Änderungen sichern (Kopie mit Versionsnummer). Vorhandene Keys und
  Expressions nie ungefragt überschreiben.
- Zahlen in diesem Skill sind Startwerte. Pixelwerte aus Rezepten gelten
  für die Ebene, nicht für das Bild: vor dem Bau in Pixel im fertigen Bild
  umrechnen (`abnahme-messen.md` §3). Abgenommen wird erst mit der Messung,
  dann mit dem Auge, in Handy- und Originalgröße.
- Nicht mehr melden, als gemessen ist. „Eingebaut“ ist nicht „sichtbar“.
- Mundformen der Nutzerin verwenden (ihre Ch-Puppe oder PSD), nicht selbst
  zeichnen. Braucht es neue, müssen sie sich im Umriss unterscheiden (rund
  schmal, a hoch, m/b/p zu), nicht nur in der Größe; vor dem Einbau ein
  Formenblatt in Liefergröße zeigen.
- Als „ungeprüft“ oder „laut Forum“ markierte Angaben beim Weitergeben so
  kennzeichnen. Bei Versionsfragen die Tabelle in
  `references/after-effects-grundlagen.md` §1 und `references/quellen.md`
  ansehen.
- Ändern sich Erkenntnisse (ein Skript lief in echtem AE, eine offene Frage
  ist geklärt), die betroffene Datei und `references/quellen.md` anpassen.
