# After Effects: Verformung und Rig für eine Figur ohne Glieder

Wie man einen kastenförmigen Körper mit aufgedrucktem Gesicht stauchen,
strecken, biegen und neigen lässt, ohne dass das Gesicht verrutscht oder der
Körper zu Gelee wird. Stand: After Effects 2027 (27.0, Nov. 2026), Duik
Ángela 17.1.

## Inhalt
1. Aufbau: Wo das Gesicht hingehört (drei Strukturen)
2. Marionettenwerkzeug (Puppet): Pins, Engine, Netz
3. Pins an Nullobjekte hängen
4. Andere Verformer für einen Kasten
5. Duik Ángela (kostenlos)
6. Kaufwerkzeuge
7. Kopfdrehung und 2,5D
8. Rezept: Edys Körper-Rig Schritt für Schritt

---

## 1. Aufbau: Wo das Gesicht hingehört

**Fakten:**
- Das Puppet-Netz wird **einmal** aus dem Alphakanal berechnet, wenn der
  erste Pin gesetzt wird. Spätere Änderungen der Umrissform werden nicht
  übernommen. Das Ergebnis ist immer **Rasterpixel**. (Adobe-Mitarbeiter
  T. Kurkoski, community.adobe.com, Thread „continuous rasterization and the
  puppet pin tool“)
- Inhalte **innerhalb** einer gepuppeten Unterkomposition dürfen sich
  bewegen, solange der **Umriss (Alpha) gleich bleibt**. (ebd.)
- Adobe-Empfehlung: Grafik in der größten benötigten Größe anlegen (oder mit
  kontinuierlicher Rasterung), **vorkomponieren und die Unterkomposition
  puppeten**. Kamerafahrten und Skalierungen auf einer **äußeren**
  Komposition machen, nicht auf der gepuppeten Ebene. (ebd.)
- Duik-FAQ: Alles beim Import vorkomponieren; „funktioniert besonders gut
  mit dem Puppet-Werkzeug“. Duik-Leistungsleitfaden: keine kontinuierliche
  Rasterung auf Unterkompositionen. (duik.org/guide/Angela/faq.html,
  …/advanced/performance.html)

**Drei Strukturen** (Abwägung aus den Quellen):

| Struktur | Vorteil | Nachteil | Wann |
|---|---|---|---|
| **A** Körper + Gesicht in **einer** Unterkomposition, die als Ganzes verformt wird | Gesicht klebt zwangsläufig, biegt und staucht mit („aufgedruckt“) | Gesichtsteile verformen mit; alles wird gerastert | Gesicht ist auf den Koffer gedruckt → **Edy** |
| **B** Gesichtsteile als eigene Ebenen an Nullobjekten, die Pins folgen | Scharfe Vektoren, eigene Überlappung | Teile verformen nicht mit, wirken bei starkem Biegen „aufgeklebt“ | Gesicht schwebt vor dem Körper |
| **C** Duik-Knochen auf Pins, Gesicht an Knochen | wie B, plus Link Art, Connector, Kleaner | Einrichtung aufwendiger | große Rigs, viele Szenen |

**Für Edy: Mischform.** A für Körper und aufgedrucktes Gesicht (Augen, Brauen,
Mund). Der Bart ist eine **eigene Ebene in** „Edy Körper“ (über dem Koffer):
So macht er Stauchen und Neigen mit und schwingt per Expression nach; dort
sucht ihn auch `edy_rig.jsx`. **Nur beim Puppet-Werkzeug** (Stufe 3 in §8)
gilt: Was über den Umriss hinausragt (Bart, falls er unten übersteht; Griff),
liegt außerhalb der gepuppeten Unterkomposition oder innerhalb der
Netz-Erweiterung, damit der Umriss stabil bleibt. Bart und
Brauen bekommen ihre Überlappung per Expression (`expressions.md` 4a/4b)
oder Duik-FK.

