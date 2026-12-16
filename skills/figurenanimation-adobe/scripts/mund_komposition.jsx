/*
  Mund-Komposition fuer Character-Animator-Lip-Sync (ExtendScript / ES3)

  Ordnet in der GEOEFFNETEN Mund-Komposition die Visem-Ebenen so an, wie
  "Copy Visemes for After Effects" sie erwartet:
    Neutral, Aa, D, Ee, F, L, M, Oh, R, S, Uh, W-Oo  (je 1 Sekunde, ab 0 s)
  Smile und Surprised (in Ch von der Kamera ausgeloest) kommen dahinter.

  Laut Adobe-Handbuch (korrigiert 2023) steht je Visem eine Sekunde. Ein
  Community-Beitrag von 2019 nennt Frames. Deshalb nach dem Einfuegen die Werte
  der Zeitverzerrungs-Keys pruefen; sind es Frames, EINHEIT = "Frame" setzen
  und erneut ausfuehren.

  Namen werden tolerant erkannt: "+" am Anfang, Gross/Klein, Leerzeichen,
  "Ah" = "Aa", "W-Oo"/"WOo"/"W Oo".
  Schreibt ein Protokoll "mund_komposition_log.txt" neben dieses Skript.
  Noch nicht in After Effects getestet: zuerst an einer Projektkopie ausfuehren.
*/

(function mundKomposition() {
    var EINHEIT = "Sekunde";   // "Sekunde" (Adobe-Handbuch) oder "Frame"
    var MELDUNG = true;
    var ORDNUNG = ["neutral", "aa", "d", "ee", "f", "l", "m", "oh", "r", "s", "uh", "w-oo"];
    var EXTRA = ["smile", "surprised"];

    var LOG = [];
    function log(t) { LOG.push(t); }
    function ende() {
        var ok = false;
        try {
            var f = new File(File($.fileName).parent.fsName + "/mund_komposition_log.txt");
            f.encoding = "UTF-8";
            if (f.open("w")) { f.write(LOG.join("\n")); f.close(); ok = true; }
        } catch (e) { ok = false; }
        if (MELDUNG || !ok) { alert(LOG.join("\n")); }
    }
    function norm(n) {
        var x = String(n).replace(/^\+/, "").replace(/\s+/g, "").toLowerCase();
        if (x === "ah") { x = "aa"; }
        if (x === "woo" || x === "w_oo" || x === "w-o") { x = "w-oo"; }
        return x;
    }
    function indexIn(arr, v) {
        for (var i = 0; i < arr.length; i++) { if (arr[i] === v) { return i; } }
        return -1;
    }
    function platziere(lyr, start, dauer) {
        lyr.startTime = 0;
        lyr.inPoint = 0;
        lyr.outPoint = start + dauer;
        lyr.inPoint = start;
    }

    var comp = app.project.activeItem;
    if (!(comp instanceof CompItem)) { log("FEHLER: Bitte die Mund-Komposition oeffnen."); ende(); return; }
    var A = (EINHEIT === "Frame") ? comp.frameDuration : 1;
    log("Mund-Komposition: " + comp.name + ", " + comp.frameRate + " fps, Abstand je Visem: " + (EINHEIT === "Frame" ? "1 Frame" : "1 Sekunde"));
    log("Bildrate muss der Character-Animator-Szene entsprechen.");

    app.beginUndoGroup("Mund-Komposition");
    try {
        var gebraucht = 12 * A + EXTRA.length * A;
        if (comp.duration < gebraucht) {
            comp.duration = gebraucht;
            log("OK: Kompositionsdauer auf " + gebraucht + " s erhoeht.");
        }
        var gefunden = {};
        for (var i = 1; i <= comp.numLayers; i++) {
            var l = comp.layer(i);
            var key = norm(l.name);
            var idx = indexIn(ORDNUNG, key);
            if (idx >= 0) {
                if (gefunden[key]) { log("WARNUNG: \"" + l.name + "\" doppelt, zweite Ebene nicht verschoben."); continue; }
                platziere(l, idx * A, A);
                gefunden[key] = true;
                log("OK: " + l.name + " -> " + (idx * A) + " s");
            } else {
                var ex = indexIn(EXTRA, key);
                if (ex >= 0) {
                    platziere(l, (12 + ex) * A, A);
                    log("OK: " + l.name + " hinter die Viseme gelegt (" + ((12 + ex) * A) + " s).");
                } else {
                    log("NICHT ZUGEORDNET: \"" + l.name + "\" (bleibt, wie sie ist).");
                }
            }
        }
        for (var o = 0; o < ORDNUNG.length; o++) {
            if (!gefunden[ORDNUNG[o]]) { log("FEHLT: Visem \"" + ORDNUNG[o] + "\""); }
        }
        log("");
        log("Naechste Schritte: Mund-Komposition in die Gesichts-Komposition legen, Zeitverzerrung aktivieren (Strg+Alt+T), Zeitmarke an den Anfang, in Character Animator Rechtsklick auf die Lip-Sync-Aufnahme > Copy Visemes for After Effects, in AE einfuegen, Keys auf Hold pruefen. Test mit \"Mama, Oma, Fee\".");
    } catch (e) {
        log("ABBRUCH: " + e.toString() + (e.line ? " (Zeile " + e.line + ")" : ""));
    }
    app.endUndoGroup();
    ende();
})();
