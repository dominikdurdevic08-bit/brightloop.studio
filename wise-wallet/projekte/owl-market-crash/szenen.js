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
// S&P 500, 19 Feb 2020 = 100 (rounded closes): crash to ~66 on 23 Mar, new high 18 Aug
const SP = [100, 98, 88, 86, 80, 75, 71, 66, 72, 74, 78, 83, 85, 86, 88, 91, 93, 95, 96, 98, 100, 101];
function chart(x0, y0, w, h, k, col, upto = SP.length) { axes(x0, y0, w, h); const v = SP.slice(0, upto).map(v => (v - 55) / 50); chartLine(x0, y0, w, h, v, col, k); return v.map((q, i) => [x0 + i / (v.length - 1) * w, y0 - q * h]); }
// ---------- scenes: market crash ----------
const EV = [];
const SC = [
  ['l01', t => {
    const k = seg(t, Wd('l01', 7), Wd('l01', 13));
    txt(fmt(10000 - 3400 * eo(k)), 540 * U, Y - 760 * U, 150 * U, k > 0 ? RED : GREEN);
    P(t, Wd('l01', 7), p => at(540 * U, Y - 620 * U, p, () => txt('1 month later', 0, 0, 60 * U, INK, 400)));
    chart(160 * U, Y - 80 * U, 760 * U, 400 * U, k, RED, 8);
    max(540 * U, Y + 500 * U, .85, {blink: blinkAt(t, .3), mood: k > .5 ? 'worried' : 'happy', lookY: -.4});
  }],
  ['l02', t => {
    P(t, T('l02'), p => at(540 * U, Y - 840 * U, p, () => txt('REALLY HAPPENED', 0, 0, 90 * U, RED), -.03));
    txt('S&P 500 · Feb–Mar 2020', 540 * U, Y - 700 * U, 52 * U, '#555', 400);
    chart(160 * U, Y - 120 * U, 760 * U, 460 * U, seg(t, Wd('l02', 5), Wd('l02', 18)), RED, 8);
    P(t, Wd('l02', 15), p => at(720 * U, Y - 420 * U, p, () => txt('−34%', 0, 0, 130 * U, RED)));
    P(t, Wd('l02', 19), p => at(540 * U, Y - 30 * U, p, () => txt('in 5 weeks', 0, 0, 64 * U, INK)));
    penny(540 * U, Y + 520 * U, .7, {blink: blinkAt(t, .6), mood: 'worried'});
    foot('S&P 500 closes: 19 Feb 2020 → 23 Mar 2020, about −34%', 1);
  }],
  ['l03', t => {
    max(540 * U, Y + 300 * U, 1.0, {blink: blinkAt(t, .2), mood: t > Wd('l03', 4) ? 'sad' : 'worried', tearT: t * .8, wing: .4});
    P(t, Wd('l03', 3), p => at(540 * U, Y - 700 * U, p * (1.5 - .5 * p), () => { rect(-230, -80, 460, 160, 'rgba(216,38,58,.12)'); txt('SOLD', 0, 10 * U, 110 * U, RED); }, -.12));
    P(t, Wd('l03', 8), p => at(540 * U, Y - 430 * U, p, () => txt('−$3,400', 0, 0, 140 * U, RED)));
    P(t, Wd('l03', 12), p => at(540 * U, Y - 300 * U, p, () => txt('locked in', 0, 0, 60 * U, INK, 400)));
  }],
  ['l04', t => {
    penny(540 * U, Y + 300 * U, 1.0, {blink: blinkAt(t, .4), mood: 'proud'});
    P(t, Wd('l04', 1), p => at(540 * U, Y - 700 * U, p, () => txt('did nothing', 0, 0, 90 * U, INK)));
    P(t, Wd('l04', 4), p => sign(860 * U, Y - 160 * U, 1.0 * p, 'HOLD', GREEN));
  }],
  ['l05', t => {
    txt('S&P 500 · 2020', 540 * U, Y - 820 * U, 52 * U, '#555', 400);
    const pts = chart(160 * U, Y - 160 * U, 760 * U, 460 * U, .35 + .65 * seg(t, T('l05'), Wd('l05', 9)), GREEN);
    P(t, Wd('l05', 9), p => { const q = pts[pts.length - 1]; star(q[0], q[1], 60 * U * p); at(540 * U, Y - 700 * U, p, () => txt('NEW RECORD HIGH', 0, 0, 90 * U, GREEN)); });
    P(t, Wd('l05', 1), p => at(800 * U, Y - 60 * U, p, () => txt('Aug 2020', 0, 0, 50 * U, INK, 400)));
    penny(540 * U, Y + 500 * U, .75, {blink: blinkAt(t, .4), mood: 'happy', wing: .5});
    foot('S&P 500 closed at a record high on 18 Aug 2020', 1);
  }],
  ['l06', t => {
    line(540 * U, Y - 860 * U, 540 * U, Y + 700 * U, 5 * U, '#ccc');
    P(t, T('l06'), p => { at(280 * U, Y - 640 * U, p, () => txt('$10,000', 0, 0, 100 * U, GREEN)); check(280 * U, Y - 480 * U, 2 * p); });
    penny(280 * U, Y + 300 * U, .8, {blink: blinkAt(t, .3), mood: 'happy'});
    P(t, Wd('l06', 4), p => { at(800 * U, Y - 640 * U, p, () => txt('$6,600', 0, 0, 100 * U, RED)); cross(800 * U, Y - 480 * U, 2 * p); });
    max(800 * U, Y + 300 * U, .8, {blink: blinkAt(t, .7), mood: 'sad', tearT: t * .8});
  }],
  ['l07', t => {
    const pts = chart(160 * U, Y - 160 * U, 760 * U, 460 * U, 1, '#888');
    const q = pts[7];
    P(t, Wd('l07', 3), p => { arrow(q[0] + 200 * U, q[1] + 220 * U, q[0] + 20 * U, q[1] + 20 * U, RED); at(q[0] + 260 * U, q[1] + 290 * U, p, () => txt('SELL HERE?', 0, 0, 64 * U, RED)); });
    P(t, Wd('l07', 7), p => at(540 * U, Y - 760 * U, p, () => txt('= a REAL loss', 0, 0, 100 * U, RED)));
    P(t, T('l07'), p => at(540 * U, Y - 880 * U, p, () => txt('crashes are scary', 0, 0, 64 * U, INK, 400)));
    max(540 * U, Y + 500 * U, .75, {blink: blinkAt(t, .5), mood: 'worried'});
  }],
  ['l08', t => {
    P(t, T('l08'), p => at(540 * U, Y - 760 * U, p, () => txt('past ≠ future', 0, 0, 80 * U, INK, 400)));
    P(t, Wd('l08', 6), p => at(540 * U, Y - 580 * U, p, () => txt('PANIC IS EXPENSIVE', 0, 0, 90 * U, RED), -.03));
    penny(300 * U, Y + 440 * U, .85, {mood: 'proud', wing: .5}); max(780 * U, Y + 440 * U, .85, {mood: 'worried', blink: blinkAt(t, .5)});
    foot('Example amounts. Past performance is no guarantee. Not financial advice.', 1);
  }],
];
EV.push({t: Wd('l01', 7), type: 'roll', dur: 1.2}, {t: Wd('l01', 14), type: 'sad'});
EV.push({t: T('l02'), type: 'stamp'}, {t: Wd('l02', 5), type: 'swoosh'}, {t: Wd('l02', 15), type: 'bang'});
EV.push({t: Wd('l03', 3), type: 'stamp'}, {t: Wd('l03', 8), type: 'sad'});
EV.push({t: Wd('l04', 1), type: 'pop'}, {t: Wd('l04', 4), type: 'tap'});
EV.push({t: T('l05'), type: 'swoosh'}, {t: Wd('l05', 9), type: 'shine'});
EV.push({t: T('l06'), type: 'ding'}, {t: Wd('l06', 4), type: 'sad'});
EV.push({t: Wd('l07', 3), type: 'swoosh'}, {t: Wd('l07', 7), type: 'stamp'});
EV.push({t: T('l08'), type: 'pop'}, {t: Wd('l08', 6), type: 'bang'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
