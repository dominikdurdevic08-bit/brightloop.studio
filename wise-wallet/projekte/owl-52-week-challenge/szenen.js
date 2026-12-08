const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
const GREEN = '#2e9e44', RED = '#d8263a', BLUE = '#2f6fd6', ORANGE = '#f39c12', PURPLE = '#8e5bd6';
const P = (t, t0, f) => { if (t > t0) f(pop(t, t0)); };
function gift(x, y, s, col = '#e74c3c', rib = '#ffd43b') { at(x, y, s * U, () => { rect(-80, -120, 160, 120, col); rect(-14, -120, 28, 120, rib, 3); rect(-92, -150, 184, 34, col); rect(-14, -150, 28, 34, rib, 3); ell(-26, -164, 26, 16, rib, 4, -.4); ell(26, -164, 26, 16, rib, 4, .4); }); }
function trashcan(x, y, s) { at(x, y, s * U, () => { shape([[-110, -260], [110, -260], [90, 0], [-90, 0]], '#9aa1aa'); for (const k of [-50, 0, 50]) line(k, -230, k * .85, -30, 5, '#6d737b'); rect(-130, -290, 260, 34, '#7d848d'); rect(-30, -312, 60, 22, '#7d848d'); }); }
function paper(x, y, s, rows, k = 1, rot = 0) { at(x, y, s * U, () => { shape([[-200, -60], [200, -60], [200, 60 + rows.length * 80], [-200, 60 + rows.length * 80]], '#ffffff'); rows.forEach((r, i) => { if (i < rows.length * k) { txt(r[0], -170, 20 + i * 80, 46, INK, 700, 'left'); if (r[1]) txt(r[1], 170, 20 + i * 80, 46, r[2] || GREEN, 700, 'right'); } }); }, rot); }
function arrow(x0, y0, x1, y1, col = INK, lw = 10) { line(x0, y0, x1, y1, lw * U, col); const a = Math.atan2(y1 - y0, x1 - x0), L = 40 * U; shape([[x1, y1], [x1 - L * Math.cos(a - .5), y1 - L * Math.sin(a - .5)], [x1 - L * Math.cos(a + .5), y1 - L * Math.sin(a + .5)]], col, 3 * U); }
function tree(x, y, s) { at(x, y, s * U, () => { rect(-24, -60, 48, 60, '#8a5a2a'); shape([[-170, -60], [170, -60], [0, -240]], '#2e8b57'); shape([[-140, -170], [140, -170], [0, -330]], '#34a065'); shape([[-105, -270], [105, -270], [0, -410]], '#3cb371');
  for (let i = 0; i < 9; i++) ell((hash(i, 2) - .5) * 200 * (1 - i / 11), -90 - i * 34, 12, 12, ['#e74c3c', '#ffd43b', '#2f6fd6'][i % 3], 3); star(0, -420, 40); }); }
