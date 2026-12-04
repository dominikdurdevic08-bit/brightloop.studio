
// ---------- scenes: the emergency fund ----------
const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
const GREEN = '#2e9e44', RED = '#d8263a';
function repairBill(x, y, s, a = 1) { at(x, y, s * U, () => { shape([[-150, -190], [150, -190], [150, 190], [-150, 190]], '#ffffff'); txt('REPAIR', 0, -130, 44); line(-110, -95, 110, -95, 3);
  for (let i = 0; i < 3; i++) line(-110, -50 + i * 36, 40 - i * 30, -50 + i * 36, 4, '#c8c8c8'); txt('$400', 0, 110, 78, RED); }, -.05); }
const SC = [
  ['l01', t => {
    const p = pop(t, T('l01') - .1);
    repairBill(540 * U, Y - 440 * U, 1.25 * p);
    if (t > Wd('l01', 1)) { const k = pop(t, Wd('l01', 1)); at(820 * U, Y - 700 * U, k, () => txt('!', 0, 0, 160 * U, RED), .15); }
    max(540 * U, Y + 330 * U, 1.0, {blink: blinkAt(t, .4), mood: 'worried', lookY: -.6});
    if (t > Wd('l01', 6)) { const k = pop(t, Wd('l01', 6)); at(540 * U, Y - 110 * U, k, () => txt('Could YOU pay it today?', 0, 0, 62 * U, INK)); }
  }],
  ['l02', t => {
    if (t > Wd('l02', 1)) txt('In America…', 540 * U, Y - 660 * U, 60 * U, '#777', 400);
    const g = seg(t, Wd('l02', 3), Wd('l02', 5) + .3);
    for (let i = 0; i < 10; i++) { const r = Math.floor(i / 5), k = i % 5, bad = i < 4 && g > i / 4;
      mini((220 + k * 160) * U, (Y - 300 + r * 230) * U, 1.25 * pop(t, T('l02') + i * .04), bad ? '#b3b3b3' : '#9b6a3c', bad); }
    if (t > Wd('l02', 3)) { const k = pop(t, Wd('l02', 3)); at(540 * U, Y + 230 * U, k, () => txt('almost 4 in 10', 0, 0, 90 * U, RED)); }
    if (t > Wd('l02', 7)) txt("couldn't pay $400 with cash", 540 * U, Y + 340 * U, 52 * U, INK, 400);
    foot('Federal Reserve SHED survey 2026: 63% could cover $400 with cash.', 1);
  }],
  ['l03', t => {
    const k = eo(seg(t, T('l03') - .1, Wd('l03', 4))), br = t > Wd('l03', 5);
    car(lerp(-200, 600, k) * U + (br ? Math.sin(t * 60) * 4 * U * Math.max(0, 1 - (t - Wd('l03', 5)) * 2) : 0), Y + 60 * U, 1.3, br ? 1 : 0, t);
    max(220 * U, Y + 400 * U, .8, {blink: blinkAt(t, .6), mood: br ? 'worried' : '', lookX: .7});
    if (br) { const p = pop(t, Wd('l03', 5)); at(760 * U, Y - 420 * U, p, () => txt('BANG!', 0, 0, 120 * U, RED), -.1); }
  }],
  ['l04', t => {
    max(250 * U, Y + 330 * U, 1.0, {blink: blinkAt(t, .2), mood: 'worried', lookX: .6});
    jar(720 * U, Y - 50 * U, .85, 0, 'savings');
    if (t > Wd('l04', 1)) { c.save(); c.globalAlpha = seg(t, Wd('l04', 1), Wd('l04', 1) + .2); txt('empty', 720 * U, Y - 470 * U, 56 * U, RED); c.restore(); }
    if (t > Wd('l04', 9)) { const p = pop(t, Wd('l04', 9)); card(620 * U, Y + 330 * U, 1.1 * p, -.12, 1); }
    repairBill(880 * U, Y + 300 * U, .5);
  }],
  ['l05', t => {
    car(360 * U, Y - 140 * U, .9, 1, t);
    bankTree(800 * U, Y + 320 * U, .55);
    max(250 * U, Y + 360 * U, .8, {mood: 'sad', tearT: t * .8, lookX: .8});
    for (let i = 0; i < 4; i++) { const ph = ((t - T('l05')) * 1.3 + i / 4) % 1; coin(lerp(330, 760, ph) * U, Y + 120 * U - Math.sin(Math.PI * ph) * 160 * U, 26, '$'); }
    if (t > Wd('l05', 3)) note('interest', 620 * U, Y - 520 * U, 560 * U, Y - 40 * U, seg(t, Wd('l05', 3), Wd('l05', 3) + .2), RED, 64);
    foot('Card APRs are often above 20% a year.', 1);
  }],
  ['l06', t => {
    penny(280 * U, Y + 330 * U, 1.05, {blink: blinkAt(t, .4), mood: 'proud', wing: .5});
    jar(730 * U, Y + 100 * U, 1.1 * pop(t, T('l06') - .05), .7, '');
    if (t > Wd('l06', 2)) { const p = pop(t, Wd('l06', 2)); at(730 * U, Y - 330 * U, p, () => { rect(-200 * U, -45 * U, 400 * U, 90 * U, '#fff8e1'); txt('EMERGENCY', 0, 3 * U, 54 * U, RED); }, -.04); }
    if (t > Wd('l06', 7)) txt('only for surprises', 730 * U, Y + 200 * U, 50 * U, INK, 400);
  }],
  ['l07', t => {
    const k = seg(t, Wd('l07', 1), Wd('l07', 4));
    jar(250 * U, Y - 200 * U, .75, .7 - .25 * k, '');
    for (let i = 0; i < 3; i++) if (t > Wd('l07', 1) && t < Wd('l07', 4) + .4) { const ph = ((t - Wd('l07', 1)) * 1.5 + i / 3) % 1; coin(lerp(330, 760, ph) * U, Y - 330 * U - Math.sin(Math.PI * ph) * 140 * U, 26, '$'); }
    car(760 * U, Y - 140 * U, .8, 0, t); if (t > Wd('l07', 4)) wrench(900 * U, Y - 360 * U, .6 * pop(t, Wd('l07', 4)), .6);
    penny(300 * U, Y + 420 * U, .8, {mood: 'happy', blink: 0});
    if (t > Wd('l07', 5)) { check(620 * U, Y + 160 * U, 1.1 * pop(t, Wd('l07', 5))); txt('no stress', 820 * U, Y + 160 * U, 54 * U, GREEN); }
    if (t > Wd('l07', 8)) { check(620 * U, Y + 300 * U, 1.1 * pop(t, Wd('l07', 8))); txt('no debt', 800 * U, Y + 300 * U, 54 * U, GREEN); }
  }],
  ['l08', t => {
    const n = t > Wd('l08', 5) ? 6 : t > Wd('l08', 3) ? 3 : 0;
    for (let i = 0; i < n; i++) calendar((230 + (i % 3) * 310) * U, (Y - 470 + Math.floor(i / 3) * 330) * U, .55 * pop(t, (i < 3 ? Wd('l08', 3) : Wd('l08', 5)) + (i % 3) * .08), 'MONTH', String(i + 1), '');
    if (t > Wd('l08', 3)) { const k = pop(t, Wd('l08', 3)); at(540 * U, Y + 130 * U, k, () => txt('3–6 months', 0, 0, 100 * U, GREEN)); }
    if (t > Wd('l08', 7)) txt('of expenses', 540 * U, Y + 240 * U, 58 * U, INK, 400);
    penny(540 * U, Y + 560 * U, .55, {blink: blinkAt(t, .1), mood: 'proud'});
  }],
  ['l09', t => {
    const ok = t > Wd('l09', 4);
    max(260 * U, Y + 330 * U, 1.0, {blink: blinkAt(t, .5), mood: ok ? 'happy' : 'worried', openEyes: true});
    if (!ok) { const p = pop(t, T('l09')); at(700 * U, Y - 300 * U, p, () => txt('6 months?!', 0, 0, 90 * U, RED), -.05); }
    else { jar(740 * U, Y + 220 * U, .9, .08, ''); const ph = ((t - Wd('l09', 4)) * 1.2) % 1; coin(740 * U, lerp(Y - 520 * U, Y - 80 * U, eio(ph)), 38, '$');
      const p = pop(t, Wd('l09', 4)); at(700 * U, Y - 560 * U, p, () => txt('$20 / week', 0, 0, 90 * U, GREEN)); }
  }],
  ['l10', t => {
    const k = seg(t, Wd('l10', 0), Wd('l10', 6) + .3), w = Math.round(k * 52);
    jar(330 * U, Y + 280 * U, 1.05, .05 + .85 * k, '');
    calendar(790 * U, Y + 80 * U, .6, 'WEEK', String(Math.max(1, w)), '');
    txt(fmt(20 * Math.max(1, w)), 540 * U, Y - 560 * U, 120 * U, GREEN);
    for (let i = 0; i < 3; i++) if (w >= 52) sparkle((300 + i * 240) * U, Y - (720 - (i % 2) * 40) * U, 24, t, i);
    foot('$20 × 52 weeks = $1,040', 1);
  }],
  ['l11', t => {
    jar(300 * U, Y - 60 * U, .85, .35, ''); jar(780 * U, Y - 60 * U, .85, .7, '');
    txt('spending', 300 * U, Y + 20 * U, 52 * U, INK, 400); txt('EMERGENCY', 780 * U, Y + 20 * U, 52 * U, RED);
    if (t > Wd('l11', 4)) { const p = pop(t, Wd('l11', 4)); at(780 * U, Y - 220 * U, p, () => { rect(-40, -20, 80, 66, '#f2c94c'); ell(0, -20, 28, 36, null, 9, 0, Math.PI, Math.PI * 2); ell(0, 12, 8, 8, INK, 0); }); }
    max(540 * U, Y + 420 * U, .75, {blink: blinkAt(t, .3), lookX: .5});
    if (t > Wd('l11', 6)) { const p = pop(t, Wd('l11', 6)); at(540 * U, Y - 500 * U, p, () => txt('keep it separate', 0, 0, 74 * U, GREEN)); }
  }],
  ['l12', t => {
    const k = seg(t, Wd('l12', 5), Wd('l12', 8) + .3);
    if (k < 1) { c.save(); c.globalAlpha = 1 - k; at(540 * U, Y - 470 * U, 1 + .1 * Math.sin(t * 20) * (1 - k), () => txt('CRISIS', 0, 0, 150 * U, RED), -.04); c.restore(); }
    if (k > 0) { c.save(); c.globalAlpha = k; txt('small problem', 540 * U, Y - 470 * U, 70 * U, GREEN); c.restore(); }
    penny(300 * U, Y + 330 * U, .95, {mood: 'happy', blink: 0, wing: .6});
    max(780 * U, Y + 330 * U, .95, {mood: k > .5 ? 'happy' : 'worried', blink: blinkAt(t, .8), hold: () => coin(-150, -240, 36, '$')});
    jar(540 * U, Y + 360 * U, .5, .6, '');
  }],
];
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));

