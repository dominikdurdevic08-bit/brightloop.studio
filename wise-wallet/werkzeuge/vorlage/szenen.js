
// ---------- Szenen: NEUES VIDEO ----------
// Eine Szene pro Sprechzeile (Zeilen-ID aus lines.json). t = Zeit in Sekunden.
// T('l01') = Start der Zeile, E('l01') = Ende, Wd('l01', 3) = Zeitpunkt des 4. Wortes (ab 0 gezählt).
// Figuren: penny(x, y, größe, {...}), max(x, y, größe, {...}), owl(...) mit Optionen wie
//   mood: 'happy'|'sad'|'worried'|'proud'|'angry', blink, wing, wingL, lookX, lookY, suit, shades, zzz, hold: () => ...
// Requisiten: coin, stack, pile, jar, bag, card, money, burger, tag, car, pie, gauge, house, pizza, gamepad,
//   book, haystack, building, chartLine, axes, mattress, check, cross, mini, wrench, bar, trophy, calendar,
//   envelope, bankTree, lamp, star, sparkle, snowball, hill, sign; Text: txt(...), note(...) roter Pfeil, foot(...) Quellenzeile.
// Vollständige Beispiele: projekte/owl-inflation/szenen.js usw.
const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
const SC = [
  ['l01', t => {
    money(540 * U, Y - 360 * U, 1.4 * pop(t, T('l01') - .1), '$100');
    max(540 * U, Y + 260 * U, .9, {blink: blinkAt(t, .4), mood: 'worried', lookY: -.6});
  }],
  ['l02', t => {
    penny(540 * U, Y + 260 * U, 1.0, {blink: blinkAt(t, .2), mood: 'happy'});
    if (t > Wd('l02', 3)) txt('what it can BUY', 540 * U, Y - 300 * U, 70 * U, '#2e9e44');
  }],
];
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));

// ---------- Sound-Events (Typen siehe mix.py: pop, ding, coins, clink, swoosh, scribble, sad, stamp, bang, ...) ----------
const EV = [];
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.push({t: T('l01') - .1, type: 'pop'}, {t: Wd('l02', 3), type: 'ding'});
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
