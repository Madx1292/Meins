/*
  Edy-Rig fuer After Effects (ExtendScript / ES3)

  Was es tut:
    1. Stellt die Expression-Engine auf JavaScript.
    2. Legt das Nullobjekt "Steuerung" mit Reglern an (fehlende Regler werden
       ergaenzt, vorhandene bleiben unangetastet).
    3. Setzt den Ankerpunkt der ausgewaehlten Koerper-Ebene an die Unterkante
       Mitte, ohne dass die Ebene springt (nur wenn sicher moeglich).
    4. Skalierung: Stauchen/Strecken mit Volumenerhalt aus Regler, Akzenten auf
       Kompositionsmarkern "A"/"a" (mit Vorbereitung) und optional Ton.
    5. Drehung: Neigung auf jedem Akzent, Seite wechselt von Akzent zu Akzent.
    6. Bart: Liegt in der Koerper-Unterkomposition (oder tiefer) eine Ebene
       "Bart"/"Beard", bekommt sie Ankerpunkt oben Mitte und eine Expression,
       die der Koerperbewegung nachschleppt.
    7. Schreibt ein Protokoll "edy_rig_log.txt" neben dieses Skript.

  Aufruf: Szenen-Komposition oeffnen, die Koerper-Ebene (Unterkomposition mit
  aufgedrucktem Gesicht) auswaehlen, dann
    Datei > Skripten > Skriptdatei ausfuehren
  oder
    "...\Support Files\AfterFX.exe" -r "C:\Pfad\edy_rig.jsx"

  Vorhandene Expressions auf Skalierung/Drehung werden NICHT ueberschrieben,
  ausser UEBERSCHREIBEN = true. Alles laeuft in einer Rueckgaengig-Gruppe.
  Noch nicht in After Effects getestet: zuerst an einer Projektkopie ausfuehren.
*/