**Schärfe:** Grafik in mindestens doppelter Ausgabegröße anlegen und außen
herunterskalieren. Illustrator-Grafik bleibt als Formebene Vektor
(Ebene > Erstellen > Formen aus Vektorebene erstellen, oder Overlord).

## 2. Marionettenwerkzeug (Puppet)

**Versionen:** Puppet seit CS3 (2007). **Advanced Puppet Engine** seit 15.1
(April 2018). **Erweiterte Pins und Biege-Pins** seit 16.0 (Oktober 2018),
nur in der Advanced-Engine. (adobedocs.github.io/after-effects-feature-history)

| Pin | Farbe | Engine | Animierbar | Zweck |
|---|---|---|---|---|
| Position (Verformen) | gelb | beide | Position | Haupt-Pin |
| Erweitert (Advanced) | blaugrün | nur Advanced | Position, Skalierung, Drehung | Teile drehen/skalieren; **Drehung mitanimieren**, sonst schert das Netz |
| Biegen (Bend) | orange-braun | nur Advanced | Skalierung, Drehung | Position ergibt sich aus den Nachbar-Pins; Adobe-Beispiele: atmende Brust, wedelnder Schwanz |
| Stärke (Starch) | rot | beide | Betrag (Legacy auch Ausdehnung) | versteift Bereiche |
| Überlappung | blau | beide | Vorne, Ausdehnung | Stapelreihenfolge beim Überfalten |

(helpx Puppet-Seite über Suchauszug; nofilmschool.com 2018; Adobe-Blog
15.10.2018)

- Pin-Typ eines bestehenden Pins lässt sich in der Zeitleiste umstellen.
- Im Viewer: äußerer Ring = drehen (Umschalt rastet 15°), Quadrat =
  skalieren (Umschalt rastet 5 %). (helpx-Auszug, ungeprüft im Volltext)
- **Engine** (Advanced/Legacy) im Puppet-Effekt wählbar; Advanced ist
  Standard. **Nicht umschalten, nachdem Pins gesetzt sind.**
- **Netz-Drehungsverfeinerung (Mesh Rotation Refinement)**, nur Advanced:
  niedrig = steifer, „bandartig“, nahe 0 verformt die Ebene in sauberen
  geraden Linien; hoch = biegsamer. **Das ist der Haupt-Regler gegen Gelee
  bei einem Kasten.** (Adobe-Blog 03.04.2018; provideocoalition.com)
- **Ausdehnung (Expansion):** Netz über den Alpha-Rand hinaus, Standard
  3 px. Erhöhen, wenn Kanten reißen. **Dichte (Density):** mehr Dreiecke =
  glatter, aber langsamer. Mit **Netz anzeigen** prüfen.
- In Advanced haben Stärke-Pins keine Position; sie bewegen sich mit und
  regeln die Steifigkeit zwischen sich und anderen Pins.
- Legacy hat noch „Dreiecke“ (ca. 50 für Text, bis 500 für Figuren) und
  Stärke-Ausdehnung. Moderator-Rat: Legacy für Duik-Charakter-Rigs,
  Advanced für weichere Verformung sonst.
- **Puppet Sketch:** Mit aktivem Positions-Pin-Werkzeug ausgewählte Pins mit
  Strg ziehen = Bewegung in Echtzeit aufnehmen (Optionen: Geschwindigkeit,
  Glättung, Entwurfsverformung).

**Gegen Gelee und Gummi:**
1. **So wenige Pins wie möglich.** Zu viele Pins überbestimmen das Netz und
   nehmen die natürliche Verformung weg. (helpx-Auszug)
