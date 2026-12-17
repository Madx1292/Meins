/*
  Ebenen-Pruefung fuer Character-Animator-Figuren (Photoshop, ExtendScript / ES3)

  Liest das aktive Dokument NUR (aendert nichts) und schreibt einen Bericht:
    - Dokument: Farbmodus, Bittiefe, Groesse, Farbprofil
    - Ebenenbaum mit Markierungen
    - Pruefungen: Head und Mouth sind Gruppen; Head ohne "+"; Viseme direkt
      in Mouth; Neutral vorhanden; fehlende Viseme; fast-richtige Namen
      (Gross/Klein, Leerzeichen); ausgeblendete Ebenen; Smart Objects in
      Rig-Teilen; Brauen/Pupillen ohne "+".
  Bericht: "<Dokumentname>_ebenenbericht.txt" neben der PSD (oder auf dem
  Desktop, wenn das Dokument noch nicht gespeichert ist).

  Aufruf: Datei > Skripten > Durchsuchen... oder
    "C:\Program Files\Adobe\Adobe Photoshop <Jahr>\Photoshop.exe" "C:\Pfad\ps_ebenen_pruefen.jsx"
  Noch nicht in Photoshop getestet.
*/

(function ebenenPruefen() {
    var MELDUNG = true;
    var KANON = ["Head", "Body", "Mouth", "Jaw", "Origin", "Fixed", "Draggable",
        "Left Eyebrow", "Right Eyebrow", "Left Eye", "Right Eye",
        "Left Pupil", "Right Pupil", "Left Eyeball", "Right Eyeball",
        "Left Blink", "Right Blink", "Neutral", "Smile", "Surprised",
        "Aa", "Ah", "D", "Ee", "F", "L", "M", "Oh", "R", "S", "Uh", "W-Oo"];
    var VISEME = ["Aa", "D", "Ee", "F", "L", "M", "Oh", "R", "S", "Uh", "W-Oo"];

    if (app.documents.length === 0) { alert("Kein Dokument offen."); return; }
    var doc = app.activeDocument;
    var Z = [];        // Baum
    var P = [];        // Probleme
    function ohnePlus(n) { return String(n).replace(/^\+/, ""); }
    function flach(n) { return ohnePlus(n).replace(/\s+/g, "").toLowerCase(); }
    function kanonFastGleich(n) {
        var f = flach(n);
        for (var i = 0; i < KANON.length; i++) {
            if (flach(KANON[i]) === f && ohnePlus(n) !== KANON[i]) { return KANON[i]; }
        }
        return null;
    }
    function istGruppe(l) { return l.typename === "LayerSet"; }

    function durchlaufe(container, tiefe, pfad) {
        for (var i = 0; i < container.layers.length; i++) {
            var l = container.layers[i];
            var marken = [];
            if (!l.visible) {
                // Austausch-Ebenen (Viseme, Blinzeln, Smile/Surprised) sind absichtlich ausgeblendet
                var tausch = /^(Neutral|Smile|Surprised|Aa|Ah|D|Ee|F|L|M|Oh|R|S|Uh|W-Oo|Left Blink|Right Blink)$/.test(ohnePlus(l.name)) ||
                    ohnePlus(container.name || "") === "Mouth";
                if (tausch) { marken.push("ausgeblendet, Austausch-Ebene: normal"); }
                else { marken.push("AUSGEBLENDET"); P.push("Ausgeblendet (verformt in Ch trotzdem mit; ungenutzt? dann loeschen): " + pfad + l.name); }
            }
            if (!istGruppe(l) && l.kind === LayerKind.SMARTOBJECT) {
                marken.push("SMART OBJECT");
                if (/head|mouth|eye|brow|blink|pupil/i.test(pfad + l.name)) { P.push("Smart Object in einem Rig-Teil (kommt flach an): " + pfad + l.name); }
            }
            var fast = kanonFastGleich(l.name);
            if (fast) { P.push("Name fast richtig: \"" + l.name + "\" -> \"" + fast + "\" (" + pfad + ")"); }
            if (ohnePlus(l.name) === "Head" && l.name.charAt(0) === "+") { P.push("Head hat ein \"+\": Kopf loest sich dann vom Koerper. \"+\" entfernen."); }
            if (/^(Left|Right) (Eyebrow|Pupil)$/.test(l.name)) { P.push("Ohne \"+\" (sollte unabhaengig sein): " + pfad + l.name); }
            if (ohnePlus(l.name) === "Head" && !istGruppe(l)) { P.push("Head muss eine Gruppe sein."); }
            if (ohnePlus(l.name) === "Mouth" && !istGruppe(l)) { P.push("Mouth muss eine Gruppe sein."); }
            var einzug = "";
            for (var t = 0; t < tiefe; t++) { einzug += "  "; }
            Z.push(einzug + (istGruppe(l) ? "[G] " : "    ") + l.name + (marken.length ? "   <" + marken.join(", ") + ">" : ""));
            if (istGruppe(l)) {
                if (ohnePlus(l.name) === "Mouth") { pruefeMund(l, pfad + l.name + "/"); }
                durchlaufe(l, tiefe + 1, pfad + l.name + "/");
            }
        }
    }
    function pruefeMund(g, pfad) {
        var namen = {};
        for (var i = 0; i < g.layers.length; i++) { namen[ohnePlus(g.layers[i].name)] = true; }
        if (!namen["Neutral"]) { P.push("Mouth ohne \"Neutral\" (Pflicht): " + pfad); }
        for (var v = 0; v < VISEME.length; v++) {
            var n = VISEME[v];
            if (n === "Aa") { if (!namen["Aa"] && !namen["Ah"]) { P.push("Visem fehlt (direkt in Mouth): Aa/Ah"); } continue; }
            if (!namen[n]) { P.push("Visem fehlt (direkt in Mouth): " + n); }
        }
    }

    var kopf = [];
    kopf.push("Ebenenbericht: " + doc.name);
    try { kopf.push("Groesse: " + doc.width.as("px") + " x " + doc.height.as("px") + " px, " + doc.resolution + " ppi"); } catch (e1) {}
    try { kopf.push("Modus: " + doc.mode + ", Bittiefe: " + doc.bitsPerChannel); } catch (e2) {}
    try { kopf.push("Farbprofil: " + doc.colorProfileName); } catch (e3) { kopf.push("Farbprofil: keins eingebettet"); }
    try { if (doc.mode !== DocumentMode.RGB) { P.push("Kein RGB-Dokument: AE/Ch importieren CMYK/Lab nur flach."); } } catch (e4) {}

    durchlaufe(doc, 0, "");

    var text = kopf.concat(["", "PROBLEME (" + P.length + "):"], P.length ? P : ["keine gefunden"], ["", "EBENENBAUM ([G] = Gruppe):"], Z).join("\n");
    var ordner;
    try { ordner = doc.path; } catch (e5) { ordner = Folder.desktop; }
    var f = new File(ordner.fsName + "/" + doc.name.replace(/\.[^\.]+$/, "") + "_ebenenbericht.txt");
    f.encoding = "UTF-8";
    var ok = false;
    try { if (f.open("w")) { f.write(text); f.close(); ok = true; } } catch (e6) { ok = false; }
    if (MELDUNG || !ok) {
        alert((ok ? "Bericht gespeichert: " + f.fsName + "\n\n" : "") + "Probleme: " + P.length + (P.length ? "\n- " + P.slice(0, 12).join("\n- ") : ""));
    }
})();