(function edyRig() {
    // ---------- Einstellungen ----------
    var MELDUNG = true;          // false = kein Dialog am Ende (fuer Automatisierung)
    var UEBERSCHREIBEN = false;  // true = vorhandene Expressions ersetzen
    var ANKER_SETZEN = true;     // Ankerpunkt an die Unterkante setzen
    var STEUERUNG = "Steuerung";
    var REGLER = [
        ["Stauchen %", 0],
        ["Akzent A %", 4],
        ["Akzent a %", 1.5],
        ["Vorbereitung %", 50],
        ["Akzent Frequenz", 3],
        ["Akzent Abklingen", 6],
        ["Vorlauf Frames", 4],
        ["Neigung Grad pro Prozent", 1.5],
        ["Neigung Richtung", 1],
        ["Ton-Anteil %", 0],
        ["Ton unten", 4],
        ["Ton oben", 14],
        ["Bart Nachlauf Frames", 3],
        ["Bart Zug Grad pro px", 0.05]
    ];

    var LOG = [];
    function log(t) { LOG.push(t); }
    function schreibeLog() {
        var ok = false;
        try {
            var f = new File(File($.fileName).parent.fsName + "/edy_rig_log.txt");
            f.encoding = "UTF-8";
            if (f.open("w")) { f.write(LOG.join("\n")); f.close(); ok = true; }
        } catch (e) { ok = false; }
        return ok;
    }
    function ende() {
        var ok = schreibeLog();
        if (MELDUNG || !ok) { alert(LOG.join("\n")); }
    }
    function esc(s) { return String(s).replace(/\\/g, "\\\\").replace(/"/g, "\\\""); }
    function findeEbene(c, name) {
        for (var i = 1; i <= c.numLayers; i++) { if (c.layer(i).name === name) { return c.layer(i); } }
        return null;
    }
    function findeEffekt(gruppe, name) {
        for (var i = 1; i <= gruppe.numProperties; i++) { if (gruppe.property(i).name === name) { return gruppe.property(i); } }
        return null;
    }
    function kompNameEindeutig(name) {
        var n = 0;
        for (var i = 1; i <= app.project.numItems; i++) {
            var it = app.project.item(i);
            if (it instanceof CompItem && it.name === name) { n++; }
        }
        return n === 1;
    }
    function setzeExpression(prop, text, wo) {
        if (!prop.canSetExpression) { log("WARNUNG: " + wo + ": Expression nicht moeglich."); return; }
        if (prop.expression !== "" && !UEBERSCHREIBEN) {
            log("UEBERSPRUNGEN: " + wo + " hat schon eine Expression (UEBERSCHREIBEN = true zum Ersetzen).");
            return;
        }
        prop.expression = text;
        if (prop.expressionError && prop.expressionError !== "") {
            log("FEHLER in " + wo + ": " + prop.expressionError);
        } else {
            log("OK: Expression auf " + wo + ".");
        }
    }
    // Ankerpunkt auf Zielpunkt (Ebenenraum) setzen und Position ausgleichen
    function verschiebeAnker(lyr, ziel, wo) {
        var tr = lyr.property("ADBE Transform Group");
        var ap = tr.property("ADBE Anchor Point");
        var pos = tr.property("ADBE Position");
        var scl = tr.property("ADBE Scale");
        var rot = tr.property("ADBE Rotate Z");
        if (ap.numKeys > 0 || ap.expression !== "" || pos.dimensionsSeparated ||
            pos.numKeys > 0 || pos.expression !== "" || rot.value !== 0 || rot.numKeys > 0 ||
            scl.numKeys > 0) {
            log("HINWEIS: Ankerpunkt von " + wo + " nicht verschoben (Keys, Expression, Drehung oder getrennte Dimensionen). Bitte mit dem Ausschnitt-Werkzeug (Y) setzen.");
            return false;
        }
        var a = ap.value, p = pos.value, s = scl.value;
        var dx = (ziel[0] - a[0]) * s[0] / 100;
        var dy = (ziel[1] - a[1]) * s[1] / 100;
        var na = [ziel[0], ziel[1]];
        var np = [p[0] + dx, p[1] + dy];
        if (a.length > 2) { na.push(a[2]); }
        if (p.length > 2) { np.push(p[2]); }
        ap.setValue(na);
        pos.setValue(np);
        log("OK: Ankerpunkt von " + wo + " auf [" + Math.round(ziel[0]) + ", " + Math.round(ziel[1]) + "] gesetzt.");
        return true;
    }
    // Bart in verschachtelten Kompositionen suchen (Tiefe max. 4)
    function sucheBart(c, tiefe, versatz) {
        if (tiefe > 4) { return null; }
        var i, l;
        for (i = 1; i <= c.numLayers; i++) {
            l = c.layer(i);
            if (/^\+?\s*(bart|beard)\b/i.test(l.name)) { return { ebene: l, komp: c, versatz: versatz }; }
        }
        for (i = 1; i <= c.numLayers; i++) {
            l = c.layer(i);
            if (l.source && (l.source instanceof CompItem)) {
                var r = sucheBart(l.source, tiefe + 1, versatz + l.startTime);
                if (r) { return r; }
            }
        }
        return null;
    }

    // ---------- Vorpruefung ----------
    var comp = app.project.activeItem;
    if (!(comp instanceof CompItem)) { log("FEHLER: Keine Komposition aktiv. Szenen-Komposition oeffnen."); ende(); return; }
    if (comp.selectedLayers.length !== 1) { log("FEHLER: Bitte genau eine Ebene auswaehlen: den Koerper."); ende(); return; }
    var body = comp.selectedLayers[0];
    log("Komposition: " + comp.name + " (" + comp.frameRate + " fps), Koerper: " + body.name);

    app.beginUndoGroup("Edy-Rig");
    try {
        // 1) Expression-Engine
        if (app.project.expressionEngine !== "javascript-1.0") {
            app.project.expressionEngine = "javascript-1.0";
            log("OK: Expression-Engine auf JavaScript gestellt.");
        }

        // 2) Steuerung
        var ctrl = findeEbene(comp, STEUERUNG);
        if (!ctrl) {
            ctrl = comp.layers.addNull(comp.duration);
            ctrl.name = STEUERUNG;
            ctrl.guideLayer = true;
            log("OK: Nullobjekt \"" + STEUERUNG + "\" angelegt.");
        }
        for (var r = 0; r < REGLER.length; r++) {
            var fxg = ctrl.property("ADBE Effect Parade");
            if (!findeEffekt(fxg, REGLER[r][0])) {
                var sl = fxg.addProperty("ADBE Slider Control");   // macht fruehere Verweise ungueltig
                sl.name = REGLER[r][0];
                sl.property(1).setValue(REGLER[r][1]);
                log("OK: Regler \"" + REGLER[r][0] + "\" = " + REGLER[r][1]);
            }
        }

        // 3) Ankerpunkt unten Mitte
        if (ANKER_SETZEN) {
            var rect = body.sourceRectAtTime(comp.time, false);
            verschiebeAnker(body, [rect.left + rect.width / 2, rect.top + rect.height], body.name);
            if (body.source && (body.source instanceof CompItem)) {
                log("HINWEIS: Bei Unterkompositionen ist die Unterkante die Kompositionsgrenze. Steht der Koffer nicht buendig unten, Komposition auf den Inhalt zuschneiden oder Ankerpunkt von Hand an den Boden setzen.");
            }
        }

        // Gemeinsamer Expression-Kopf
        var S = esc(STEUERUNG);
        var kopf = [
            "var c = thisComp.layer(\"" + S + "\");",
            "function r(n) { return c.effect(n)(1).value; }",
            "var m = thisComp.marker;",
            "function staerke(k) {",
            "  if (k.comment === \"A\") { return r(\"Akzent A %\"); }",
            "  if (k.comment === \"a\") { return r(\"Akzent a %\"); }",
            "  return 0;",
            "}"
        ];

        // 4) Skalierung
        var skal = kopf.concat([
            "// Akzente: alle bisherigen ueberlagern (kein Abbrechen, kein Springen)",
            "var s = 0, fr = r(\"Akzent Frequenz\"), ab = r(\"Akzent Abklingen\");",
            "for (var i = 1; i <= m.numKeys; i++) {",
            "  var k = m.key(i);",
            "  if (k.time > time) { break; }",
            "  var t = time - k.time;",
            "  if (staerke(k) !== 0 && ab * t < 12) {",
            "    s += staerke(k) * Math.sin(fr * 2 * Math.PI * t) * Math.exp(-ab * t);",
            "  }",
            "}",
            "// Vorbereitung: kurze Streckung vor dem naechsten Akzent",
            "var lead = framesToTime(r(\"Vorlauf Frames\"));",
            "for (var j = 1; j <= m.numKeys; j++) {",
            "  var kn = m.key(j);",
            "  if (kn.time > time && staerke(kn) !== 0) {",
            "    var bis = kn.time - time;",
            "    if (lead > 0 && bis < lead) {",
            "      s -= r(\"Vorbereitung %\") / 100 * staerke(kn) * Math.sin(Math.PI * (1 - bis / lead));",
            "    }",
            "    break;",
            "  }",
            "}",
            "// Ton (optional): Ebene \"Audio Amplitude\", 3. Effekt = beide Kanaele",
            "var ton = 0;",
            "try {",
            "  var a = thisComp.layer(\"Audio Amplitude\").effect(3)(1);",
            "  ton = linear(a.smooth(0.15, 5), r(\"Ton unten\"), r(\"Ton oben\"), 0, r(\"Ton-Anteil %\"));",
            "} catch (err) { ton = 0; }",
            "var S = clamp(r(\"Stauchen %\") + s + ton, -40, 40);   // + gestaucht, - gestreckt",
            "var h = 100 - S;",
            "var w = 10000 / h;                                     // Flaeche bleibt gleich",
            "[value[0] * w / 100, value[1] * h / 100];"
        ]).join("\n");
        setzeExpression(body.property("ADBE Transform Group").property("ADBE Scale"), skal, body.name + " > Skalierung");

        // 5) Drehung
        var dreh = kopf.concat([
            "// Neigung auf jedem Akzent; Seite wechselt von Akzent zu Akzent",
            "var s = 0, nr = 0, fr = r(\"Akzent Frequenz\"), ab = r(\"Akzent Abklingen\");",
            "for (var i = 1; i <= m.numKeys; i++) {",
            "  var k = m.key(i);",
            "  if (k.time > time) { break; }",
            "  if (staerke(k) === 0) { continue; }",
            "  nr++;",
            "  var t = time - k.time;",
            "  var seite = (nr % 2 === 1) ? 1 : -1;",
            "  if (ab * t < 12) {",
            "    s += seite * staerke(k) * Math.sin(fr * 2 * Math.PI * t) * Math.exp(-ab * t);",
            "  }",
            "}",
            "value + s * r(\"Neigung Grad pro Prozent\") * r(\"Neigung Richtung\");"
        ]).join("\n");
        setzeExpression(body.property("ADBE Transform Group").property("ADBE Rotate Z"), dreh, body.name + " > Drehung");

        // 6) Bart
        if (body.source && (body.source instanceof CompItem)) {
            var fund = sucheBart(body.source, 1, body.startTime);
            if (fund) {
                var bart = fund.ebene;
                var br = bart.sourceRectAtTime(0, false);
                verschiebeAnker(bart, [br.left + br.width / 2, br.top], bart.name);
                if (!kompNameEindeutig(comp.name)) {
                    log("WARNUNG: Kompositionsname \"" + comp.name + "\" kommt mehrfach vor. comp() trifft dann evtl. die falsche. Bitte eindeutig benennen und Skript erneut ausfuehren.");
                }
                var bartExpr = [
                    "// Bart schleppt der Koerperbewegung in der Szene nach",
                    "var szene = comp(\"" + esc(comp.name) + "\");",
                    "var koerper = szene.layer(\"" + esc(body.name) + "\");",
                    "var c = szene.layer(\"" + S + "\");",
                    "var d = framesToTime(c.effect(\"Bart Nachlauf Frames\")(1).value);",
                    "var zugK = c.effect(\"Bart Zug Grad pro px\")(1).value;",
                    "var T = time + " + fund.versatz + ";   // Zeit der Szene",
                    "var rt = koerper.transform.rotation;",
                    "var p = koerper.transform.position;",
                    "var nach = rt.valueAtTime(T - d) - rt.valueAtTime(T);",
                    "var zug = (p.valueAtTime(T)[0] - p.valueAtTime(T - d)[0]) * zugK;",
                    "value + nach + zug;"
                ].join("\n");
                setzeExpression(bart.property("ADBE Transform Group").property("ADBE Rotate Z"), bartExpr, fund.komp.name + " > " + bart.name + " > Drehung");
                log("HINWEIS: Bart-Ankerpunkt sitzt oben Mitte. Haengt der Bart woanders an, mit Y nachsetzen.");
            } else {
                log("HINWEIS: Keine Ebene \"Bart\"/\"Beard\" in der Koerper-Unterkomposition gefunden.");
            }
        }

        log("");
        log("Naechste Schritte:");
        log("- Kompositionsmarker setzen (ohne ausgewaehlte Ebene Ziffernblock-* beim Abspielen) und benennen: A = Hauptakzent, a = Nebenakzent. Marker an den Anfang der betonten Silbe; die staerkste Stauchung kommt ca. 2 Frames spaeter.");
        log("- Regler auf \"" + STEUERUNG + "\" einstellen und keyen (Stauchen % fuer gehaltene Posen).");
        log("- Ton optional: Sprecher-Ton in eigener Komposition in Keyframes umwandeln, Ebene \"Audio Amplitude\" in die Szene kopieren, Ton-Anteil % auf 1-3, Ton unten/oben aus dem Diagramm ablesen.");
        log("- Bewegungsunschaerfe an (Ebene + Komposition), erst nach finalem Timing beurteilen.");
    } catch (e) {
        log("ABBRUCH: " + e.toString() + (e.line ? " (Zeile " + e.line + ")" : ""));
    }
    app.endUndoGroup();
    ende();
})();
