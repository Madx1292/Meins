# Edy: die Koffer-Figur

Alles, was speziell für Edy gilt. Die allgemeinen Regeln stehen in den
anderen Dateien; hier steht, wie sie für Edy zusammenkommen.

## Inhalt

1. Was bekannt ist und was noch fehlt
2. Grundsatz: Der ganze Koffer spielt
3. Diagnose: Warum wirkt er starr?
4. Zielaufbau in After Effects
5. Ablauf von der PSD bis zum Render
6. Startwerte
7. Satzarten und Körpersprache
8. Was Edy nicht tut
9. Wenn Edy in Character Animator bleiben soll

## 1. Was bekannt ist und was noch fehlt

**Bekannt:** Illustrierter Koffer mit Augen, Brauen, Bart und sprechendem
Mund. Keine Hände, keine Beine. Lip Sync aus Character Animator ist gut.
Die Bewegung wirkt zu starr. Ziel: plastischer, elastischer, natürlicher.
Gearbeitet wird in Photoshop, Character Animator und After Effects.

**Vor der ersten Änderung klären oder ansehen** (nicht raten):

- Ebenenbaum der PSD (`scripts/ps_ebenen_pruefen.jsx` liefert ihn als
  Text) oder ein Screenshot der Ebenen.
- Gibt es Griff, Rollen, Deckel, Riemen? (Mögliche Nachschwing-Teile.)
- Kommt die Körperbewegung heute aus Character Animator (Webcam, Speech-
  Aware, Replays) oder ist sie in After Effects gekeyt?
- Bildrate, Ausgabegröße, Hintergrund oder Alpha, AE- und Ch-Version.
- Ein kurzer Render-Ausschnitt der jetzigen Fassung, um die Starre zu sehen.

## 2. Grundsatz: Der ganze Koffer spielt

Ohne Hände gibt es keine Gesten. Der Körper übernimmt sie:

| Mensch | Edy |
|---|---|
| Nicken | Neigung nach vorn aus dem Boden, kurzes Stauchen |
| Betonen mit der Hand | Stauchen auf dem operativen Wort |
| Einatmen, Aufmerksamkeit | leichtes Strecken nach oben |
| Kopf schief, Zweifel | seitliche Neigung, eine Braue hoch |
| Freude, Begrüßung | kleiner Hüpfer mit Landung |
| Zurückweichen | Neigung nach hinten, Brauen runter |

Das Gesicht ist auf den Koffer gedruckt und muss jede Verformung mitmachen.
Darum liegen Körper und Gesicht in **einer** Unterkomposition, die als Ganzes
verformt wird (`ae-verformung-und-rig.md` §1).

## 3. Diagnose: Warum wirkt er starr?

Den Render Frame für Frame ansehen und abhaken:

1. **Nur starrer Block?** Bewegt sich der Koffer nur über Position und
   Drehung, nie in der Form → Stauchen und Strecken mit Volumenerhalt.
2. **Gleichförmig oder ruckelig?** Kommt die Bewegung aus Webcam oder
   Speech-Aware Animation (ruckelt seit Ch 23.0) → Körper in AE neu führen.
3. **Geklebt?** Bewegen sich Brauen, Bart und Körper im selben Frame →
   Versatz: Brauen 1–2 f vorher, Bart 2–3 f danach.
4. **Jede Silbe gleich?** → nur operative Wörter, ein großer Akzent pro Satz.
5. **Harte Keys?** Lineare Keys, keine Vorbereitung, kein Überschwingen →
   Easing, Vorbereitung 3–6 f, Ausschwingen.
6. **Tot oder Schleife im Halten?** → Augen und Ausschwingen statt Stillstand
   oder Dauerschleife.
7. **Scharfe Einzelbilder bei schneller Bewegung?** → Bewegungsunschärfe.
8. **Mund spät?** → 1–2 f nach vorn.
9. **Kippt um die Mitte?** → Ankerpunkt an die Unterkante.
10. **Gesicht rutscht?** → Gesicht in die verformte Unterkomposition.

Meist sind es 1, 3, 4 und 6 zusammen. Die Schnellkur in `rezepte.md` §1
deckt sie in dieser Reihenfolge ab.

## 4. Zielaufbau in After Effects

```
Edy Szene (25 fps)
├─ Steuerung            Nullobjekt mit allen Reglern (edy_rig.jsx)
├─ Audio Amplitude      optional, aus „Audio in Keyframes konvertieren“
├─ Sprecher-Ton
├─ Edy Körper           Unterkomposition; Ankerpunkt unten Mitte;
│                       Skalierung/Drehung per Expression
│   ├─ Bart             Ankerpunkt am Ansatz; Nachschwingen per Expression
│   ├─ Brauen L / R     eigene Keys, 1–2 f vor dem Körper
│   ├─ Augen            Blinzeln per Marker oder Ebenen-Tausch
│   ├─ Mund             Unterkomposition mit Zeitverzerrung (Viseme aus Ch)
│   └─ Koffer           Grafik (Deckel, Schale, Griff …)
├─ Schatten             Ellipse, an Körperbreite gekoppelt, nicht geparentet
└─ Hintergrund
```

Kompositionsmarker der Szene: `A`, `a`, `Gedanke`, `Blinzeln`,
`Blinzeln lang`, `Atem`.

## 5. Ablauf von der PSD bis zum Render

