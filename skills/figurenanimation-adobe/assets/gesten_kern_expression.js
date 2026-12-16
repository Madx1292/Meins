// Gesten-Kern fuer After Effects (Expression, JavaScript-Engine)
// Gehoert auf einen Schieberegler der Ebene "Steuerung" (Effekte > Expression-
// Steuerungen > Schieberegler-Steuerung). Sechs Kopien, je Kanal eine; in den
// Zeilen "var KANAL" und "var VORLAUF" eintragen:
//   "Kanal Neigung"  KANAL "R", VORLAUF -1
//   "Kanal Hoehe"    KANAL "H", VORLAUF 0
//   "Kanal Naehe"    KANAL "N", VORLAUF -2
//   "Kanal X"        KANAL "X", VORLAUF -2
//   "Kanal Y"        KANAL "Y", VORLAUF 0
//   "Kanal Brauen"   KANAL "B", VORLAUF r("Brauen Vorlauf Frames")
// Dazu Schieberegler auf "Steuerung" mit genau diesen Namen und Startwerten:
//   Gesten Staerke % 100, Gesten Tempo % 100, Variation % 20, Vorbereitung % 30,
//   Nachgeben % 10, Ueberschwingen % 100, Vorlauf zum Ton Frames 3,
//   Weg px 20, Brauen Vorlauf Frames 2, Brauen px 6
// Koerper und Brauen lesen die Kanaele: references/expressions.md, Abschnitt 2b.
// Einfacher: scripts/edy_rig.jsx legt alles an. Bei Aenderungen am Kern beide
// Stellen anpassen (edy_rig.jsx enthaelt denselben Text als KERN).
// Geprueft in einer Simulation, noch nicht in After Effects gelaufen.

// Edy Gesten-Kern: liest die Kompositionsmarker und rechnet EINEN Kanal aus.
// Marker-Kommentar: Geste [l|r] [Staerke] [schnell|langsam]; mehrere mit "+".
// Gesten: betonen nicken kippen aufrichten sacken vor zurueck zeigen mitte
//         schuetteln huepfen lachen. Alte Marker: A = betonen 1, a = betonen 0.4.
// Der Marker sitzt dort, wo die Geste ANKOMMT (Vokal des Worts).
var KANAL = "R";  // R Neigung (Grad), H Hoehe (% gestaucht), N Naehe (%), X/Y (Weg), B Brauen
var c = thisComp.layer("Steuerung");
function r(n) { return c.effect(n)(1).value; }
var fd = thisComp.frameDuration;
var VORLAUF = -1;          // Frames, die dieser Kanal frueher (+) oder spaeter (-) reagiert
// Bild kommt vor dem Ton: der Gipfel liegt "Vorlauf zum Ton" Frames vor dem Marker
var jetzt = time + (VORLAUF + r("Vorlauf zum Ton Frames")) * fd;
var ST = r("Gesten Staerke %") / 100;
var TE = Math.max(r("Gesten Tempo %"), 10) / 100;
var VA = r("Variation %") / 100;
var VB = r("Vorbereitung %") / 100;
var NG = r("Nachgeben %") / 100;
var UE = r("Ueberschwingen %") / 100;

// typ P = Haltung (bleibt), S = Akzent (kommt zurueck), W = Folge (Schuetteln,
// Fegen), J = Huepfen, L = Lachen. T = Frames bis zum Gipfel, o = Ueberschwingen,
// h = Frames halten, zu = Rueckweg im Verhaeltnis zu T, aus = Ausholen-Faktor.
// R Grad, H/N Prozent (H + gestaucht, - gestreckt), X/Y Weg-Einheiten, B Brauen.
var G = {
  betonen:    { typ: "S", H: -1.5, B: 0.5, T: 4, o: 0.1, h: 2, zu: 2.5 },   // weich, nach oben
  hart:       { typ: "S", H: -3, N: 1, B: 1, T: 3, o: 0.3, h: 6, zu: 1.3, aus: 1.6 },
  nicken:     { typ: "S", H: 3, T: 4, o: 0.2, h: 2, zu: 1.6 },
  kippen:     { typ: "P", R: 5, B: 0.6, T: 12, o: 0.1 },
  aufrichten: { typ: "P", H: -3, N: 1, B: 1, T: 10, o: 0.12 },
  sacken:     { typ: "P", H: 3, N: -1, B: -0.6, T: 20, o: 0.03 },
  vor:        { typ: "P", H: 1, N: 3, B: -0.3, T: 14, o: 0.08 },
  zurueck:    { typ: "P", H: -2, N: -2, R: 3, X: 0.7, B: 1.2, T: 6, o: 0.2 },
  zeigen:     { typ: "P", R: 3, X: 1, B: 0.4, T: 10, o: 0.1 },
  denken:     { typ: "P", R: 2.5, H: 0.8, N: -1, B: -0.5, T: 20, o: 0.03 },
  mitte:      { typ: "P", T: 14, o: 0.06 },
  schuetteln: { typ: "W", R: 3, B: -0.4, T: 5, o: 0.1, folge: [1, -1.8, 1.5, -1.0, 0.3] },
  fegen:      { typ: "W", R: 3, X: 0.5, B: 0.3, T: 12, o: 0.05, folge: [-1, 2, -1] },
  huepfen:    { typ: "J", H: 6, Y: 2, B: 0.8, T: 5, o: 0.2 },
  lachen:     { typ: "L", H: 2, B: 0.6, T: 2, o: 0.1 }
};
var ALIAS = { betone: "betonen", akzent: "betonen", nick: "nicken", nicke: "nicken",
  kipp: "kippen", kippe: "kippen", neigen: "kippen", strecken: "aufrichten",
  sinken: "sacken", vorlehnen: "vor", zurueckweichen: "zurueck", weg: "zurueck",
  staunen: "zurueck", zeig: "zeigen", ueberlegen: "denken", neutral: "mitte",
  schuettel: "schuetteln", nein: "schuetteln", alle: "fegen", hopp: "huepfen",
  huepf: "huepfen", sprung: "huepfen", lach: "lachen" };

