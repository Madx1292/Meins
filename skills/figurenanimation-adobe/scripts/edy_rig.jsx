/*
  Edy-Rig fuer After Effects (ExtendScript / ES3)

  Idee: Marker tragen eine Geste mit Bedeutung ("kippen r", "sacken",
  "zurueck l schnell" ...). Ein Gesten-Kern rechnet daraus Kanaele auf dem
  Nullobjekt "Steuerung" aus (Neigung, Hoehe, Naehe, X, Y, Brauen). Edy geht
  von Haltung zu Haltung, jede Geste wird etwas anders gespielt, und die
  Brauen fuehren. Alte Marker "A"/"a" funktionieren weiter (= betonen).

  Was es tut:
    1. Stellt die Expression-Engine auf JavaScript.
    2. Legt das Nullobjekt "Steuerung" mit Reglern und Kanaelen an (fehlende
       Regler werden ergaenzt, vorhandene bleiben unangetastet).
    3. Setzt den Ankerpunkt der ausgewaehlten Koerper-Ebene an die Unterkante
       Mitte, ohne dass die Ebene springt (nur wenn sicher moeglich).
    4. Skalierung, Drehung, Position der Koerper-Ebene lesen die Kanaele
       (mit Volumenerhalt beim Stauchen). Eigene Keys bleiben wirksam.
    5. Bart: Ebene "Bart"/"Beard" in der Koerper-Unterkomposition bekommt
       Ankerpunkt oben Mitte; Drehung und Skalierung haengen dem Ansatz in
       der Szene nach (Neigen, Wege, Stauchen, Huepfen).
    6. Brauen: Ebenen mit "Braue"/"Brow" im Namen heben und senken sich mit
       dem Kanal Brauen; links und rechts ungleich und 1 Frame versetzt.
    7. Kiefer: Liegt in der Koerper-Unterkomposition eine Mund-Ebene ("Mund"/
       "Mouth", Unterkomposition mit Zeitverzerrung aus "Copy Visemes for After
       Effects"), bekommt sie die 3D-Punkt-Steuerung "Mund Werte" [Kiefer,
       Schnurrbart hoch, Schnurrbart breit] je Visem. Der Bart wird bei offenen
       Vokalen laenger (er ist der Kiefer), der Schnurrbart ("Schnurrbart"/
       "Mustache") hebt sich, drueckt bei M/B/P nach unten und wird bei U/O schmal.
    8. Schreibt ein Protokoll "edy_rig_log.txt" neben dieses Skript.

  Aufruf: Szenen-Komposition oeffnen, die Koerper-Ebene (Unterkomposition mit
  aufgedrucktem Gesicht) auswaehlen, dann
    Datei > Skripten > Skriptdatei ausfuehren
  oder
    "...\Support Files\AfterFX.exe" -r "C:\Pfad\edy_rig.jsx"

  Vorhandene Expressions werden NICHT ueberschrieben, ausser
  UEBERSCHREIBEN = true (noetig beim Umstieg vom alten Rig mit "Akzent A %").
  Alles laeuft in einer Rueckgaengig-Gruppe.
  Noch nicht in After Effects getestet: zuerst an einer Projektkopie ausfuehren.
  Der Gesten-Kern (KERN unten) ist dieselbe Expression wie in
  assets/gesten_kern_expression.js; bei Aenderungen beide anpassen.
*/

