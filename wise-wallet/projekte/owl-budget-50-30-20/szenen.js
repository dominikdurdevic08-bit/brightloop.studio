
// ---------- scenes: the 50/30/20 budget ----------
const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
const BLUE = '#2f6fd6', ORANGE = '#f39c12', GREEN = '#2e9e44';
const PX = 540 * U, PY = Y - 470 * U, PR = 250 * U;
const pieUpTo = (t, n) => pie(PX, PY, PR, [[.5, BLUE, '50%', n > 0 ? (n === 1 ? seg(t, T('l04'), Wd('l04', 1) + .2) : 1) : 0], [.3, ORANGE, '30%', n > 1 ? (n === 2 ? seg(t, T('l05'), Wd('l05', 1) + .2) : 1) : 0], [.2, GREEN, '20%', n > 2 ? (n === 3 ? seg(t, T('l06'), Wd('l06', 1) + .2) : 1) : 0]]);
const SC = [
  ['l01', t => {
    const k = seg(t, T('l01'), Wd('l01', 8) + .3), fix = t > Wd('l01', 9);
    penny(540 * U, Y + 260 * U, 1.15, {blink: blinkAt(t, .3), mood: fix ? 'happy' : 'worried', openEyes: fix, lookX: fix ? 0 : Math.sin(t * 3) * .8});
    if (!fix) for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + .3, d = 120 + 520 * ((k * 1.4 + hash(i, 2)) % 1); coin(540 * U + Math.cos(a) * d * U, Y - 160 * U + Math.sin(a) * d * .8 * U, 34, '$'); }
    if (!fix && t > Wd('l01', 4)) { const p = pop(t, Wd('l01', 4)); at(540 * U, Y - 640 * U, p, () => txt('Where did it go?!', 0, 0, 76 * U, '#d8263a')); }
    if (fix) { lamp(860 * U, Y + 260 * U, .8, 1); const p = pop(t, Wd('l01', 9)); at(540 * U, Y - 520 * U, p, () => txt('1 simple rule', 0, 0, 92 * U, GREEN), -.03); }
  }],
  ['l02', t => {
    [['50', 3, BLUE], ['30', 4, ORANGE], ['20', 5, GREEN]].forEach(([s, w, col], i) => { if (t > Wd('l02', w) - .05) { const p = pop(t, Wd('l02', w) - .05); at((250 + i * 290) * U, Y - 380 * U, p, () => { txt(s, 0, 0, 190 * U, col); }); } });
    if (t > Wd('l02', 4)) { txt('/', 395 * U, Y - 380 * U, 150 * U, '#bbb'); } if (t > Wd('l02', 5)) txt('/', 685 * U, Y - 380 * U, 150 * U, '#bbb');
    if (t > Wd('l02', 6)) txt('RULE', 540 * U, Y - 170 * U, 80 * U);
    penny(540 * U, Y + 330 * U, .9, {blink: blinkAt(t, .9), lookY: -.6, mood: 'proud'});
  }],
  ['l03', t => {
    penny(260 * U, Y + 300 * U, 1.05, {blink: blinkAt(t, .2), mood: 'happy', wing: .6});
    stack(760 * U, Y + 160 * U, Math.round(1 + 9 * eo(seg(t, Wd('l03', 2), Wd('l03', 4) + .3))), 70);
    if (t > Wd('l03', 2)) txt('$2,000', 760 * U, Y + 260 * U, 80 * U);
    if (t > Wd('l03', 5)) txt('per month', 760 * U, Y + 350 * U, 48 * U, '#777', 400);
    if (t > Wd('l03', 7)) note('after tax', 780 * U, Y - 420 * U, 760 * U, Y - 100 * U, seg(t, Wd('l03', 7), Wd('l03', 7) + .2), '#d8263a', 54);
  }],
  ['l04', t => {
    pieUpTo(t, 1);
    txt('NEEDS', 540 * U, Y - 110 * U, 80 * U, BLUE);
    [[house, 5, 220], [burger, 6, 540], [envelope, 7, 860]].forEach(([f, w, x]) => { if (t > Wd('l04', w) - .05) f(x * U, Y + 130 * U, f === envelope ? .8 * pop(t, Wd('l04', w) - .05) : .9 * pop(t, Wd('l04', w) - .05)); });
    txt('rent', 220 * U, Y + 210 * U, 40 * U, '#777', 400); if (t > Wd('l04', 6)) txt('food', 540 * U, Y + 210 * U, 40 * U, '#777', 400); if (t > Wd('l04', 7)) txt('bills', 860 * U, Y + 210 * U, 40 * U, '#777', 400);
    if (t > Wd('l04', 9)) { const p = pop(t, Wd('l04', 9)); at(540 * U, Y + 370 * U, p, () => txt('$1,000', 0, 0, 96 * U, BLUE)); }
  }],
  ['l05', t => {
    pieUpTo(t, 2);
    txt('WANTS', 540 * U, Y - 110 * U, 80 * U, ORANGE);
    if (t > Wd('l05', 5) - .05) gamepad(220 * U, Y + 120 * U, .9 * pop(t, Wd('l05', 5) - .05));
    if (t > Wd('l05', 6) - .05) pizza(540 * U, Y + 110 * U, .9 * pop(t, Wd('l05', 6) - .05));
    if (t > Wd('l05', 7) - .05) star(860 * U, Y + 110 * U, 70 * pop(t, Wd('l05', 7) - .05));
    if (t > Wd('l05', 8)) { const p = pop(t, Wd('l05', 8)); at(540 * U, Y + 370 * U, p, () => txt('$600', 0, 0, 96 * U, ORANGE)); }
  }],
  ['l06', t => {
    pieUpTo(t, 3);
    txt('FUTURE', 540 * U, Y - 110 * U, 80 * U, GREEN);
    if (t > Wd('l06', 6) - .05) jar(300 * U, Y + 250 * U, .5 * pop(t, Wd('l06', 6) - .05), .5);
    if (t > Wd('l06', 8) - .05) { card(760 * U, Y + 120 * U, .8 * pop(t, Wd('l06', 8) - .05), -.1); if (t > Wd('l06', 10)) cross(760 * U, Y + 120 * U, 1.3); }
    txt('savings', 300 * U, Y + 300 * U, 40 * U, '#777', 400); if (t > Wd('l06', 8)) txt('pay off debt', 760 * U, Y + 260 * U, 40 * U, '#777', 400);
    if (t > Wd('l06', 11)) { const p = pop(t, Wd('l06', 11)); at(540 * U, Y + 420 * U, p, () => txt('$400', 0, 0, 96 * U, GREEN)); }
  }],
  ['l07', t => {
    const k = seg(t, Wd('l07', 1), Wd('l07', 9) + .2), m = Math.round(k * 12);
    jar(330 * U, Y + 250 * U, 1.0, .05 + k * .9);
    for (let i = 0; i < 3; i++) { const ph = ((t - T('l07')) * 1.6 + i / 3) % 1; coin(lerp(700, 330, ph) * U, (Y - 380 * U) - Math.sin(Math.PI * ph) * 120 * U + ph * 60 * U, 28, '$'); }
    calendar(780 * U, Y + 60 * U, .6, 'MONTH', String(Math.max(1, m)), '');
    txt(fmt(400 * Math.max(1, m)), 540 * U, Y - 620 * U, 100 * U, GREEN);
    if (m >= 12) txt('≈ $5,000 a year', 540 * U, Y - 480 * U, 60 * U, INK);
    foot('$400 × 12 months = $4,800 (before any interest)', 1);
  }],
  ['l08', t => {
    calendar(250 * U, Y - 330 * U, .75, 'PAYDAY', '$', '');
    const k = seg(t, Wd('l08', 3), Wd('l08', 6) + .3);
    jar(780 * U, Y - 160 * U, .75, .2 + .3 * k, '');
    if (t > Wd('l08', 3)) { coin(lerp(420, 780, eo(k)) * U, Y - 380 * U - Math.sin(Math.PI * k) * 150 * U, 40, '$'); }
    if (t > Wd('l08', 6)) { const p = pop(t, Wd('l08', 6)); at(780 * U, Y - 560 * U, p, () => txt('1st!', 0, 0, 90 * U, '#d8263a')); }
    penny(540 * U, Y + 360 * U, .9, {blink: blinkAt(t, .5), mood: 'proud', wing: .5});
    if (t > Wd('l08', 2)) { const p = pop(t, Wd('l08', 2)); at(540 * U, Y + 20 * U, p, () => txt('Pay yourself first', 0, 0, 66 * U, GREEN)); }
  }],
  ['l09', t => {
    penny(320 * U, Y + 300 * U, 1.1, {mood: 'happy', wing: .5 + .4 * Math.abs(Math.sin(t * 5)), hold: () => pizza(150, -230, .7)});
    gamepad(780 * U, Y - 60 * U, 1.1); star(760 * U, Y - 330 * U, 50); star(900 * U, Y - 240 * U, 36);
    if (t > Wd('l09', 4)) { const p = pop(t, Wd('l09', 4)); at(540 * U, Y - 560 * U, p, () => txt('no guilt!', 0, 0, 100 * U, ORANGE), -.04); }
    for (let i = 0; i < 4; i++) sparkle((260 + i * 180) * U, Y - (420 + (i % 2) * 60) * U, 22, t, i);
  }],
  ['l10', t => {
    book(540 * U, Y - 320 * U, 1.1 * pop(t, T('l10') - .05), 'All Your', 'Worth');
    penny(260 * U, Y + 330 * U, .85, {blink: blinkAt(t, .7), lookX: .7, lookY: -.4});
    if (t > Wd('l10', 9)) note('Elizabeth Warren', 720 * U, Y + 120 * U, 640 * U, Y - 120 * U, seg(t, Wd('l10', 9), Wd('l10', 9) + .2), '#d8263a', 50);
    foot('"All Your Worth" (2005) by Elizabeth Warren & Amelia Warren Tyagi', 1);
  }],
  ['l11', t => {
    [['NEEDS', '50%', BLUE, 0, 3], ['WANTS', '30%', ORANGE, 1, 4], ['FUTURE', '20%', GREEN, 2, 5]].forEach(([w, p, col, i, n]) => {
      if (t > Wd('l11', i) - .05) { const k = pop(t, Wd('l11', i) - .05); at((200 + i * 340) * U, Y - 520 * U, k, () => txt(w, 0, 0, 64 * U, col)); }
      if (t > Wd('l11', n) - .05) { const k = pop(t, Wd('l11', n) - .05); at((200 + i * 340) * U, Y - 380 * U, k, () => txt(p, 0, 0, 110 * U, col)); }
    });
    penny(540 * U, Y + 320 * U, 1.05, {mood: 'happy', blink: 0, wing: t > Wd('l11', 5) ? .7 : 0, wingL: t > Wd('l11', 5) ? .7 : 0});
    foot('A simple guideline, not a strict law. Adjust it to your life.', 1);
  }],
];
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));