function norm(s) {
  return String(s).toLowerCase().replace(/\u00fc/g, "ue").replace(/\u00e4/g, "ae")
    .replace(/\u00f6/g, "oe").replace(/\u00df/g, "ss");
}
function zufall(n) { var x = Math.sin(n * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
function lies(txt) {                       // Marker-Kommentar -> Liste von Gesten
  if (txt === "A") { return [{ n: "betonen", st: 1, dir: 0, tf: 1, ab: 1 }]; }
  if (txt === "a") { return [{ n: "betonen", st: 0.4, dir: 0, tf: 1, ab: 1 }]; }
  var teile = norm(txt).split("+"), aus = [];
  for (var p = 0; p < teile.length; p++) {
    var w = teile[p].replace(/^\s+|\s+$/g, "").split(/\s+/);
    var name = ALIAS.hasOwnProperty(w[0]) ? ALIAS[w[0]] : w[0];
    if (!G.hasOwnProperty(name)) { continue; }
    var e = { n: name, st: 1, dir: 0, tf: 1, ab: 1 };
    for (var q = 1; q < w.length; q++) {
      if (w[q] === "l" || w[q] === "links") { e.dir = -1; }
      else if (w[q] === "r" || w[q] === "rechts") { e.dir = 1; }
      else if (w[q] === "schnell") { e.tf = 0.7; }
      else if (w[q] === "langsam") { e.tf = 1.5; }
      else if (w[q] === "runter" || w[q] === "ab") { e.ab = -1; }
      else { var z = parseFloat(w[q].replace(",", ".")); if (!isNaN(z)) { e.st = z; } }
    }
    aus.push(e);
  }
  return aus;
}
function stufe(tau, Tf, o) {               // weiche Stufe 0 -> 1, Gipfel nach Tf Frames
  if (tau <= 0) { return 0; }
  var Tp = Math.max(Tf, 1) * fd;
  if (tau > 25 * Tp) { return 1; }
  o = Math.min(Math.max(o, 0.005), 0.6);
  var L = Math.log(o), z = -L / Math.sqrt(Math.PI * Math.PI + L * L);
  var wd = Math.PI / Tp, w0 = wd / Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w0 * tau) * (Math.cos(wd * tau) + z * w0 / wd * Math.sin(wd * tau));
}
function sinken(tau) {                     // langsames Nachgeben in die Haltung, ohne Ruck
  if (tau <= 0) { return 0; }
  var u = tau / 1.2;
  return u > 30 ? 1 : 1 - (1 + u) * Math.exp(-u);
}
function wert(g, e, K, seite) {            // Anteil einer Geste an diesem Kanal
  var v = g.hasOwnProperty(K) ? g[K] : 0;
  if (K === "R" || K === "X") { v *= (e.dir !== 0 ? e.dir : seite); }
  if (K === "H" || K === "N") { v *= e.ab; }
  return v * e.st;
}

// Marker einlesen (zeitlich sortiert); Haltungen mit Dauer kehren danach zur Mitte
var m = thisComp.marker, ev = [], seite = 0;
for (var i = 1; i <= m.numKeys; i++) {
  var k = m.key(i);
  if (k.time - 3 / TE > jetzt) { break; }
  var gs = lies(k.comment);
  if (gs.length === 0) { continue; }
  var sd = Math.round(k.time * 100);
  var fa = ST * (1 + VA * (2 * zufall(sd + 1) - 1));          // Groesse streut
  var ft = (1 + 0.8 * VA * (2 * zufall(sd + 2) - 1)) / TE;    // Tempo streut
  if (seite === 0) { seite = zufall(sd + 3) < 0.5 ? -1 : 1; }  // Seite, wenn keine angegeben:
  else if (zufall(sd + 3) < 0.3) { seite = -seite; }           // meist dieselbe, kein Hin und Her
  var sz = seite;
  for (var g1 = 0; g1 < gs.length; g1++) { if (gs[g1].dir !== 0) { seite = gs[g1].dir; } }
  ev.push({ t: k.time, gs: gs, fa: fa, ft: ft, sz: sz });
  var istHaltung = false;
  for (var g0 = 0; g0 < gs.length; g0++) { if (G[gs[g0].n].typ === "P") { istHaltung = true; } }
  if (istHaltung && k.duration > 0) {
    ev.push({ t: k.time + k.duration, gs: [{ n: "mitte", st: 1, dir: 0, tf: 1, ab: 1 }], fa: ST, ft: 1 / TE, sz: 1 });
  }
}
ev.sort(function (a, b) { return a.t - b.t; });

var ziel = 0, s = 0, lead = 4;
for (var j = 0; j < ev.length; j++) {
  var E = ev[j], neu = null, Tn = 0, on = 0, aV = 0;
  for (var q2 = 0; q2 < E.gs.length; q2++) {
    var e = E.gs[q2], g = G[e.n], T = g.T * e.tf * E.ft, A = wert(g, e, KANAL, E.sz) * E.fa;
    var ts = E.t - T * fd, tau = jetzt - ts, a = VB * Math.min(1, 5 / T) * (g.aus || 1);
    if (g.typ !== "P" && e.st > 0) { A *= Math.sqrt(e.st); }   // Akzente: kleine bleiben klein (Staerke hoch 1,5)
    if (g.typ === "P") {                   // neue Haltung (mehrere Haltungen addieren sich)
      if (neu === null) { neu = 0; Tn = T; on = g.o * UE; aV = a; }
      neu += A;
    } else if (g.typ === "S") {            // Akzent: hin, halten, langsamer zurueck
      if (KANAL === "R" && e.n === "betonen" && Math.abs(ziel) > 0.5) {
        A = (ziel > 0 ? 1 : -1) * 0.5 * e.st * E.fa;   // Akzent vertieft die Haltung, kein Hin und Her
      }
      if (A !== 0) {
        var t2 = tau - (T + g.h) * fd;
        s += A * (stufe(tau, T, g.o * UE) - stufe(t2, g.zu * T, g.o * UE))
           - a * A * (stufe(tau + lead * fd, lead, 0.01) - stufe(tau, T, g.o * UE));
      }
    } else if (g.typ === "W") {            // Folge: Schuetteln, Fegen (Marker = erster Ausschlag)
      if (KANAL === "R" || KANAL === "X") {
        for (var n = 0; n < g.folge.length; n++) { s += A * g.folge[n] * stufe(tau - n * T * fd, T, g.o * UE); }
      } else if (A !== 0) {
        s += A * (stufe(tau, T, 0.05) - stufe(tau - g.folge.length * T * fd, 1.5 * T, 0.05));
      }
    } else if (g.typ === "J") {            // Huepfen: Marker = Absprung
      var u0 = jetzt - E.t, f = e.tf * E.ft, luft = 10 * f * fd;
      if (KANAL === "H") {
        s += A * (stufe(u0 + 6 * f * fd, 5 * f, 0.02) - 2 * stufe(u0 + 1.5 * f * fd, 3 * f, 0.02)
           + stufe(u0 - 2 * f * fd, 4 * f, 0.02)
           + 1.3 * stufe(u0 - luft + f * fd, 2 * f, 0.02) - 1.3 * stufe(u0 - luft - 2 * f * fd, 5 * f, 0.25));
      } else if (KANAL === "Y") {
        if (u0 > 0 && u0 < luft) { var uu = u0 / luft; s -= A * 4 * uu * (1 - uu); }
      } else if (A !== 0) {
        s += A * (stufe(u0 + 4 * f * fd, 4 * f, 0.1) - stufe(u0 - luft, 6 * f, 0.05));
      }
    } else if (g.typ === "L") {            // Lachen: drei kleine Stoesse
      if (KANAL === "H") {
        var lw = [1, 0.7, 0.45];
        for (var n2 = 0; n2 < lw.length; n2++) {
          var tl = tau - n2 * 4 * T * fd;
          s += A * lw[n2] * (stufe(tl, T, g.o) - stufe(tl - (T + 1) * fd, T, g.o));
        }
      } else if (A !== 0) {
        s += A * (stufe(tau, 3, 0.05) - stufe(tau - 12 * T * fd, 8, 0.05));
      }
    }
  }
  if (neu !== null) {                      // Haltungswechsel: Ausholen, Weg, Nachgeben
    var D = neu - ziel;
    if (D !== 0) {
      var tsn = E.t - Tn * fd, tn = jetzt - tsn, S1 = stufe(tn, Tn, on);
      s += D * ((1 - NG) * S1 + NG * sinken(tn)) - aV * D * (stufe(tn + lead * fd, lead, 0.01) - S1);
    }
    ziel = neu;
  }
}
s;
