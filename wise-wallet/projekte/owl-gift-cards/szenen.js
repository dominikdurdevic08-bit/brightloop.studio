const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
const GREEN = '#2e9e44', RED = '#d8263a', BLUE = '#2f6fd6', ORANGE = '#f39c12', PURPLE = '#8e5bd6';
const P = (t, t0, f) => { if (t > t0) f(pop(t, t0)); };
function gcard(x, y, s, col, label, rot = 0) { at(x, y, s * U, () => { rect(-150, -95, 300, 190, col); ell(95, -45, 34, 34, 'rgba(255,255,255,.35)', 3); txt('GIFT CARD', -20, 50, 34, '#fff'); if (label) txt(label, -40, -30, 46, '#fff'); }, rot); }
function drawer(x, y, s, open = 0) { at(x, y, s * U, () => { rect(-300, -200, 600, 200, '#c48a52'); if (open > 0) { rect(-280, -200 - 120 * open, 560, 120 * open, '#8a5a32', 4); } rect(-60, -110, 120, 26, '#7a4f28', 3); }); }
function gift(x, y, s, col = '#e74c3c', rib = '#ffd43b') { at(x, y, s * U, () => { rect(-80, -120, 160, 120, col); rect(-14, -120, 28, 120, rib, 3); rect(-92, -150, 184, 34, col); rect(-14, -150, 28, 34, rib, 3); ell(-26, -164, 26, 16, rib, 4, -.4); ell(26, -164, 26, 16, rib, 4, .4); }); }
function trashcan(x, y, s) { at(x, y, s * U, () => { shape([[-110, -260], [110, -260], [90, 0], [-90, 0]], '#9aa1aa'); for (const k of [-50, 0, 50]) line(k, -230, k * .85, -30, 5, '#6d737b'); rect(-130, -290, 260, 34, '#7d848d'); rect(-30, -312, 60, 22, '#7d848d'); }); }
function paper(x, y, s, rows, k = 1, rot = 0) { at(x, y, s * U, () => { shape([[-200, -60], [200, -60], [200, 60 + rows.length * 80], [-200, 60 + rows.length * 80]], '#ffffff'); rows.forEach((r, i) => { if (i < rows.length * k) { txt(r[0], -170, 20 + i * 80, 46, INK, 700, 'left'); if (r[1]) txt(r[1], 170, 20 + i * 80, 46, r[2] || GREEN, 700, 'right'); } }); }, rot); }
function arrow(x0, y0, x1, y1, col = INK, lw = 10) { line(x0, y0, x1, y1, lw * U, col); const a = Math.atan2(y1 - y0, x1 - x0), L = 40 * U; shape([[x1, y1], [x1 - L * Math.cos(a - .5), y1 - L * Math.sin(a - .5)], [x1 - L * Math.cos(a + .5), y1 - L * Math.sin(a + .5)]], col, 3 * U); }
function tree(x, y, s) { at(x, y, s * U, () => { rect(-24, -60, 48, 60, '#8a5a2a'); shape([[-170, -60], [170, -60], [0, -240]], '#2e8b57'); shape([[-140, -170], [140, -170], [0, -330]], '#34a065'); shape([[-105, -270], [105, -270], [0, -410]], '#3cb371');
  for (let i = 0; i < 9; i++) ell((hash(i, 2) - .5) * 200 * (1 - i / 11), -90 - i * 34, 12, 12, ['#e74c3c', '#ffd43b', '#2f6fd6'][i % 3], 3); star(0, -420, 40); }); }