// ---------- events for sound ----------
const EV = [];
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.push({t: T('l01') - .1, type: 'paper'}, {t: Wd('l01', 1), type: 'beep'}, {t: Wd('l01', 6), type: 'hmm'});
for (let i = 0; i < 10; i++) EV.push({t: T('l02') + i * .04, type: 'twinkle'});
EV.push({t: Wd('l02', 3), type: 'sad'});
EV.push({t: T('l03') - .1, type: 'swoosh'}, {t: Wd('l03', 5), type: 'bang'});
EV.push({t: Wd('l04', 1), type: 'hmm'}, {t: Wd('l04', 9), type: 'shine'});
for (let x = T('l05') + .3; x < E('l05') + .2; x += .77) EV.push({t: x, type: 'clink'});
EV.push({t: Wd('l05', 3), type: 'scribble'});
EV.push({t: T('l06') - .05, type: 'pop'}, {t: Wd('l06', 2), type: 'stamp'});
for (let x = Wd('l07', 1) + .3; x < Wd('l07', 4) + .4; x += .67) EV.push({t: x, type: 'clink'});
EV.push({t: Wd('l07', 4), type: 'tap'}, {t: Wd('l07', 5), type: 'ding'}, {t: Wd('l07', 8), type: 'ding'});
EV.push({t: Wd('l08', 3), type: 'paper'}, {t: Wd('l08', 5), type: 'paper'});
EV.push({t: T('l09'), type: 'hmm'}, {t: Wd('l09', 4), type: 'pop'}, {t: Wd('l09', 4) + .4, type: 'clink'});
EV.push({t: Wd('l10', 0), type: 'ticks', dur: Wd('l10', 6) + .3 - Wd('l10', 0)}, {t: Wd('l10', 6) + .3, type: 'ding'});
EV.push({t: Wd('l11', 4), type: 'tap'}, {t: Wd('l11', 6), type: 'pop'});
EV.push({t: Wd('l12', 5), type: 'swoosh'}, {t: Wd('l12', 8) + .3, type: 'shine'});
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
