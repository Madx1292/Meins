/*
  Regie-Marker fuer After Effects (ExtendScript / ES3)

  MODUS = "einlesen": Liest eine Textliste (regie.txt neben diesem Skript oder
  per Dateidialog) und legt in der aktiven Komposition Kompositionsmarker an.
  MODUS = "ausgeben": Schreibt alle Kompositionsmarker der aktiven Komposition
  in "regie_aus_ae.txt" neben dieses Skript (zum Weitergeben oder Nachbessern).

  Format, eine Zeile je Marker (Zeilen mit # sind Notizen):
      Zeit   Kommentar               | Dauer
      0.62   aufrichten
      1,34   betonen 0.5
      0:02.90  kippen r              | 1.2
      0:00:03:18  zurueck l schnell
  Zeit: Sekunden (Punkt oder Komma), m:ss.xx oder Timecode h:mm:ss:ff.
  Dauer (optional, Sekunden): Haltungen mit Dauer loesen sich am Ende zur Mitte.
  Trennzeichen zwischen Zeit und Kommentar: Leerzeichen, Tab oder Semikolon.

  Braucht After Effects ab Version 17.1 (Kompositionsmarker per Skript).
  Ein Marker auf exakt derselben Zeit wird ersetzt. Alles in einer
  Rueckgaengig-Gruppe; Protokoll "regie_marker_log.txt" neben dem Skript.
  Noch nicht in After Effects getestet: zuerst an einer Projektkopie ausfuehren.
*/

(function regieMarker() {
    // ---------- Einstellungen ----------
    var MODUS = "einlesen";      // "einlesen" oder "ausgeben"
    var MELDUNG = true;          // false = kein Dialog am Ende
    var DATEI = "regie.txt";     // wird neben dem Skript gesucht, sonst Dialog

    var LOG = [];
    function log(t) { LOG.push(t); }
    var ordner = File($.fileName).parent.fsName;
    function ende() {
        try {
            var f = new File(ordner + "/regie_marker_log.txt");
            f.encoding = "UTF-8";
            if (f.open("w")) { f.write(LOG.join("\n")); f.close(); }
        } catch (e) {}
        if (MELDUNG) { alert(LOG.join("\n")); }
    }
    function trim(s) { return String(s).replace(/^\s+|\s+$/g, ""); }
    function zahl(s) { return parseFloat(String(s).replace(",", ".")); }
    function zeitLesen(s, fps) {
        s = trim(s);
        if (s.indexOf(":") < 0) { return zahl(s); }
        var t = s.split(":");
        if (t.length === 2) { return zahl(t[0]) * 60 + zahl(t[1]); }
        if (t.length === 3) { return zahl(t[0]) * 60 + zahl(t[1]) + zahl(t[2]) / fps; }
        if (t.length === 4) { return zahl(t[0]) * 3600 + zahl(t[1]) * 60 + zahl(t[2]) + zahl(t[3]) / fps; }
        return NaN;
    }
    function zweistellig(n) { return (n < 10 ? "0" : "") + n; }
    function timecode(t, fps) {
        var fr = Math.round(t * fps), f = fr % Math.round(fps), sek = Math.floor(fr / Math.round(fps));
        return Math.floor(sek / 3600) + ":" + zweistellig(Math.floor(sek / 60) % 60) + ":" + zweistellig(sek % 60) + ":" + zweistellig(f);
    }

    var comp = app.project.activeItem;
    if (!(comp instanceof CompItem)) { log("FEHLER: Keine Komposition aktiv. Szenen-Komposition oeffnen."); ende(); return; }
    if (!comp.markerProperty) { log("FEHLER: Diese After-Effects-Version kann Kompositionsmarker nicht per Skript setzen (ab 17.1)."); ende(); return; }
    var mp = comp.markerProperty, fps = comp.frameRate;

    if (MODUS === "ausgeben") {
        var zeilen = ["# Marker aus \"" + comp.name + "\" (" + fps + " fps): Sekunden  Timecode  Kommentar | Dauer"];
        for (var i = 1; i <= mp.numKeys; i++) {
            var mv = mp.keyValue(i), t = mp.keyTime(i);
            var z = (Math.round(t * 100) / 100) + "\t" + timecode(t, fps) + "\t" + mv.comment;
            if (mv.duration > 0) { z += " | " + (Math.round(mv.duration * 100) / 100); }
            zeilen.push(z);
        }
        var aus = new File(ordner + "/regie_aus_ae.txt");
        aus.encoding = "UTF-8";
        if (aus.open("w")) { aus.write(zeilen.join("\n")); aus.close(); log("OK: " + mp.numKeys + " Marker nach " + aus.fsName + " geschrieben."); }
        else { log("FEHLER: Konnte " + aus.fsName + " nicht schreiben."); }
        ende();
        return;
    }

    var quelle = new File(ordner + "/" + DATEI);
    if (!quelle.exists) { quelle = File.openDialog("Regie-Liste waehlen (Textdatei)"); }
    if (!quelle) { log("ABBRUCH: Keine Datei gewaehlt."); ende(); return; }
    quelle.encoding = "UTF-8";
    if (!quelle.open("r")) { log("FEHLER: Datei nicht lesbar: " + quelle.fsName); ende(); return; }
    var text = quelle.read();
    quelle.close();

    app.beginUndoGroup("Regie-Marker");
    var n = 0, nr = 0, zeilenListe = text.split(/\r\n|\r|\n/);
    try {
        for (var k = 0; k < zeilenListe.length; k++) {
            nr = k + 1;
            var zeile = trim(zeilenListe[k]);
            if (zeile === "" || zeile.charAt(0) === "#") { continue; }
            var dauer = 0, teil = zeile.split("|");
            if (teil.length > 1) { dauer = zahl(teil[1]); if (isNaN(dauer) || dauer < 0) { dauer = 0; } }
            var m = trim(teil[0]).match(/^(\S+)[\s;]+(.+)$/);
            if (!m) { log("UEBERSPRUNGEN Zeile " + nr + ": kein Kommentar: " + zeile); continue; }
            var t = zeitLesen(m[1].replace(/;$/, ""), fps);
            if (isNaN(t) || t < 0) { log("UEBERSPRUNGEN Zeile " + nr + ": Zeit nicht lesbar: " + m[1]); continue; }
            if (t > comp.duration) { log("WARNUNG Zeile " + nr + ": " + t + " s liegt hinter dem Kompositionsende."); }
            var neu = new MarkerValue(trim(m[2]));
            if (dauer > 0) { neu.duration = dauer; }
            mp.setValueAtTime(t, neu);
            n++;
        }
        log("OK: " + n + " Marker in \"" + comp.name + "\" gesetzt (" + fps + " fps).");
        log("Pruefen: Marker liegen auf dem Vokal, wo die Geste ankommen soll; Abstaende unregelmaessig; Stille eingeplant.");
    } catch (e) {
        log("ABBRUCH in Zeile " + nr + ": " + e.toString());
    }
    app.endUndoGroup();
    ende();
})();