function stairs(x0, y0, w, h, k, rev = false, col = GREEN) { const n = 52, bw = w / n; for (let i = 0; i < n * clamp(k, 0, 1); i++) { const v = rev ? n - i : i + 1; rect(x0 + i * bw, y0 - v / n * h, bw * .8, v / n * h, i % 13 === 12 ? ORANGE : col, 0); } axes(x0, y0, w, h); }
// ---------- scenes: 52 week challenge ----------
const EV = [];
const SC = [
  ['l01', t => {
    const k = seg(t, T('l01'), Wd('l01', 5));
    P(t, T('l01'), p => at(540 * U, Y - 780 * U, p, () => txt(fmt(1378 * eo(k)), 0, 0, 160 * U, GREEN), -.03));
    P(t, Wd('l01', 7), p => { tree(830 * U, Y - 250 * U, .7 * p); at(540 * U, Y - 640 * U, p, () => txt('by next Christmas', 0, 0, 62 * U, INK)); });
    P(t, Wd('l01', 9), p => coin(330 * U, Y - 380 * U, 110 * p, '$1'));
    max(260 * U, Y + 480 * U, .8, {blink: blinkAt(t, .3), mood: 'happy', lookX: .6});
    penny(820 * U, Y + 480 * U, .8, {blink: blinkAt(t, .8), mood: 'proud', lookX: -.6});
  }],
  ['l02', t => {
    P(t, T('l02'), p => calendar(540 * U, Y - 420 * U, 1.3 * p, 'CHALLENGE', '52', 'weeks'));
    P(t, Wd('l02', 6), p => at(540 * U, Y - 860 * U, p, () => txt('THE 52 WEEK CHALLENGE', 0, 0, 76 * U, GREEN), -.02));
    penny(540 * U, Y + 500 * U, .8, {blink: blinkAt(t, .4), mood: 'proud', wing: .5});
  }],
  ['l03', t => {
    const W3 = [[0, 1], [5, 2], [9, 3]];
    W3.forEach(([w, n], i) => P(t, Wd('l03', w), p => { const x = (230 + i * 310) * U; at(x, Y - 760 * U, p, () => txt('week ' + n, 0, 0, 60 * U, INK, 400)); stack(x, Y - 360 * U, Math.max(1, Math.round(n * 2 * p)), 60); at(x, Y - 230 * U, p, () => txt('$' + n, 0, 0, 90 * U, GREEN)); }));
    max(540 * U, Y + 480 * U, .8, {blink: blinkAt(t, .4), mood: 'happy'});
  }],
  ['l04', t => {
    P(t, T('l04'), p => at(540 * U, Y - 820 * U, p, () => txt('+$1 every week', 0, 0, 100 * U, GREEN)));
    stairs(140 * U, Y - 100 * U, 800 * U, 560 * U, seg(t, T('l04'), E('l04') + .4));
    penny(540 * U, Y + 480 * U, .75, {blink: blinkAt(t, .5), mood: 'proud'});
  }],
  ['l05', t => {
    P(t, T('l05'), p => calendar(320 * U, Y - 420 * U, 1.0 * p, 'WEEK', '52', 'December'));
    P(t, Wd('l05', 6), p => tag(780 * U, Y - 450 * U, 1.5 * p, '$52', '#e3f5e3', 70));
    max(540 * U, Y + 480 * U, .8, {blink: blinkAt(t, .3), mood: 'worried', lookY: -.4});
  }],
  ['l06', t => {
    const k = seg(t, Wd('l06', 4), Wd('l06', 8) + .4);
    jar(540 * U, Y - 80 * U, 1.2, .95 * eo(k), '');
    txt(fmt(1378 * eo(k)), 540 * U, Y - 740 * U, 160 * U, GREEN);
    P(t, T('l06'), p => at(540 * U, Y - 600 * U, p, () => txt('1 + 2 + 3 + … + 52', 0, 0, 64 * U, INK, 400)));
    penny(240 * U, Y + 460 * U, .8, {blink: blinkAt(t, .4), mood: 'happy', wing: .5}); max(840 * U, Y + 460 * U, .8, {blink: blinkAt(t, .9), mood: 'happy'});
  }],
  ['l07', t => {
    const f = seg(t, Wd('l07', 4), Wd('l07', 6));
    P(t, T('l07'), p => at(540 * U, Y - 840 * U, p, () => txt(f > .5 ? 'FLIP IT' : 'too hard in December?', 0, 0, (f > .5 ? 110 : 66) * U, f > .5 ? ORANGE : INK)));
    stairs(140 * U, Y - 160 * U, 800 * U, 560 * U, f > .5 ? seg(t, Wd('l07', 6), E('l07')) : 1, f > .5, f > .5 ? BLUE : GREEN);
    P(t, Wd('l07', 8), p => at(540 * U, Y - 740 * U, p, () => txt('start with $52', 0, 0, 56 * U, BLUE)));
    max(540 * U, Y + 480 * U, .75, {blink: blinkAt(t, .5), mood: f > .5 ? 'happy' : 'worried'});
  }],
  ['l08', t => {
    P(t, T('l08'), p => calendar(280 * U, Y - 480 * U, .9 * p, 'JANUARY', '1', 'start: $1'));
    P(t, Wd('l08', 3), p => { arrow(440 * U, Y - 480 * U, 620 * U, Y - 480 * U, GREEN); calendar(800 * U, Y - 480 * U, .9 * p, 'DECEMBER', '31', 'total: $1,378'); });
    penny(300 * U, Y + 440 * U, .85, {mood: 'happy', wing: .5}); max(780 * U, Y + 440 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot('1 + 2 + … + 52 = $1,378. Not financial advice.', 1);
  }],
];
EV.push({t: T('l01'), type: 'coins', dur: 1.4}, {t: Wd('l01', 7), type: 'twinkle'}, {t: Wd('l01', 9), type: 'clink'});
EV.push({t: T('l02'), type: 'paper'}, {t: Wd('l02', 6), type: 'shine'});
EV.push({t: Wd('l03', 0), type: 'clink'}, {t: Wd('l03', 5), type: 'clink'}, {t: Wd('l03', 9), type: 'clink'});
EV.push({t: T('l04'), type: 'ticks', dur: 1.2});
EV.push({t: T('l05'), type: 'paper'}, {t: Wd('l05', 6), type: 'stamp'});
EV.push({t: Wd('l06', 4), type: 'coins', dur: 1.6}, {t: Wd('l06', 8) + .4, type: 'ding'});
EV.push({t: Wd('l07', 4), type: 'swoosh'}, {t: Wd('l07', 8), type: 'pop'});
EV.push({t: T('l08'), type: 'paper'}, {t: Wd('l08', 3), type: 'shine'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