2. Netz-Drehungsverfeinerung senken.
3. Stärke-Pins in Bereiche, die flach bleiben müssen (aufgedrucktes Gesicht!).
4. Biege-Pins dort, wo ein Bereich nur drehen/skalieren soll.
5. Pins über Elternbeziehungen verketten, damit Abstände gleich bleiben.
   School of Motion: Pins von der Spitze zur Wurzel verketten, dann die
   Drehungs-Keys je Pin um 1–2 Frames versetzen = Nachschwingen.
   (schoolofmotion.com/blog/animation-tricks-follow-through-after-effects)
6. Hält es trotzdem nicht: mehr Stärke, Legacy-Engine oder die Grafik in
   Teile zerlegen, die drehen statt biegen.

## 3. Pins an Nullobjekte hängen

- **Eingebaut seit After Effects 25.2 (April 2025):** Pin in der Zeitleiste
  auswählen → **Ebene > Erstellen > Null-Steuerungen für Positionspunkte**
  (engl. Layer > Create > Null Controllers for Positional Points), auch per
  Rechtsklick auf die Eigenschaft. Bei erweiterten Pins werden Drehung und
  Skalierung mitverknüpft. Braucht die **JavaScript-Expression-Engine** und
  eindeutige Ebenennamen. Aus den Effekteinstellungen heraus ist der Befehl
  grau. (community.adobe.com „Feature Focus: new and improved null creation
  commands“)
- Von Hand auf die Pin-Position: `toComp(thisComp.layer("Ctrl").position)`
  (setzt voraus, dass die gepuppete Ebene untransformiert ist).
- **Duik „Add Pins“** (kostenlos): Steuer-Ebenen für jeden Pin-Typ; Biege-Pins
  steuern Drehung, erweiterte Drehung und Skalierung.
- Puppet ist ein 2D-Effekt; 3D-Eltern machen Probleme.

## 4. Andere Verformer für einen Kasten

| Effekt | Bit/GPU | Für Edy | Vor- und Nachteile |
|---|---|---|---|
| **Transformieren** (Transform) | 32 / GPU | Neigen per **Neigung** (Skew) + Neigungsachse; Stauchen per getrennter Skalierung, Ankerpunkt unten | billig, scharf; nur linear, keine Krümmung |
| **CC Bender** | 16 | Körper entlang der Senkrechten krümmen (Top/Base) | beschneidet nicht |
| **CC Bend It** | 16 | Biegen zwischen Start- und Endpunkt („wie ein Stab“) | **beschneidet** außerhalb des Biegebereichs → Unterkomposition mit Rand |
| **Bézier-Verkrümmung** (Bezier Warp) | 16 | Seiten wölben/einziehen, Trapez beim Neigen, Stauchen | glatt, keyframebar; nur 12 Punkte, Krümmung global |
| **Gitterverkrümmung** (Mesh Warp) | 16 | Raster bis 31 × 31 | genau, aber langsam |
| Umformen (Reshape), Verschmieren (Smear), Verflüssigen (Liquify) | 16 | – | langsam oder schwer sauber zu animieren |
| Wölben (Bulge) | 16 | lokale Wölbung | nur radial |
| **Puppet** | – | organisches Biegen, Neigen, Stauchen | bestes organisches Ergebnis; CPU, Raster, Netz eingefroren |

(Match-Namen und Bittiefe: ae-scripting.docsforadobe.dev/matchnames/effects/firstparty;
Handbuch-Seiten über manualsdir.com; Cycore-Auszüge)

- Duik-Leistungsleitfaden: „Avoid the puppet tool“, weil es mit gerenderten
  Pixeln arbeitet, nicht mit Vektoren.
- **Stapel für einen Kasten** (Ableitung): Transformieren für Neigung →
  CC Bender oder Bézier-Verkrümmung für Krümmung und Stauchen → Puppet
  (Advanced, wenige Pins, niedrige Drehungsverfeinerung) nur für
  organisches Nachbiegen. Alles auf der Körper+Gesicht-Unterkomposition.

## 5. Duik Ángela (kostenlos)