// ---------- events for sound ----------
const EV = [];
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.push({t: T('l01'), type: 'coins', dur: Wd('l01', 8) - T('l01')}, {t: Wd('l01', 4), type: 'hmm'}, {t: Wd('l01', 9), type: 'ding'});
[3, 4, 5].forEach(w => EV.push({t: Wd('l02', w) - .05, type: 'pop'})); EV.push({t: Wd('l02', 6), type: 'stamp'});
EV.push({t: Wd('l03', 2), type: 'coins', dur: .9}, {t: Wd('l03', 7), type: 'scribble'});
EV.push({t: T('l04'), type: 'swoosh'}, ...[5, 6, 7].map(w => ({t: Wd('l04', w) - .05, type: 'pop'})), {t: Wd('l04', 9), type: 'ding'});
EV.push({t: T('l05'), type: 'swoosh'}, ...[5, 6, 7].map(w => ({t: Wd('l05', w) - .05, type: 'pop'})), {t: Wd('l05', 8), type: 'ding'});
EV.push({t: T('l06'), type: 'swoosh'}, {t: Wd('l06', 6) - .05, type: 'pop'}, {t: Wd('l06', 8) - .05, type: 'pop'}, {t: Wd('l06', 10), type: 'scribble'}, {t: Wd('l06', 11), type: 'ding'});
for (let x = T('l07') + .3; x < E('l07'); x += .625) EV.push({t: x, type: 'clink'});
EV.push({t: Wd('l07', 1), type: 'ticks', dur: Wd('l07', 9) + .2 - Wd('l07', 1)});
EV.push({t: Wd('l08', 2), type: 'pop'}, {t: Wd('l08', 3), type: 'swoosh'}, {t: Wd('l08', 6), type: 'clink'}, {t: Wd('l08', 6) + .05, type: 'scribble'});
EV.push({t: Wd('l09', 4), type: 'shine'});
EV.push({t: T('l10') - .05, type: 'paper'}, {t: Wd('l10', 9), type: 'scribble'});
[0, 1, 2, 3, 4, 5].forEach(i => EV.push({t: Wd('l11', i) - .05, type: 'pop'})); EV.push({t: Wd('l11', 5) + .2, type: 'ding'});
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