(function edyRig() {
    // ---------- Einstellungen ----------
    var MELDUNG = true;          // false = kein Dialog am Ende (fuer Automatisierung)
    var UEBERSCHREIBEN = false;  // true = vorhandene Expressions ersetzen
    var ANKER_SETZEN = true;     // Ankerpunkt an die Unterkante setzen
    var BRAUEN = true;           // Brauen mit dem Kanal Brauen verbinden
    var STEUERUNG = "Steuerung";
    var REGLER = [
        ["Gesten Staerke %", 100],     // alle Gesten groesser/kleiner
        ["Gesten Tempo %", 100],       // > 100 schneller, < 100 ruhiger
        ["Variation %", 20],           // wie stark jede Geste von der Vorlage abweicht
        ["Vorbereitung %", 30],        // Ausholen vor schnellen Gesten
        ["Nachgeben %", 10],           // Haltung sinkt nach dem Ankommen noch etwas nach
        ["Ueberschwingen %", 100],     // Anteil des Ueberschwingens jeder Geste
        ["Vorlauf zum Ton Frames", 3], // Bewegung kommt so viele Frames vor dem Marker an
        ["Weg px", 20],                // Pixel je Weg-Einheit (X, Y, Hoehe des Hopsers)
        ["Stauchen %", 0],             // von Hand keyen: gehaltene Grundhaltung
        ["Ton-Anteil %", 0],
        ["Ton unten", 4],
        ["Ton oben", 14],
        ["Bart Nachlauf Frames", 3],
        ["Bart Zug Grad pro px", 0.2],  // Drehung je px, die der Ansatz in d Frames wandert
        ["Bart Dehnen % pro px", 0.15], // Laengenfedern je px senkrechter Weg des Ansatzes
        ["Brauen Vorlauf Frames", 2],
        ["Brauen px", 6],
        ["Kiefer Dehnen %", 6],         // Bart wird bei weit offenem Mund so viel laenger
        ["Schnurrbart px", 4],          // Schnurrbart hebt sich bei offenem Mund, drueckt bei M/B/P
        ["Schnurrbart breit %", 5],     // Schnurrbart breiter bei E/I, schmaler bei U/O
        ["Mund Glaetten Frames", 1]     // Kiefer gleitet ueber so viele Frames (Mundbild wechselt hart)
    ];
    // Kanal-Regler: Name, Kanal-Kennung, Vorlauf in Frames (Expression-Text).
    // Die Kanaele erreichen ihren Gipfel versetzt (Hoehe zuerst, Neigung 1 Frame,
    // Naehe und X 2 Frames spaeter, Brauen vorher): alles im selben Frame wirkt mechanisch.
    var KANAELE = [
        ["Kanal Neigung", "R", "-1"],
        ["Kanal Hoehe", "H", "0"],
        ["Kanal Naehe", "N", "-2"],
        ["Kanal X", "X", "-2"],
        ["Kanal Y", "Y", "0"],
        ["Kanal Brauen", "B", "r(\"Brauen Vorlauf Frames\")"]
    ];
    var KERN = [
        "// Edy Gesten-Kern: liest die Kompositionsmarker und rechnet EINEN Kanal aus.",
        "// Marker-Kommentar: Geste [l|r] [Staerke] [schnell|langsam]; mehrere mit \"+\".",
        "// Gesten: betonen nicken kippen aufrichten sacken vor zurueck zeigen mitte",
        "//         schuetteln huepfen lachen. Alte Marker: A = betonen 1, a = betonen 0.4.",
        "// Der Marker sitzt dort, wo die Geste ANKOMMT (Vokal des Worts).",
        "var KANAL = \"__KANAL__\";  // R Neigung (Grad), H Hoehe (% gestaucht), N Naehe (%), X/Y (Weg), B Brauen",
        "var c = thisComp.layer(\"__STEUERUNG__\");",
        "function r(n) { return c.effect(n)(1).value; }",
        "var fd = thisComp.frameDuration;",
        "var VORLAUF = __VORLAUF__;          // Frames, die dieser Kanal frueher (+) oder spaeter (-) reagiert",
        "// Bild kommt vor dem Ton: der Gipfel liegt \"Vorlauf zum Ton\" Frames vor dem Marker",
        "var jetzt = time + (VORLAUF + r(\"Vorlauf zum Ton Frames\")) * fd;",
        "var ST = r(\"Gesten Staerke %\") / 100;",
        "var TE = Math.max(r(\"Gesten Tempo %\"), 10) / 100;",
        "var VA = r(\"Variation %\") / 100;",
        "var VB = r(\"Vorbereitung %\") / 100;",
        "var NG = r(\"Nachgeben %\") / 100;",
        "var UE = r(\"Ueberschwingen %\") / 100;",
        "",
        "// typ P = Haltung (bleibt), S = Akzent (kommt zurueck), W = Folge (Schuetteln,",
        "// Fegen), J = Huepfen, L = Lachen. T = Frames bis zum Gipfel, o = Ueberschwingen,",
        "// h = Frames halten, zu = Rueckweg im Verhaeltnis zu T, aus = Ausholen-Faktor.",
        "// R Grad, H/N Prozent (H + gestaucht, - gestreckt), X/Y Weg-Einheiten, B Brauen.",
        "var G = {",
        "  betonen:    { typ: \"S\", H: -1.5, B: 0.5, T: 4, o: 0.1, h: 2, zu: 2.5 },   // weich, nach oben",
        "  hart:       { typ: \"S\", H: -3, N: 1, B: 1, T: 3, o: 0.3, h: 6, zu: 1.3, aus: 1.6 },",
        "  nicken:     { typ: \"S\", H: 3, T: 4, o: 0.2, h: 2, zu: 1.6 },",
        "  kippen:     { typ: \"P\", R: 5, B: 0.6, T: 12, o: 0.1 },",
        "  aufrichten: { typ: \"P\", H: -3, N: 1, B: 1, T: 10, o: 0.12 },",
        "  sacken:     { typ: \"P\", H: 3, N: -1, B: -0.6, T: 20, o: 0.03 },",
        "  vor:        { typ: \"P\", H: 1, N: 3, B: -0.3, T: 14, o: 0.08 },",
        "  zurueck:    { typ: \"P\", H: -2, N: -2, R: 3, X: 0.7, B: 1.2, T: 6, o: 0.2 },",
        "  zeigen:     { typ: \"P\", R: 3, X: 1, B: 0.4, T: 10, o: 0.1 },",
        "  denken:     { typ: \"P\", R: 2.5, H: 0.8, N: -1, B: -0.5, T: 20, o: 0.03 },",
        "  mitte:      { typ: \"P\", T: 14, o: 0.06 },",
        "  schuetteln: { typ: \"W\", R: 3, B: -0.4, T: 5, o: 0.1, folge: [1, -1.8, 1.5, -1.0, 0.3] },",
        "  fegen:      { typ: \"W\", R: 3, X: 0.5, B: 0.3, T: 12, o: 0.05, folge: [-1, 2, -1] },",
        "  huepfen:    { typ: \"J\", H: 6, Y: 2, B: 0.8, T: 5, o: 0.2 },",
        "  lachen:     { typ: \"L\", H: 2, B: 0.6, T: 2, o: 0.1 }",
        "};",
        "var ALIAS = { betone: \"betonen\", akzent: \"betonen\", nick: \"nicken\", nicke: \"nicken\",",
        "  kipp: \"kippen\", kippe: \"kippen\", neigen: \"kippen\", strecken: \"aufrichten\",",
        "  sinken: \"sacken\", vorlehnen: \"vor\", zurueckweichen: \"zurueck\", weg: \"zurueck\",",
        "  staunen: \"zurueck\", zeig: \"zeigen\", ueberlegen: \"denken\", neutral: \"mitte\",",
        "  schuettel: \"schuetteln\", nein: \"schuetteln\", alle: \"fegen\", hopp: \"huepfen\",",
        "  huepf: \"huepfen\", sprung: \"huepfen\", lach: \"lachen\" };",
        "",
        "function norm(s) {",
        "  return String(s).toLowerCase().replace(/\\u00fc/g, \"ue\").replace(/\\u00e4/g, \"ae\")",
        "    .replace(/\\u00f6/g, \"oe\").replace(/\\u00df/g, \"ss\");",
        "}",
        "function zufall(n) { var x = Math.sin(n * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }",
        "function lies(txt) {                       // Marker-Kommentar -> Liste von Gesten",
        "  if (txt === \"A\") { return [{ n: \"betonen\", st: 1, dir: 0, tf: 1, ab: 1 }]; }",
        "  if (txt === \"a\") { return [{ n: \"betonen\", st: 0.4, dir: 0, tf: 1, ab: 1 }]; }",
        "  var teile = norm(txt).split(\"+\"), aus = [];",
        "  for (var p = 0; p < teile.length; p++) {",
        "    var w = teile[p].replace(/^\\s+|\\s+$/g, \"\").split(/\\s+/);",
        "    var name = ALIAS.hasOwnProperty(w[0]) ? ALIAS[w[0]] : w[0];",
        "    if (!G.hasOwnProperty(name)) { continue; }",
        "    var e = { n: name, st: 1, dir: 0, tf: 1, ab: 1 };",
        "    for (var q = 1; q < w.length; q++) {",
        "      if (w[q] === \"l\" || w[q] === \"links\") { e.dir = -1; }",
        "      else if (w[q] === \"r\" || w[q] === \"rechts\") { e.dir = 1; }",
        "      else if (w[q] === \"schnell\") { e.tf = 0.7; }",
        "      else if (w[q] === \"langsam\") { e.tf = 1.5; }",
        "      else if (w[q] === \"runter\" || w[q] === \"ab\") { e.ab = -1; }",
        "      else { var z = parseFloat(w[q].replace(\",\", \".\")); if (!isNaN(z)) { e.st = z; } }",
        "    }",
        "    aus.push(e);",
        "  }",
        "  return aus;",
        "}",
        "function stufe(tau, Tf, o) {               // weiche Stufe 0 -> 1, Gipfel nach Tf Frames",
        "  if (tau <= 0) { return 0; }",
        "  var Tp = Math.max(Tf, 1) * fd;",
        "  if (tau > 25 * Tp) { return 1; }",
        "  o = Math.min(Math.max(o, 0.005), 0.6);",
        "  var L = Math.log(o), z = -L / Math.sqrt(Math.PI * Math.PI + L * L);",
        "  var wd = Math.PI / Tp, w0 = wd / Math.sqrt(1 - z * z);",
        "  return 1 - Math.exp(-z * w0 * tau) * (Math.cos(wd * tau) + z * w0 / wd * Math.sin(wd * tau));",
        "}",
        "function sinken(tau) {                     // langsames Nachgeben in die Haltung, ohne Ruck",
        "  if (tau <= 0) { return 0; }",
        "  var u = tau / 1.2;",
        "  return u > 30 ? 1 : 1 - (1 + u) * Math.exp(-u);",
        "}",
        "function wert(g, e, K, seite) {            // Anteil einer Geste an diesem Kanal",
        "  var v = g.hasOwnProperty(K) ? g[K] : 0;",
        "  if (K === \"R\" || K === \"X\") { v *= (e.dir !== 0 ? e.dir : seite); }",
        "  if (K === \"H\" || K === \"N\") { v *= e.ab; }",
        "  return v * e.st;",
        "}",
        "",
        "// Marker einlesen (zeitlich sortiert); Haltungen mit Dauer kehren danach zur Mitte",
        "var m = thisComp.marker, ev = [], seite = 0;",
        "for (var i = 1; i <= m.numKeys; i++) {",
        "  var k = m.key(i);",
        "  if (k.time - 3 / TE > jetzt) { break; }",
        "  var gs = lies(k.comment);",
        "  if (gs.length === 0) { continue; }",
        "  var sd = Math.round(k.time * 100);",
        "  var fa = ST * (1 + VA * (2 * zufall(sd + 1) - 1));          // Groesse streut",
        "  var ft = (1 + 0.8 * VA * (2 * zufall(sd + 2) - 1)) / TE;    // Tempo streut",
        "  if (seite === 0) { seite = zufall(sd + 3) < 0.5 ? -1 : 1; }  // Seite, wenn keine angegeben:",
        "  else if (zufall(sd + 3) < 0.3) { seite = -seite; }           // meist dieselbe, kein Hin und Her",
        "  var sz = seite;",
        "  for (var g1 = 0; g1 < gs.length; g1++) { if (gs[g1].dir !== 0) { seite = gs[g1].dir; } }",
        "  ev.push({ t: k.time, gs: gs, fa: fa, ft: ft, sz: sz });",
        "  var istHaltung = false;",
        "  for (var g0 = 0; g0 < gs.length; g0++) { if (G[gs[g0].n].typ === \"P\") { istHaltung = true; } }",
        "  if (istHaltung && k.duration > 0) {",
        "    ev.push({ t: k.time + k.duration, gs: [{ n: \"mitte\", st: 1, dir: 0, tf: 1, ab: 1 }], fa: ST, ft: 1 / TE, sz: 1 });",
        "  }",
        "}",
        "ev.sort(function (a, b) { return a.t - b.t; });",
        "",
        "var ziel = 0, s = 0, lead = 4;",
        "for (var j = 0; j < ev.length; j++) {",
        "  var E = ev[j], neu = null, Tn = 0, on = 0, aV = 0;",
        "  for (var q2 = 0; q2 < E.gs.length; q2++) {",
        "    var e = E.gs[q2], g = G[e.n], T = g.T * e.tf * E.ft, A = wert(g, e, KANAL, E.sz) * E.fa;",
        "    var ts = E.t - T * fd, tau = jetzt - ts, a = VB * Math.min(1, 5 / T) * (g.aus || 1);",
        "    if (g.typ !== \"P\" && e.st > 0) { A *= Math.sqrt(e.st); }   // Akzente: kleine bleiben klein (Staerke hoch 1,5)",
        "    if (g.typ === \"P\") {                   // neue Haltung (mehrere Haltungen addieren sich)",
        "      if (neu === null) { neu = 0; Tn = T; on = g.o * UE; aV = a; }",
        "      neu += A;",
        "    } else if (g.typ === \"S\") {            // Akzent: hin, halten, langsamer zurueck",
        "      if (KANAL === \"R\" && e.n === \"betonen\" && Math.abs(ziel) > 0.5) {",
        "        A = (ziel > 0 ? 1 : -1) * 0.5 * e.st * E.fa;   // Akzent vertieft die Haltung, kein Hin und Her",
        "      }",
        "      if (A !== 0) {",
        "        var t2 = tau - (T + g.h) * fd;",
        "        s += A * (stufe(tau, T, g.o * UE) - stufe(t2, g.zu * T, g.o * UE))",
        "           - a * A * (stufe(tau + lead * fd, lead, 0.01) - stufe(tau, T, g.o * UE));",
        "      }",
        "    } else if (g.typ === \"W\") {            // Folge: Schuetteln, Fegen (Marker = erster Ausschlag)",
        "      if (KANAL === \"R\" || KANAL === \"X\") {",
        "        for (var n = 0; n < g.folge.length; n++) { s += A * g.folge[n] * stufe(tau - n * T * fd, T, g.o * UE); }",
        "      } else if (A !== 0) {",
        "        s += A * (stufe(tau, T, 0.05) - stufe(tau - g.folge.length * T * fd, 1.5 * T, 0.05));",
        "      }",
        "    } else if (g.typ === \"J\") {            // Huepfen: Marker = Absprung",
        "      var u0 = jetzt - E.t, f = e.tf * E.ft, luft = 10 * f * fd;",
        "      if (KANAL === \"H\") {",
        "        s += A * (stufe(u0 + 6 * f * fd, 5 * f, 0.02) - 2 * stufe(u0 + 1.5 * f * fd, 3 * f, 0.02)",
        "           + stufe(u0 - 2 * f * fd, 4 * f, 0.02)",
        "           + 1.3 * stufe(u0 - luft + f * fd, 2 * f, 0.02) - 1.3 * stufe(u0 - luft - 2 * f * fd, 5 * f, 0.25));",
        "      } else if (KANAL === \"Y\") {",
        "        if (u0 > 0 && u0 < luft) { var uu = u0 / luft; s -= A * 4 * uu * (1 - uu); }",
        "      } else if (A !== 0) {",
        "        s += A * (stufe(u0 + 4 * f * fd, 4 * f, 0.1) - stufe(u0 - luft, 6 * f, 0.05));",
        "      }",
        "    } else if (g.typ === \"L\") {            // Lachen: drei kleine Stoesse",
        "      if (KANAL === \"H\") {",
        "        var lw = [1, 0.7, 0.45];",
        "        for (var n2 = 0; n2 < lw.length; n2++) {",
        "          var tl = tau - n2 * 4 * T * fd;",
        "          s += A * lw[n2] * (stufe(tl, T, g.o) - stufe(tl - (T + 1) * fd, T, g.o));",
        "        }",
        "      } else if (A !== 0) {",
        "        s += A * (stufe(tau, 3, 0.05) - stufe(tau - 12 * T * fd, 8, 0.05));",
        "      }",
        "    }",
        "  }",
        "  if (neu !== null) {                      // Haltungswechsel: Ausholen, Weg, Nachgeben",
        "    var D = neu - ziel;",
        "    if (D !== 0) {",
        "      var tsn = E.t - Tn * fd, tn = jetzt - tsn, S1 = stufe(tn, Tn, on);",
        "      s += D * ((1 - NG) * S1 + NG * sinken(tn)) - aV * D * (stufe(tn + lead * fd, lead, 0.01) - S1);",
        "    }",
        "    ziel = neu;",
        "  }",
        "}",
        "s;"
    ].join("\n");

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
    function ersetze(text, alt, neu) { return text.split(alt).join(neu); }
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
    // Ebenen in verschachtelten Kompositionen suchen (Tiefe max. 4)
    // kette = Unterkompositions-Ebenen von der Koerper-Komposition bis zur Fundstelle
    function sucheEbenen(c, muster, tiefe, versatz, aus, kette) {
        if (tiefe > 4) { return aus; }
        if (!kette) { kette = []; }
        var i, l;
        for (i = 1; i <= c.numLayers; i++) {
            l = c.layer(i);
            if (muster.test(l.name)) { aus.push({ ebene: l, komp: c, versatz: versatz, kette: kette }); }
        }
        for (i = 1; i <= c.numLayers; i++) {
            l = c.layer(i);
            if (l.source && (l.source instanceof CompItem)) {
                sucheEbenen(l.source, muster, tiefe + 1, versatz + l.startTime, aus, kette.concat([{ komp: c.name, ebene: l.name }]));
            }
        }
        return aus;
    }
    function zahl(v) { return String(Math.round(v * 1000) / 1000); }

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

        // 2) Steuerung mit Reglern und Kanaelen
        var ctrl = findeEbene(comp, STEUERUNG);
        if (!ctrl) {
            ctrl = comp.layers.addNull(comp.duration);
            ctrl.name = STEUERUNG;
            ctrl.guideLayer = true;
            log("OK: Nullobjekt \"" + STEUERUNG + "\" angelegt.");
        }
        var r, liste = REGLER.slice(0);
        for (r = 0; r < KANAELE.length; r++) { liste.push([KANAELE[r][0], 0]); }
        for (r = 0; r < liste.length; r++) {
            var fxg = ctrl.property("ADBE Effect Parade");
            if (!findeEffekt(fxg, liste[r][0])) {
                var sl = fxg.addProperty("ADBE Slider Control");   // macht fruehere Verweise ungueltig
                sl.name = liste[r][0];
                sl.property(1).setValue(liste[r][1]);
                log("OK: Regler \"" + liste[r][0] + "\" = " + liste[r][1]);
            }
        }
        // Umstieg vom alten Rig: dort hiess "Vorbereitung %" 50 = halber Akzent;
        // im Gesten-Kern ist 30 der Startwert.
        var altA = findeEffekt(ctrl.property("ADBE Effect Parade"), "Akzent A %");
        var vb = findeEffekt(ctrl.property("ADBE Effect Parade"), "Vorbereitung %");
        var bz = findeEffekt(ctrl.property("ADBE Effect Parade"), "Bart Zug Grad pro px");
        if (altA && bz && bz.property(1).numKeys === 0 && bz.property(1).value === 0.05) {
            bz.property(1).setValue(0.2);
            log("OK: \"Bart Zug Grad pro px\" vom alten Rig (0.05) auf 0.2 gesetzt (der Bart folgt jetzt seinem Ansatz in der Szene).");
        }
        if (altA && vb && vb.property(1).numKeys === 0 && vb.property(1).value === 50) {
            vb.property(1).setValue(30);
            log("OK: \"Vorbereitung %\" vom alten Rig (50) auf 30 gesetzt. Alte Regler (Akzent A %, Akzent a %, Akzent Frequenz, Akzent Abklingen, Vorlauf Frames, Neigung ...) werden nicht mehr gelesen und koennen geloescht werden.");
        }
        var S = esc(STEUERUNG);
        for (r = 0; r < KANAELE.length; r++) {
            var kfx = findeEffekt(ctrl.property("ADBE Effect Parade"), KANAELE[r][0]);
            var ktext = ersetze(ersetze(ersetze(KERN, "__KANAL__", KANAELE[r][1]), "__STEUERUNG__", S), "__VORLAUF__", KANAELE[r][2]);
            setzeExpression(kfx.property(1), ktext, STEUERUNG + " > " + KANAELE[r][0]);
        }

        // 3) Ankerpunkt unten Mitte
        if (ANKER_SETZEN) {
            var rect = body.sourceRectAtTime(comp.time, false);
            verschiebeAnker(body, [rect.left + rect.width / 2, rect.top + rect.height], body.name);
            if (body.source && (body.source instanceof CompItem)) {
                log("HINWEIS: Bei Unterkompositionen ist die Unterkante die Kompositionsgrenze. Steht der Koffer nicht buendig unten, Komposition auf den Inhalt zuschneiden oder Ankerpunkt von Hand an den Boden setzen.");
            }
        }

        // 4) Koerper liest die Kanaele
        var kopf = "var c = thisComp.layer(\"" + S + "\");\nfunction r(n) { return c.effect(n)(1).value; }\n";
        var skal = kopf + [
            "// Stauchen aus Kanal Hoehe + Grundhaltung + Ton (optional), Naehe als Groesse",
            "var ton = 0;",
            "try {",
            "  var a = thisComp.layer(\"Audio Amplitude\").effect(3)(1);",
            "  ton = linear(a.smooth(0.15, 5), r(\"Ton unten\"), r(\"Ton oben\"), 0, r(\"Ton-Anteil %\"));",
            "} catch (err) { ton = 0; }",
            "var S = clamp(r(\"Kanal Hoehe\") + r(\"Stauchen %\") + ton, -40, 40);  // + gestaucht, - gestreckt",
            "var h = 100 - S;",
            "var w = 10000 / h;                                  // Flaeche bleibt gleich",
            "var n = 1 + r(\"Kanal Naehe\") / 100;",
            "var e = [value[0] * w / 100 * n, value[1] * h / 100 * n];",
            "if (value.length > 2) { e.push(value[2]); }",
            "e;"
        ].join("\n");
        var tr = body.property("ADBE Transform Group");
        setzeExpression(tr.property("ADBE Scale"), skal, body.name + " > Skalierung");
        setzeExpression(tr.property("ADBE Rotate Z"), kopf + "value + r(\"Kanal Neigung\");", body.name + " > Drehung");
        var posText = kopf + [
            "var weg = r(\"Weg px\");",
            "var e = [value[0] + r(\"Kanal X\") * weg, value[1] + r(\"Kanal Y\") * weg];",
            "if (value.length > 2) { e.push(value[2]); }",
            "e;"
        ].join("\n");
        if (tr.property("ADBE Position").dimensionsSeparated) {
            log("HINWEIS: Position hat getrennte Dimensionen; X/Y-Gesten (zeigen, zurueck, huepfen) wirken nicht. Dimensionen zusammenlegen und Skript erneut ausfuehren.");
        } else {
            setzeExpression(tr.property("ADBE Position"), posText, body.name + " > Position");
        }

        if (!kompNameEindeutig(comp.name)) {
            log("WARNUNG: Kompositionsname \"" + comp.name + "\" kommt mehrfach vor. comp() trifft dann evtl. die falsche. Bitte eindeutig benennen und Skript erneut ausfuehren.");
        }

        // 5) Bart
        if (body.source && (body.source instanceof CompItem)) {
            var baerte = sucheEbenen(body.source, /^\+?\s*(bart|beard)\b/i, 1, body.startTime, []);
            if (baerte.length > 0) {
                var fund = baerte[0], bart = fund.ebene;
                var br = bart.sourceRectAtTime(0, false);
                verschiebeAnker(bart, [br.left + br.width / 2, br.top], bart.name);
                // Ansatz des Barts in Szenen-Pixeln, durch alle Unterkompositionen
                var kettenZeilen = [];
                for (var kk = fund.kette.length - 1; kk >= 0; kk--) {
                    kettenZeilen.push("  p = comp(\"" + esc(fund.kette[kk].komp) + "\").layer(\"" + esc(fund.kette[kk].ebene) + "\").toComp(p);");
                    if (!kompNameEindeutig(fund.kette[kk].komp)) { log("WARNUNG: Komposition \"" + fund.kette[kk].komp + "\" kommt mehrfach vor; der Bart liest evtl. die falsche."); }
                }
                var schwungExpr = [
                    "// Bart Schwung: wohin der Bart hinter seinem Ansatz zurueckhaengt.",
                    "// [0] = Grad Drehung, [1] = % Laenge; Drehung und Skalierung des Barts lesen das.",
                    "// Der Ansatz (Ankerpunkt) wird in der Szene gemessen: Neigen, Wege, Stauchen, Huepfen.",
                    "var szene = comp(\"" + esc(comp.name) + "\");",
                    "var koerper = szene.layer(\"" + esc(body.name) + "\");",
                    "var c = szene.layer(\"" + S + "\");",
                    "function r(n) { return c.effect(n)(1).value; }",
                    "var m = Math.max(1, Math.round(1.25 * r(\"Bart Nachlauf Frames\")));",
                    "var fd = thisComp.frameDuration;",
                    "var V = " + zahl(fund.versatz) + ";   // Szenenzeit = time + V",
                    "function ansatz(t) {",
                    "  var p = transform.position.valueAtTime(t - V);",
                    "  if (hasParent) { p = parent.toComp(p, t - V); }"
                ].concat(kettenZeilen).concat([
                    "  return koerper.toComp(p, t);",
                    "}",
                    "function weich(x, g) { return x / Math.sqrt(1 + (x / g) * (x / g)); }",
                    "var T = time + V;",
                    "var jetzt = ansatz(T);",
                    "// gewichteter Rueckblick: die Spitze zielt dorthin, wo der Ansatz vor etwa",
                    "// \"Bart Nachlauf Frames\" war; der kleine negative Teil danach laesst sie",
                    "// nach einem Halt einmal ueberschwingen",
                    "var sx = 0, sy = 0, sg = 0;",
                    "for (var i = 1; i <= 4 * m; i++) {",
                    "  var g = (i <= 2 * m) ? Math.sin(Math.PI * i / (2 * m)) : -0.1 * Math.sin(Math.PI * (i - 2 * m) / (2 * m));",
                    "  var q = ansatz(T - i * fd);",
                    "  sx += g * q[0]; sy += g * q[1]; sg += g;",
                    "}",
                    "var nx = sx / sg - jetzt[0];   // < 0: Ansatz bewegt sich nach rechts",
                    "var ny = sy / sg - jetzt[1];   // < 0: Ansatz bewegt sich nach unten",
                    "// nach rechts -> Spitze bleibt links -> Drehung im Uhrzeigersinn;",
                    "// nach unten -> Spitze kommt spaeter nach -> Bart kurz kuerzer",
                    "[weich(-nx * r(\"Bart Zug Grad pro px\"), 15), weich(ny * r(\"Bart Dehnen % pro px\"), 8)];"
                ]).join("\n");
                var bfx = bart.property("ADBE Effect Parade");
                if (!findeEffekt(bfx, "Bart Schwung")) {
                    var pc = bfx.addProperty("ADBE Point Control");   // macht fruehere Verweise ungueltig
                    pc.name = "Bart Schwung";
                    log("OK: Punkt-Steuerung \"Bart Schwung\" auf " + bart.name + " angelegt.");
                }
                setzeExpression(findeEffekt(bart.property("ADBE Effect Parade"), "Bart Schwung").property(1), schwungExpr, fund.komp.name + " > " + bart.name + " > Bart Schwung");
                var btg = bart.property("ADBE Transform Group");
                setzeExpression(btg.property("ADBE Rotate Z"), "value + effect(\"Bart Schwung\")(1).value[0];", fund.komp.name + " > " + bart.name + " > Drehung");
                var mundZeilen = ["var kj = 1;"];
                var muender = sucheEbenen(body.source, /^\+?\s*(mund|mouth)\b/i, 1, body.startTime, []);
                if (muender.length > 0) {
                    mundZeilen = [
                        "// Kiefer: bei offenen Vokalen wird der Bart laenger (der Bart ist der Kiefer)",
                        "var kj = 1;",
                        "try {",
                        "  var mw = comp(\"" + esc(muender[0].komp.name) + "\").layer(\"" + esc(muender[0].ebene.name) + "\").effect(\"Mund Werte\")(1);",
                        "  var cs = comp(\"" + esc(comp.name) + "\").layer(\"" + S + "\");",
                        "  kj = 1 + mw.valueAtTime(time + " + zahl(fund.versatz - muender[0].versatz) + ")[0] * cs.effect(\"Kiefer Dehnen %\")(1).value / 100;",
                        "} catch (err) { kj = 1; }"
                    ];
                }
                setzeExpression(btg.property("ADBE Scale"), [
                    "// Bart federt in der Laenge (Flaeche bleibt)",
                    "var k = 1 + effect(\"Bart Schwung\")(1).value[1] / 100;"
                ].concat(mundZeilen).concat([
                    "var e = [value[0] / (k * kj), value[1] * k * kj];",
                    "if (value.length > 2) { e.push(value[2]); }",
                    "e;"
                ]).join("\n"), fund.komp.name + " > " + bart.name + " > Skalierung");
                log("HINWEIS: Bart-Ankerpunkt sitzt oben Mitte. Haengt der Bart woanders an, mit Y nachsetzen.");
            } else {
                log("HINWEIS: Keine Ebene \"Bart\"/\"Beard\" in der Koerper-Unterkomposition gefunden.");
            }

            // 6) Brauen
            if (BRAUEN) {
                var brauen = sucheEbenen(body.source, /(braue|brow)/i, 1, body.startTime, []);
                var nb = 0;
                for (var b = 0; b < brauen.length && nb < 2; b++) {
                    var be = brauen[b].ebene;
                    if (be.source && (be.source instanceof CompItem) && /(brauen|brows)$/i.test(be.name)) { continue; }
                    var rechts = /(right|rechts|\br\b|_r\b)/i.test(be.name);
                    var brExpr = [
                        "// Braue: hebt und senkt sich mit dem Kanal Brauen (fuehrt den Koerper)",
                        "var c = comp(\"" + esc(comp.name) + "\").layer(\"" + S + "\");",
                        "var T = time + " + zahl(brauen[b].versatz) + ";   // Zeit der Szene",
                        "var spaet = framesToTime(" + (rechts ? "1" : "0") + ");   // rechte Braue 1 Frame spaeter",
                        "var px = c.effect(\"Brauen px\")(1).value * " + (rechts ? "0.8" : "1") + ";",
                        "var hoch = c.effect(\"Kanal Brauen\")(1).valueAtTime(T - spaet) * px;",
                        "var e = [value[0], value[1] - hoch];",
                        "if (value.length > 2) { e.push(value[2]); }",
                        "e;"
                    ].join("\n");
                    var bpos = be.property("ADBE Transform Group").property("ADBE Position");
                    if (bpos.dimensionsSeparated) { log("HINWEIS: " + be.name + ": Position mit getrennten Dimensionen, Braue nicht verbunden."); continue; }
                    setzeExpression(bpos, brExpr, brauen[b].komp.name + " > " + be.name + " > Position");
                    nb++;
                }
                if (nb === 0) { log("HINWEIS: Keine Brauen-Ebene (\"Braue\"/\"Brow\") gefunden; Brauen bleiben Handarbeit."); }
            }

            // 7) Kiefer und Schnurrbart aus den Visemen
            var mf = sucheEbenen(body.source, /^\+?\s*(mund|mouth)\b/i, 1, body.startTime, []);
            if (mf.length === 0) {
                log("HINWEIS: Keine Mund-Ebene (\"Mund\"/\"Mouth\") gefunden; Bart und Schnurrbart gehen beim Sprechen nicht mit.");
            } else {
                var mund = mf[0].ebene;
                if (!mund.timeRemapEnabled) {
                    log("HINWEIS: " + mund.name + " hat keine Zeitverzerrung. Erst die Viseme aus Character Animator einfuegen (ch-nach-ae.md), dann Skript erneut ausfuehren.");
                } else {
                    var mfx = mund.property("ADBE Effect Parade");
                    if (!findeEffekt(mfx, "Mund Werte")) {
                        var p3 = mfx.addProperty("ADBE Point3D Control");   // macht fruehere Verweise ungueltig
                        p3.name = "Mund Werte";
                        log("OK: 3D-Punkt-Steuerung \"Mund Werte\" auf " + mund.name + " angelegt.");
                    }
                    var mwExpr = [
                        "// Mund Werte je Visem: [Kiefer 0..1, Schnurrbart hoch -1..1, Schnurrbart breit -1..1]",
                        "// Reihenfolge wie Copy Visemes: Neutral Aa D Ee F L M Oh R S Uh W-Oo",
                        "var J = [0, 1, 0.2, 0.25, 0.1, 0.35, 0, 0.6, 0.3, 0.15, 0.45, 0.3];",
                        "var H = [0, 0.6, 0.1, 0.2, -0.15, 0.25, -0.35, 0.25, 0.1, 0.1, 0.2, 0.05];",
                        "var B = [0, 0.1, 0.25, 0.4, 0.1, 0.1, 0.05, -0.2, 0, 0.3, -0.25, -0.45];",
                        "var fdM = source.frameDuration;",
                        "function slot(t) {",
                        "  var v = timeRemap.valueAtTime(t);",
                        "  var s = Math.round(v >= 0.5 ? v : v / fdM);   // Sekunden oder Frames",
                        "  return (s < 0 || s > 11) ? 0 : s;             // Smile/Surprised = Neutral",
                        "}",
                        "var n = 1;",
                        "try { n = Math.round(comp(\"" + esc(comp.name) + "\").layer(\"" + S + "\").effect(\"Mund Glaetten Frames\")(1).value); } catch (err) { n = 1; }",
                        "var fd = thisComp.frameDuration, sj = 0, sh = 0, sb = 0, sg = 0;",
                        "for (var i = -n; i <= n; i++) {",
                        "  var g = n + 1 - Math.abs(i);",
                        "  var s = slot(time + i * fd);",
                        "  sj += g * J[s]; sh += g * H[s]; sb += g * B[s]; sg += g;",
                        "}",
                        "[sj / sg, sh / sg, sb / sg];"
                    ].join("\n");
                    setzeExpression(findeEffekt(mund.property("ADBE Effect Parade"), "Mund Werte").property(1), mwExpr, mf[0].komp.name + " > " + mund.name + " > Mund Werte");
                    var sbf = sucheEbenen(body.source, /(schnurrbart|mustache|moustache)/i, 1, body.startTime, []);
                    if (sbf.length === 0) {
                        log("HINWEIS: Keine Ebene \"Schnurrbart\"/\"Mustache\" gefunden. Tipp: Schnurrbart als eigene Ebene UEBER dem Mund, Ankerpunkt in der Mitte oben.");
                    } else {
                        var sb = sbf[0].ebene;
                        var dt = zahl(sbf[0].versatz - mf[0].versatz);
                        var mwRef = "comp(\"" + esc(mf[0].komp.name) + "\").layer(\"" + esc(mund.name) + "\").effect(\"Mund Werte\")(1).valueAtTime(time + " + dt + ")";
                        var csRef = "comp(\"" + esc(comp.name) + "\").layer(\"" + S + "\")";
                        var sbt = sb.property("ADBE Transform Group");
                        if (sbt.property("ADBE Position").dimensionsSeparated) {
                            log("HINWEIS: " + sb.name + ": Position mit getrennten Dimensionen, Schnurrbart nicht verbunden.");
                        } else {
                            setzeExpression(sbt.property("ADBE Position"), [
                                "// Schnurrbart hebt sich bei offenem Mund, drueckt bei M/B/P nach unten",
                                "var w = " + mwRef + ";",
                                "var px = " + csRef + ".effect(\"Schnurrbart px\")(1).value;",
                                "var e = [value[0], value[1] - w[1] * px];",
                                "if (value.length > 2) { e.push(value[2]); }",
                                "e;"
                            ].join("\n"), sbf[0].komp.name + " > " + sb.name + " > Position");
                        }
                        setzeExpression(sbt.property("ADBE Scale"), [
                            "// Schnurrbart breiter bei E/I, schmaler bei U/O",
                            "var w = " + mwRef + ";",
                            "var b = 1 + w[2] * " + csRef + ".effect(\"Schnurrbart breit %\")(1).value / 100;",
                            "var e = [value[0] * b, value[1]];",
                            "if (value.length > 2) { e.push(value[2]); }",
                            "e;"
                        ].join("\n"), sbf[0].komp.name + " > " + sb.name + " > Skalierung");
                    }
                    log("HINWEIS: Bart und Schnurrbart gehen jetzt mit dem Mund. Pruefen: Bei M/B/P schliesst sich alles, in Pausen steht der Kiefer still.");
                }
            }
        }

        log("");
        log("Naechste Schritte:");
        log("- Erst Regie: Text in Gedanken teilen, je Gedanke eine Haltung, je Satz hoechstens eine bedeutungstragende Geste, Stille einplanen.");
        log("- Kompositionsmarker setzen (Ziffernblock-* ohne ausgewaehlte Ebene) oder mit regie_marker.jsx aus einer Textliste anlegen.");
        log("  Kommentar = Geste: betonen, hart, nicken, kippen l/r, aufrichten, sacken, vor, zurueck l/r, zeigen l/r, denken, mitte,");
        log("  schuetteln, fegen l/r, huepfen, lachen; dahinter optional Staerke (0.5, 1.5), schnell/langsam, runter; mehrere mit \"+\".");
        log("  Marker auf den Vokal der betonten Silbe; die Bewegung kommt dort 3 Frames frueher an (Regler \"Vorlauf zum Ton Frames\").");
        log("  Hat ein Haltungs-Marker eine Dauer, loest sich die Haltung am Ende zur Mitte.");
        log("- Kanaele ansehen: Regler \"Kanal ...\" im Diagrammeditor. Zum Nachbessern von Hand: Animation > Keyframe-Assistent > Expression in Keyframes konvertieren.");
        log("- Bewegungsunschaerfe an (Ebene + Komposition), erst nach finalem Timing beurteilen.");
    } catch (e) {
        log("ABBRUCH: " + e.toString() + (e.line ? " (Zeile " + e.line + ")" : ""));
    }
    app.endUndoGroup();
    ende();
})();