- Frei, Open Source (GPL-3); das Handbuch kostet 39 €. Aktuell 17.1.21
  (Feb. 2026), Vorabversion 17.2 nur für Mitglieder. Ab After Effects 18.x
  (2021). Installation: Datei > Skripte > ScriptUI-Bedienfeld installieren,
  „Skripten erlauben, Dateien zu schreiben und auf das Netzwerk
  zuzugreifen“ einschalten. (github.com/RxLaboratory/Duik/releases,
  duik.org/guide/Angela)
- **Knochen (Bones):** auf Ebenen, auf **Puppet-Pins** (ein Knochen je Pin)
  oder auf **Bézier-Pfaden** (ein Knochen je Scheitelpunkt). **Link Art**
  verknüpft Grafik automatisch. Das Auto-Rig macht **keine Gesichter**.
- **FK mit Überlappung** (Flexibilität, Widerstand = Timing der Überlappung,
  Dehnung, Krümmung, Elterndrehung aus für Haare): **passt am besten zum
  Bartschwingen**. (…/constraints/kinematics.html)
- **Connector:** steuert vorgekeyte Eigenschaften über Schieberegler, 2D-Regler,
  Winkel, Abstand oder Ton. Für Stauchen, Brauenposen, Kopfdrehungen über
  einen Regler im Bild.
- **Key Morph** (Blend-Modus: Key Selection 0, „Normalize“ aus, je Gewicht
  animieren; Gewichte über 100 % übertreiben): ausdrücklich für
  Gesichtsausdrücke, Kopfdrehungen, Lip Sync. Kostenloser Ersatz für
  Joysticks 'n Sliders.
- **Kleaner** (analytisch, keine Simulation; braucht zuerst Timing-Keys):
  Voreinstellungen **Alive**, **Inanimate** (ohne Vorbereitung), True stop,
  Exact keyframes, **Spring**, **Bounce**, Limits. Parameter: Vorbereitung
  (Stärke, Dauer), Überlappung, Nachschwingen (Flexibilität, Dauer, Bounce,
  Verstärkung), **Soft Body**, Grenzen, Zufall.
  Für Edy: Körper-Keys → „Alive“; Landungen → „Bounce“; Brauen →
  Überlappung + Nachschwingen; Bart → Soft Body/Überlappung.
- **Swink** (ersetzt Swing und Blink): pendelt zwischen A und B (Frequenz,
  Plateau, Interpolation Hold … Natural). **Wiggle** mit animierbarer
  Frequenz und Schleife. **Effector**, **Randomize** (Brauen und Blinzeln
  entkoppeln), **Random Motion** (Linienkochen).
- Leistung: Endqualität bei halber Auflösung prüfen, Expressions backen,
  keine kontinuierliche Rasterung auf Unterkompositionen, JavaScript-Engine.

## 6. Kaufwerkzeuge

| Werkzeug | Zweck | Preis (Stand Recherche) |
|---|---|---|
| Joysticks 'n Sliders | Pose-Rig aus 5 gekeyten Extremposen, Joystick/Regler im Bild; üblich für Gesichter und Kopfdrehungen | ca. 39–40 $ |
| Overlord | Illustrator/Photoshop/Figma → native Formebenen | 75 $ |
| Newton 4 | 2D-Physik, „Blob Joint“ hält Fläche; kein echter Soft Body | ca. 250 $ (ungeprüft); für Edy zu groß |
| Flow, Ease and Wizz, EaseCopy | Kurven/Easing; EaseCopy überträgt Easing ohne Werte | Ease and Wizz/EaseCopy: Preis frei wählbar (ungeprüft) |
| Motion Tools Pro | Hilfspanel (Anker, Nulls, Easing) | ungeprüft |
| PuppetTools 3 | IK und Steuerungen für Pins | 39 $ |
| Pin+ | Pins → Nullobjekte | 11 $/Monat (seit 25.2 eingebaut) |