0. **Sichern:** Projekt und PSD mit Versionsnummer kopieren.
1. **Photoshop:** `ps_ebenen_pruefen.jsx`, Bericht lesen. Flächen unter
   Brauen, Bart und Mund ausmalen (bei Stauchen werden Ränder sichtbar).
   Grafik in 2× Ausgabegröße. (`photoshop.md` §4, §9)
2. **Character Animator:** Lip Sync berechnen, ausdünnen, **Copy Visemes for
   After Effects**. (`character-animator.md` §5, `ch-nach-ae.md`)
3. **After Effects, Mund:** `mund_komposition.jsx`, Zeitverzerrung,
   Einfügen, Werte prüfen, Testsatz.
4. **After Effects, Körper:** Gesicht und Koffer in „Edy Körper“, in die
   Szene, Ebene auswählen, `edy_rig.jsx`. Log lesen. Beim Anleiten dazusagen:
   Das Gesicht muss in „Edy Körper“ bleiben, weil nur diese Ebene gestaucht
   und geneigt wird; Augen, Brauen oder Mund außerhalb würden stehen bleiben
   und über den Koffer rutschen.
5. **Marker:** Betonungen mit Ziffernblock-\* setzen und benennen
   (`rezepte.md` §2).
6. **Schauspiel-Durchgang:** große Posen von Hand keyen (Neigung zum
   Zuschauer, Haltung pro Satz), Expressions liefern Akzente und Physik
   obendrauf. Brauen und Augen von Hand, versetzt.
7. **Feinschliff:** Bart-Nachlauf prüfen, Blinzeln auf Gedankenwechsel,
   Schatten, Bewegungsunschärfe.
8. **Render und Abnahme** nach der Checkliste in `SKILL.md`.

## 6. Startwerte

Regler auf „Steuerung“ (von `edy_rig.jsx` angelegt):

| Regler | Start | Bereich | Wirkung |
|---|---|---|---|
| Stauchen % | 0 | −10 … 10 | gehaltene Form; + gestaucht, − gestreckt |
| Akzent A % | 4 | 3 … 6 | Stauchen auf dem Hauptakzent |
| Akzent a % | 1,5 | 1 … 2,5 | Stauchen auf dem Nebenakzent |
| Vorbereitung % | 50 | 30 … 70 | Streckung vor dem Akzent, in % des Akzents |
| Akzent Frequenz | 3 | 2 … 4 | Schwingungen pro Sekunde |
| Akzent Abklingen | 6 | 5 … 8 | höher = schneller ruhig |
| Vorlauf Frames | 4 | 3 … 6 | Dauer der Vorbereitung |
| Neigung Grad pro Prozent | 1,5 | 1 … 2 | Akzent A 4 % → Spitze ≈ 3,7° |
| Neigung Richtung | 1 | −1 / 1 | erste Neigung nach rechts oder links |
| Ton-Anteil % | 0 | 0 … 3 | feines Mitschwingen mit der Lautstärke |
| Ton unten / oben | 4 / 14 | aus dem Diagramm | Lautstärkebereich, der wirkt |
| Bart Nachlauf Frames | 3 | 2 … 5 | wie lange der Bart hinterherhängt |
| Bart Zug Grad pro px | 0,05 | 0 … 0,1 | Mitschleifen bei seitlicher Bewegung |

Weitere Werte: Brauen 1–2 f vor dem Körper; Blinzeln 2 · 1 · 3 Frames
(lang 3 · 2 · 4); Mund 1–2 f vor dem Ton; Bewegungsunschärfe 180° / −90°;
beim Sprechen ±2–4 % Verformung, bei Hüpfern ±6–10 %.

## 7. Satzarten und Körpersprache [Empf.]

| Satzart | Haltung | Akzent | Gesicht |
|---|---|---|---|
| Aussage, Erklärung | leicht zum Zuschauer geneigt | ein `A` auf dem Kernwort | Brauen kurz hoch vor dem Kernwort |
| Frage | Neigung zur Seite | `a` am Satzende | Brauen hoch, am Ende halten |
| Aufzählung | Mitte | `a` je Punkt, Seite wechselt | kleine Blicksprünge |
| Warnung, Achtung | etwas zurück, dann vor | `A` auf dem Warnwort | Brauen zusammen und runter |
| Begrüßung, Freude | aufgerichtet | Hüpfer mit Landung | Brauen hoch, Lächeln-Visem wenn vorhanden |
| Nachdenken | still, leicht gestreckt | keiner | Blick zur Seite, `Blinzeln lang` |

## 8. Was Edy nicht tut

- Kein Atmen, Schweben oder Pulsieren als Dauerschleife.
- Nicht auf jeder Silbe wippen.
- Keine Gummi-Verformung über 10 %; er ist ein Koffer, kein Ball.
- Brauen nie spiegelgleich und nie im selben Frame.
- Deckel oder Griff nicht flattern lassen: Nachschwingen ja, Zappeln nein.

## 9. Wenn Edy in Character Animator bleiben soll

Wenn kein After Effects gewünscht ist: Puppet-Rezept in
`character-animator.md` §10 und die Liste „Weniger steif“ §7. Dort zusätzlich:

- Speech-Aware Animation aus (ruckelt); Kopf und Körper lieber mit Face
  von Hand oder Replays.
- Breathe nicht als sichtbare Dauerbewegung nutzen.
- Bart mit Physics/Dangle, Smoothing ≥ 60 %.

Die Grenze bleibt: Frame-genaue Akzente, Überlappung und
Bewegungsunschärfe gehen in After Effects besser.