// ---------- scenes: gift cards ----------
const COLS = ['#e74c3c', '#2f6fd6', '#8e5bd6', '#2e9e44', '#f39c12'];
const EV = [];
const SC = [
  ['l01', t => {
    const o = seg(t, T('l01'), Wd('l01', 3));
    drawer(540 * U, Y - 80 * U, 1.3, o);
    for (let i = 0; i < 4; i++) P(t, Wd('l01', 3) + i * .2, p => gcard((330 + i * 140) * U, (Y - 420 - (i % 2) * 70) * U, .8 * p, COLS[i], '', (hash(i, 3) - .5) * .5));
    const k = seg(t, Wd('l01', 3), Wd('l01', 7));
    P(t, Wd('l01', 3), p => at(540 * U, Y - 780 * U, p, () => txt(fmt(187 * eo(k)), 0, 0, 150 * U, GREEN), -.03));
    P(t, Wd('l01', 10), p => at(540 * U, Y - 640 * U, p, () => txt('in your drawer?', 0, 0, 66 * U, INK)));
    max(260 * U, Y + 480 * U, .8, {blink: blinkAt(t, .3), mood: 'worried', lookX: .6});
    penny(820 * U, Y + 480 * U, .8, {blink: blinkAt(t, .8), mood: 'happy', lookX: -.6});
  }],
  ['l02', t => {
    P(t, T('l02'), p => money(540 * U, Y - 700 * U, .9 * p)); P(t, Wd('l02', 1), p => cross(540 * U, Y - 700 * U, 2.4 * p));
    for (let i = 0; i < 3; i++) P(t, Wd('l02', 2) + i * .15, p => gcard((260 + i * 280) * U, Y - 330 * U, .85 * p, COLS[i + 1], ['$25', '$50', '$100'][i], (i - 1) * .12));
    P(t, Wd('l02', 5), p => at(540 * U, Y - 80 * U, p, () => txt('forgotten', 0, 0, 96 * U, RED)));
    max(540 * U, Y + 520 * U, .75, {blink: blinkAt(t, .2), mood: 'worried', lookY: -.4});
  }],
  ['l03', t => {
    for (let i = 0; i < 10; i++) { const hi = i < 5 && t > Wd('l03', 9) + i * .08; P(t, T('l03') + i * .05, p => owl((150 + (i % 5) * 195) * U, (Y - 520 + Math.floor(i / 5) * 330) * U, .45 * p, {grey: !hi, blink: blinkAt(t, i * .3), mood: hi ? 'worried' : undefined})); }
    P(t, Wd('l03', 0), p => at(540 * U, Y - 860 * U, p, () => txt('almost half', 0, 0, 100 * U, RED)));
    P(t, Wd('l03', 9), p => at(540 * U, Y + 120 * U, p, () => txt('have an unused gift card', 0, 0, 62 * U, INK)));
    P(t, Wd('l03', 10), p => gcard(540 * U, Y + 300 * U, 1.0 * p, PURPLE, '?', -.06));
    foot('Source: Bankrate survey, Jan 2024: 47% of US adults', 1);
  }],
  ['l04', t => {
    const k = seg(t, T('l04'), Wd('l04', 7));
    P(t, T('l04'), p => at(540 * U, Y - 760 * U, p, () => txt('$' + (23 * eo(k)).toFixed(0) + ' BILLION', 0, 0, 120 * U, GREEN), -.03));
    pile(540 * U, Y - 120 * U, 760 * U * eo(k), 420 * U * eo(k));
    for (let i = 0; i < 5; i++) P(t, Wd('l04', 4) + i * .12, p => gcard((200 + i * 170) * U, (Y - 380 - hash(i, 9) * 120) * U, .55 * p, COLS[i], '', (hash(i, 5) - .5) * .9));
    P(t, Wd('l04', 7), p => at(540 * U, Y - 620 * U, p, () => txt('just sitting there', 0, 0, 66 * U, INK, 400)));
    penny(540 * U, Y + 500 * U, .75, {blink: blinkAt(t, .5), mood: 'worried'});
    foot('Source: Bankrate, Jan 2024 (~$23 billion in total)', 1);
  }],
  ['l05', t => {
    P(t, Wd('l05', 1), p => { gcard(220 * U, Y - 560 * U, .7 * p, BLUE, '', .3); at(220 * U, Y - 380 * U, p, () => txt('lost', 0, 0, 60 * U, RED)); });
    P(t, Wd('l05', 4), p => { shop(540 * U, Y - 280 * U, .55 * p); at(540 * U, Y - 220 * U, p, () => { rect(-140, -40, 280, 80, '#ffe3e3'); txt('CLOSED', 0, 0, 48 * U, RED); }, -.1); });
    P(t, Wd('l05', 10), p => { calendar(860 * U, Y - 500 * U, .7 * p, '12 MONTHS', 'FEE', 'no use'); });
    max(540 * U, Y + 500 * U, .8, {blink: blinkAt(t, .3), mood: 'sad', tearT: t * .8});
    foot('US CARD Act: inactivity fees allowed only after 12 months of no use', 1);
  }],
  ['l06', t => {
    envelope(540 * U, Y - 300 * U, 1.6);
    for (let i = 0; i < 4; i++) { const k = eio(seg(t, Wd('l06', 2) + i * .2, Wd('l06', 2) + i * .2 + .6)); gcard(lerp((150 + i * 260), 540, k) * U, lerp(Y - 760, Y - 330, k) * U, .55 * (1 - .4 * k), COLS[i], '', (1 - k) * (i - 1.5) * .3); }
    P(t, Wd('l06', 9), p => { tag(540 * U, Y - 700 * U, 1.5 * p, 'balance?', '#e3f5e3', 52); check(800 * U, Y - 700 * U, 1.4 * p); });
    penny(540 * U, Y + 480 * U, .85, {blink: blinkAt(t, .4), mood: 'proud', wing: .5});
  }],
  ['l07', t => {
    P(t, T('l07'), p => at(540 * U, Y - 800 * U, p, () => txt('USE THEM FIRST', 0, 0, 96 * U, GREEN), -.03));
    P(t, Wd('l07', 1), p => gcard(300 * U, Y - 520 * U, .9 * p, RED, '$50', -.1));
    P(t, Wd('l07', 3), p => arrow(470 * U, Y - 520 * U, 600 * U, Y - 520 * U, GREEN));
    P(t, Wd('l07', 7), p => { gift(780 * U, Y - 380 * U, .9 * p); gift(640 * U, Y - 300 * U, .6 * p, BLUE, '#fff'); });
    max(540 * U, Y + 480 * U, .8, {blink: blinkAt(t, .6), mood: 'happy'});
  }],
  ['l08', t => {
    P(t, T('l08'), p => at(540 * U, Y - 760 * U, p, () => txt('same money', 0, 0, 90 * U, INK)));
    P(t, Wd('l08', 2), p => at(540 * U, Y - 620 * U, p, () => txt('FINALLY SPENT', 0, 0, 100 * U, GREEN)));
    P(t, Wd('l08', 3), p => { gcard(540 * U, Y - 320 * U, 1.1 * p, PURPLE, '$0'); check(720 * U, Y - 380 * U, 2 * p); });
    penny(300 * U, Y + 440 * U, .85, {mood: 'happy', wing: .5}); max(780 * U, Y + 440 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot('Amounts are examples. Not financial advice.', 1);
  }],
];
EV.push({t: T('l01'), type: 'swoosh'}, {t: Wd('l01', 3), type: 'coins', dur: 1.5}, {t: Wd('l01', 10), type: 'pop'});
EV.push({t: T('l02'), type: 'pop'}, {t: Wd('l02', 1), type: 'scribble'}, {t: Wd('l02', 2), type: 'pop'}, {t: Wd('l02', 5), type: 'sad'});
EV.push({t: Wd('l03', 0), type: 'pop'}, {t: Wd('l03', 9), type: 'ticks', dur: 1.2}, {t: Wd('l03', 10), type: 'pop'});
EV.push({t: T('l04'), type: 'coins', dur: 1.6}, {t: Wd('l04', 7), type: 'stamp'});
EV.push({t: Wd('l05', 1), type: 'sad'}, {t: Wd('l05', 4), type: 'stamp'}, {t: Wd('l05', 10), type: 'paper'});
EV.push({t: Wd('l06', 2), type: 'swoosh'}, {t: Wd('l06', 9), type: 'ding'});
EV.push({t: T('l07'), type: 'shine'}, {t: Wd('l07', 3), type: 'swoosh'}, {t: Wd('l07', 7), type: 'pop'});
EV.push({t: T('l08'), type: 'pop'}, {t: Wd('l08', 2), type: 'shine'}, {t: Wd('l08', 3), type: 'ding'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