Für Edy reicht die kostenlose Kombination aus **eingebauten Werkzeugen +
Duik**. Kauf nur, wenn ein konkretes Problem es verlangt; vorher fragen.

## 7. Kopfdrehung und 2,5D

- **Joysticks 'n Sliders** oder **Duik Key Morph + Connector 2D-Regler**:
  Front-, Links-, Rechts-, Oben-, Unten-Pose der Gesichtsteile plus Seitenfläche
  oder Bézier-Ecken keyen, mit einem Regler mischen.
- **Parallaxe** (Ableitung): ein Regler verschiebt Teile unterschiedlich weit
  (Bart am meisten, Augen mittel, Umriss am wenigsten), die Vorderseite per
  Bézier-Verkrümmung oder Eckpunkte (Corner Pin) zum Trapez, eine
  Seitenflächen-Ebene wird breiter.
- Echte 3D-Ebenen mit Kamera geben echte Perspektive, verlieren aber den
  Illustrationslook und vertragen sich nicht mit Puppet.

## 8. Rezept: Edys Körper-Rig Schritt für Schritt

1. PSD als **Komposition – Ebenengrößen beibehalten** importieren (Details
   `photoshop.md`). Grafik in ≥ 2× Ausgabegröße.
2. Körper + aufgedrucktes Gesicht (Augen, Brauen, Mund-Unterkomposition)
   in **eine** Unterkomposition „Edy Körper“. Der Bart liegt dort als
   eigene Ebene über dem Koffer (Ankerpunkt am Ansatz).
3. In der Szene: Ankerpunkt von „Edy Körper“ an die **Unterkante Mitte**
   (Boden). Skript `scripts/edy_rig.jsx` erledigt das samt Steuer-Ebene und
   Expressions.
4. **Stufe 1 – billig und scharf:** Stauchen/Strecken über Skalierung mit
   Volumenerhalt, Neigen über Drehung, beides mit Ankerpunkt unten.
5. **Stufe 2 – Krümmung:** CC Bender oder Bézier-Verkrümmung, damit sich der
   Koffer beim Neigen leicht biegt (oberer Teil hängt nach).
6. **Stufe 3 – nur wenn nötig:** Puppet (Advanced) mit 3–5 Pins: 1–2 unten
   (fest), 1 oben in der Mitte (führt), Biege-Pin in der Mitte, Stärke-Pins
   über dem Gesicht. Netz-Drehungsverfeinerung niedrig. Oberen Pin per
   Null-Steuerung bewegen, Drehungs-Keys 1–2 Frames später als die Position.
7. Bart: Nachschleppen per Expression oder Duik-FK mit Überlappung.
8. Bewegungsunschärfe an (Ebene + Komposition). Puppet-Unschärfe wird mit
   halber Probenzahl berechnet (ungeprüft) → bei Bedarf Proben erhöhen.

---

Quellen: adobedocs.github.io/after-effects-feature-history · blog.adobe.com
(03.04.2018, 15.10.2018) · provideocoalition.com (NAB 2018) ·
nofilmschool.com (2018) · community.adobe.com (Puppet/Starch, Puppet an
Null, kontinuierliche Rasterung, Null-Steuerungen 25.2) · duik.org/guide/Angela
(Bones, Pins, Kinematics, Connector, Key Morph, Kleaner, Swink, Wiggle,
Effector, Performance, FAQ) · github.com/RxLaboratory/Duik · schoolofmotion.com
(Rigging-Werkzeuge, Follow-Through, bezahlte Werkzeuge) · battleaxe.co/overlord ·
mtmograph.com (Pin+) · ae-scripting.docsforadobe.dev (Match-Namen) ·
manualsdir.com (Handbuch-Seiten Bezier/Mesh Warp, Reshape, Smear).
Adobe-Hilfeseiten (helpx) waren für die Recherche gesperrt; Angaben daraus
stammen aus Suchauszügen und sind entsprechend markiert.
