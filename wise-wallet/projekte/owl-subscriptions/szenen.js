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
function tile(x, y, s, col, label, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha = a; at(x, y, s * U, () => { rect(-70, -70, 140, 140, col); txt(label, 0, 6, 44, '#fff'); }); c.restore(); }
function phone(x, y, s) { at(x, y, s * U, () => { rect(-170, -320, 340, 640, '#3a3f4a'); rect(-145, -270, 290, 530, '#eef3f7', 3); }); }
const APPS = [['#e74c3c', 'TV'], ['#2e9e44', '♪'], [BLUE, 'GYM'], [PURPLE, 'APP'], [ORANGE, 'NEWS'], ['#6ec3ff', 'CLOUD']];
// ---------- scenes: subscriptions ----------
const EV = [];
const SC = [
  ['l01', t => {
    max(300 * U, Y + 380 * U, 1.0, {blink: blinkAt(t, .3), mood: 'happy', lookX: .5, lookY: -.4});
    P(t, Wd('l01', 1), p => { at(0, 0, 1, () => bubble(640 * U, Y - 520 * U, 600 * U * p, 380 * U * p, 420 * U, Y - 140 * U)); });
    P(t, Wd('l01', 4), p => at(640 * U, Y - 560 * U, p, () => txt('$86', 0, 0, 140 * U, GREEN)));
    P(t, Wd('l01', 7), p => at(640 * U, Y - 440 * U, p, () => txt('a month', 0, 0, 56 * U, INK, 400)));
    for (let i = 0; i < 3; i++) P(t, Wd('l01', 10) + i * .12, p => tile((560 + i * 170) * U, Y + 60 * U, .9 * p, APPS[i][0], APPS[i][1]));
  }],
  ['l02', t => {
    const k = seg(t, Wd('l02', 3), Wd('l02', 6) + .2);
    P(t, T('l02'), p => at(540 * U, Y - 820 * U, p, () => txt('the real number', 0, 0, 70 * U, INK, 400)));
    P(t, Wd('l02', 3), p => at(540 * U, Y - 640 * U, p, () => txt(fmt(86 + 133 * eo(k)), 0, 0, 170 * U, RED), -.03));
    for (let i = 0; i < 6; i++) P(t, Wd('l02', 3) + i * .12, p => tile((170 + i * 148) * U, (Y - 330 + (i % 2) * 90) * U, .85 * p, APPS[i][0], APPS[i][1]));
    max(540 * U, Y + 500 * U, .85, {blink: blinkAt(t, .2), mood: 'worried', lookY: -.5});
  }],
  ['l03', t => {
    P(t, T('l03'), p => at(540 * U, Y - 840 * U, p, () => txt('monthly subscriptions', 0, 0, 64 * U, INK)));
    const k1 = seg(t, Wd('l03', 2), Wd('l03', 4)), k2 = seg(t, Wd('l03', 5), Wd('l03', 8));
    txt('guessed', 300 * U, Y + 40 * U, 54 * U, '#555', 400); txt('really paid', 780 * U, Y + 40 * U, 54 * U, '#555', 400);
    if (k1 > 0) { const h = 260 * eo(k1); rect(200 * U, (Y - 40) * U - h * U + 0, 200 * U, h * U, GREEN); txt('$86', 300 * U, (Y - 80) * U - h * U, 70 * U, GREEN); }
    if (k2 > 0) { const h = 660 * eo(k2); rect(680 * U, (Y - 40) * U - h * U, 200 * U, h * U, RED); txt('$219', 780 * U, (Y - 80) * U - h * U, 70 * U, RED); }
    line(120 * U, (Y - 40) * U, 960 * U, (Y - 40) * U, 6 * U);
    penny(540 * U, Y + 480 * U, .75, {blink: blinkAt(t, .4), mood: 'worried'});
    foot('Source: C+R Research subscription survey, 2022 (US adults, averages)', 1);
  }],
  ['l04', t => {
    P(t, T('l04'), p => at(540 * U, Y - 820 * U, p, () => txt('the gap', 0, 0, 80 * U, INK, 400)));
    P(t, Wd('l04', 3), p => at(540 * U, Y - 660 * U, p, () => txt('$133 / month', 0, 0, 120 * U, RED), -.03));
    const k = seg(t, Wd('l04', 9), Wd('l04', 12) + .3);
    P(t, Wd('l04', 9), p => at(540 * U, Y - 470 * U, p, () => txt('≈ ' + fmt(1596 * eo(k)) + ' / year', 0, 0, 100 * U, RED)));
    for (let i = 0; i < 12; i++) P(t, Wd('l04', 9) + i * .06, p => money((180 + (i % 6) * 144) * U, (Y - 260 + Math.floor(i / 6) * 120) * U, .38 * p, '$133', (hash(i, 1) - .5) * .4));
    max(540 * U, Y + 500 * U, .8, {blink: blinkAt(t, .6), mood: 'sad', tearT: t * .8});
  }],
  ['l05', t => {
    P(t, T('l05'), p => tag(330 * U, Y - 700 * U, 1.4 * p, 'FREE TRIAL', '#e3f5e3', 32));
    P(t, Wd('l05', 3), p => { arrow(330 * U, Y - 610 * U, 330 * U, Y - 470 * U, RED); tag(330 * U, Y - 380 * U, 1.4 * p, '$14.99/mo', '#ffe3e3', 36); });
    phone(800 * U, Y - 420 * U, .9);
    for (let i = 0; i < 6; i++) P(t, Wd('l05', 6) + i * .08, p => tile((735 + (i % 2) * 130) * U, (Y - 590 + Math.floor(i / 2) * 140) * U, .75 * p, APPS[i][0], APPS[i][1]));
    P(t, Wd('l05', 9), p => at(800 * U, Y - 40 * U, p, () => txt('opened once', 0, 0, 52 * U, RED)));
    penny(300 * U, Y + 460 * U, .8, {blink: blinkAt(t, .2), mood: 'worried', lookX: .5});
    foot('Prices are examples.', 1);
  }],
  ['l06', t => {
    P(t, Wd('l06', 2), p => paper(540 * U, Y - 760 * U, 1.1 * p, [['TV', '$15.49'], ['Music', '$11.99'], ['Gym', '$29.99'], ['App', '$9.99'], ['Cloud', '$2.99']], seg(t, Wd('l06', 6), E('l06') + .3), .03));
    penny(540 * U, Y + 480 * U, .85, {blink: blinkAt(t, .4), mood: 'proud', wing: .5});
    P(t, T('l06'), p => at(540 * U, Y - 860 * U, p, () => txt("PENNY'S FIX", 0, 0, 80 * U, GREEN)));
  }],
  ['l07', t => {
    P(t, T('l07'), p => at(540 * U, Y - 820 * U, p, () => txt('used last month?', 0, 0, 80 * U, INK)));
    for (let i = 0; i < 6; i++) { const x = (230 + (i % 3) * 310) * U, y = (Y - 540 + Math.floor(i / 3) * 280) * U, bad = [1, 3, 4].includes(i); tile(x, y, 1.1, APPS[i][0], APPS[i][1], bad ? 1 - .5 * seg(t, Wd('l07', 0) + i * .1 + .3, Wd('l07', 0) + i * .1 + .6) : 1);
      if (bad) P(t, Wd('l07', 0) + i * .1, p => cross(x, y, 2.4 * p)); else P(t, Wd('l07', 3) + i * .1, p => check(x + 70 * U, y - 70 * U, 1.3 * p)); }
    max(540 * U, Y + 500 * U, .8, {blink: blinkAt(t, .3), mood: 'proud'});
  }],
  ['l08', t => {
    const k = seg(t, T('l08'), Wd('l08', 4) + .3);
    jar(540 * U, Y - 100 * U, 1.15, .6 * eo(k), 'SAVED');
    P(t, Wd('l08', 2), p => at(540 * U, Y - 760 * U, p, () => txt('sign back up anytime', 0, 0, 72 * U, GREEN)));
    penny(240 * U, Y + 460 * U, .8, {blink: blinkAt(t, .4), mood: 'happy', wing: .5}); max(840 * U, Y + 460 * U, .8, {blink: blinkAt(t, .9), mood: 'happy'});
    foot('Not financial advice.', 1);
  }],
];
EV.push({t: Wd('l01', 1), type: 'hmm'}, {t: Wd('l01', 4), type: 'pop'}, {t: Wd('l01', 10), type: 'pop'});
EV.push({t: Wd('l02', 3), type: 'ticks', dur: 1.2}, {t: Wd('l02', 6), type: 'bang'});
EV.push({t: Wd('l03', 2), type: 'swoosh'}, {t: Wd('l03', 5), type: 'swoosh'}, {t: Wd('l03', 10), type: 'sad'});
EV.push({t: Wd('l04', 3), type: 'stamp'}, {t: Wd('l04', 9), type: 'coins', dur: 1.4});
EV.push({t: T('l05'), type: 'pop'}, {t: Wd('l05', 3), type: 'beep'}, {t: Wd('l05', 6), type: 'pop'}, {t: Wd('l05', 9), type: 'hmm'});
EV.push({t: T('l06'), type: 'shine'}, {t: Wd('l06', 2), type: 'paper'}, {t: Wd('l06', 6), type: 'scribble'});
EV.push({t: Wd('l07', 0), type: 'scribble'}, {t: Wd('l07', 3), type: 'ding'});
EV.push({t: T('l08'), type: 'coins', dur: 1.2}, {t: Wd('l08', 2), type: 'shine'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
