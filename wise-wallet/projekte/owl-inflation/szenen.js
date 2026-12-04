
// ---------- scenes: inflation ----------
const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
const burgers = (cx, cy, s, n, gone = 0, goneFrom = 99) => { for (let i = 0; i < n; i++) { const r = Math.floor(i / 5), k = i % 5; const x = cx + (k - 2) * 150 * s * U, y = cy + r * 120 * s * U;
  burger(x, y, s * pop(1, 0), i >= goneFrom ? 1 - .75 * gone : 1); if (i >= goneFrom && gone > .5) cross(x, y - 40 * s * U, .9 * s); } };
const SC = [
  ['l01', t => {
    const k = seg(t, Wd('l01', 4), E('l01') + .3), sc = 1.5 * (1 - .45 * eio(k));
    money(540 * U, Y - 360 * U, sc * pop(t, T('l01') - .1), '$100', -.05);
    max(540 * U, Y + 260 * U, .9, {blink: blinkAt(t, .4), mood: k > .4 ? 'worried' : '', lookY: -.6});
    if (t > Wd('l01', 6)) note('every year', 820 * U, Y - 650 * U, 700 * U, Y - 430 * U, seg(t, Wd('l01', 6), Wd('l01', 6) + .2), '#d8263a', 50);
  }],
  ['l02', t => {
    money(540 * U, Y - 520 * U, .9, '$100');
    if (t > Wd('l02', 1)) { const k = seg(t, Wd('l02', 1), Wd('l02', 2)); c.save(); c.globalAlpha = k; cross(540 * U, Y - 520 * U, 1.4, '#d8263a'); c.restore(); txt('not the paper', 540 * U, Y - 340 * U, 50 * U, '#d8263a', 400); }
    if (t > Wd('l02', 3)) { const k = pop(t, Wd('l02', 3)); at(540 * U, Y + 60 * U, k, () => { txt('what it can BUY', 0, -110 * U, 66 * U, '#2e9e44'); }); burgers(540 * U, Y + 120 * U, .7 * k, 5); }
    max(200 * U, Y + 420 * U, .6, {blink: blinkAt(t, .1), lookX: .6});
  }],
  ['l03', t => {
    max(220 * U, Y + 300 * U, 1.0, {blink: blinkAt(t, .7), mood: 'happy', wing: .6, hold: () => money(130, -230, .45, '$100', -.3)});
    const n = Math.round(10 * seg(t, Wd('l03', 3) - .1, Wd('l03', 4) + .3));
    for (let i = 0; i < n; i++) { const r = Math.floor(i / 2), k = i % 2; burger((640 + k * 190) * U, (Y - 520 + r * 140) * U, .75 * pop(t, Wd('l03', 3) + i * .05)); }
    if (t > Wd('l03', 3)) txt('10 burgers', 735 * U, Y + 250 * U, 60 * U);
    txt('$10 each', 735 * U, Y + 330 * U, 44 * U, '#777', 400);
  }],
  ['l04', t => {
    const k = seg(t, Wd('l04', 1), Wd('l04', 7));
    burger(300 * U, Y - 120 * U, 1.6);
    tag(700 * U, Y - 200 * U - k * 180 * U, 1.0, '$' + (10 + k * 1.5).toFixed(2));
    if (t > Wd('l04', 1)) { line(880 * U, Y - 40 * U, 880 * U, Y - 420 * U - k * 120 * U, 9, '#d8263a'); line(880 * U, Y - 420 * U - k * 120 * U, 850 * U, Y - 380 * U - k * 120 * U, 9, '#d8263a'); line(880 * U, Y - 420 * U - k * 120 * U, 910 * U, Y - 380 * U - k * 120 * U, 9, '#d8263a'); }
    if (t > Wd('l04', 9)) { const p = pop(t, Wd('l04', 9)); at(540 * U, Y + 250 * U, p, () => txt('INFLATION', 0, 0, 120 * U, '#d8263a'), -.04); }
    foot('Inflation = prices rising over time', seg(t, Wd('l04', 9), Wd('l04', 9) + .3));
  }],
  ['l05', t => {
    const k = seg(t, Wd('l05', 5), E('l05') + .2), yr = Math.round(k * 10), price = 10 * Math.pow(1.03, yr);
    if (t > Wd('l05', 1)) { const p = pop(t, Wd('l05', 1)); at(540 * U, Y - 620 * U, p, () => txt('+3% a year', 0, 0, 80 * U, '#d8263a')); }
    burger(320 * U, Y - 80 * U, 1.4);
    tag(720 * U, Y - 120 * U, 1.05, '$' + price.toFixed(2));
    calendar(720 * U, Y + 300 * U, .6, 'YEAR', String(yr), '');
    max(240 * U, Y + 420 * U, .65, {blink: blinkAt(t, .3), mood: k > .5 ? 'worried' : '', lookX: .7});
    foot('Example: 3% yearly inflation. Real inflation changes every year.', 1);
  }],
  ['l06', t => {
    const g = seg(t, Wd('l06', 7), Wd('l06', 9) + .2);
    burgers(540 * U, Y - 520 * U, .8, 10, g, 7);
    max(260 * U, Y + 330 * U, .95, {blink: blinkAt(t, .2), mood: g > .5 ? 'sad' : 'worried', tearT: t * .8, hold: () => money(130, -230, .45, '$100', -.3)});
    if (t > Wd('l06', 1)) txt('after 10 years', 720 * U, Y - 30 * U, 58 * U, '#2f6fd6');
    if (t > Wd('l06', 9)) { const p = pop(t, Wd('l06', 9)); at(720 * U, Y + 120 * U, p, () => txt('$100 = only 7', 0, 0, 72 * U, '#d8263a')); }
    foot('$10 × 1.03¹⁰ ≈ $13.44 per burger → $100 buys 7', 1);
  }],
  ['l07', t => {
    penny(300 * U, Y + 260 * U, 1.05, {blink: blinkAt(t, .6), mood: 'proud', wing: .7, openEyes: true});
    lamp(800 * U, Y + 260 * U, .9, seg(t, Wd('l07', 1), Wd('l07', 3)));
    if (t > Wd('l07', 5)) { const p = pop(t, Wd('l07', 5)); at(560 * U, Y - 420 * U, p, () => { txt('RULE', 0, -70 * U, 100 * U, '#2f6fd6'); txt('OF 72', 0, 50 * U, 120 * U, '#2f6fd6'); }, -.04); }
    for (let i = 0; i < 3; i++) if (t > Wd('l07', 5)) sparkle((300 + i * 260) * U, Y - (640 - (i % 2) * 60) * U, 24, t, i);
  }],
  ['l08', t => {
    const parts = [['72', Wd('l08', 0)], ['÷ 3', Wd('l08', 2)], ['= 24', Wd('l08', 5)]];
    parts.forEach(([s, t0], i) => { if (t > t0 - .05) { const p = pop(t, t0 - .05); at((260 + i * 280) * U, Y - 300 * U, p, () => txt(s, 0, 0, 130 * U, i === 2 ? '#2e9e44' : INK)); } });
    penny(540 * U, Y + 330 * U, .9, {blink: blinkAt(t, .2), lookY: -.6, mood: t > Wd('l08', 5) ? 'happy' : ''});
    txt('72 ÷ yearly % = years to double', 540 * U, Y - 80 * U, 44 * U, '#777', 400);
  }],
  ['l09', t => {
    const k = seg(t, Wd('l09', 5), Wd('l09', 6) + .4);
    burger(270 * U, Y - 200 * U, 1.2); tag(270 * U, Y + 20 * U, .85, '$10');
    txt('→', 540 * U, Y - 150 * U, 110 * U, '#d8263a');
    burger(800 * U, Y - 200 * U, 1.2); tag(800 * U, Y + 20 * U, .85 * (1 + .15 * Math.sin(Math.PI * k)), '$' + Math.round(10 + 10 * k));
    if (t > Wd('l09', 6)) { const p = pop(t, Wd('l09', 6)); at(540 * U, Y - 500 * U, p, () => txt('prices × 2', 0, 0, 90 * U, '#d8263a')); }
    if (t > Wd('l09', 9)) calendar(540 * U, Y + 250 * U, .55 * pop(t, Wd('l09', 9)), 'IN', '24', 'years');
    foot('Rule of 72 is a shortcut: 1.03²⁴ ≈ 2.03', 1);
  }],
  ['l10', t => {
    const k = seg(t, T('l10'), E('l10'));
    for (let i = 0; i < 3; i++) money((360 + i * 180) * U, Y - 20 * U - i * 14 * U, .55 * (1 - .4 * k), '$100', (i - 1) * .12);
    mattress(540 * U, Y + 80 * U, 1.3);
    max(540 * U, Y + 10 * U, .85, {blink: 1, zzz: true});
    if (t > Wd('l10', 4)) note('losing value', 820 * U, Y - 520 * U, 600 * U, Y - 260 * U, seg(t, Wd('l10', 4), Wd('l10', 4) + .2), '#d8263a', 52);
  }],
  ['l11', t => {
    const x0 = 140 * U, y0 = Y + 160 * U, w = 800 * U, h = 700 * U, k = seg(t, T('l11') + .1, E('l11'));
    axes(x0, y0, w, h);
    const pr = Array.from({length: 21}, (_, i) => .1 + .35 * (Math.pow(1.03, i) - 1) / (Math.pow(1.03, 20) - 1));
    const inv = Array.from({length: 21}, (_, i) => .1 + .8 * (Math.pow(1.07, i) - 1) / (Math.pow(1.07, 20) - 1) + .03 * Math.sin(i * 1.7));
    chartLine(x0, y0, w, h, pr, '#d8263a', k); if (t > Wd('l11', 3)) chartLine(x0, y0, w, h, inv, '#2e9e44', seg(t, Wd('l11', 3), E('l11')));
    txt('prices', x0 + w - 60 * U, y0 - h * .48, 46 * U, '#d8263a'); if (t > Wd('l11', 3)) txt('saved & invested', x0 + w * .55, y0 - h * .98, 46 * U, '#2e9e44');
    txt('time →', x0 + w - 80 * U, y0 + 50 * U, 40 * U, '#777', 400);
    foot('Illustration only. Investments can go up and down.', 1);
  }],
  ['l12', t => {
    max(540 * U, Y + 260 * U, 1.15, {blink: blinkAt(t, .4), mood: t > Wd('l12', 3) ? 'proud' : 'worried', wing: t > Wd('l12', 3) ? .7 : 0, openEyes: true, hold: () => coin(150, -250, 40, '$')});
    if (t > T('l12')) { const p = pop(t, T('l12')); at(540 * U, Y - 560 * U, p, () => txt('Inflation never sleeps.', 0, 0, 66 * U, '#d8263a')); }
    if (t > Wd('l12', 3)) { const p = pop(t, Wd('l12', 3)); at(540 * U, Y - 400 * U, p, () => txt('Wake up your money!', 0, 0, 74 * U, '#2e9e44'), -.03); }
  }],
];
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));

// ---------- events for sound ----------
const EV = [];
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.push({t: T('l01') - .1, type: 'pop'}, {t: Wd('l01', 4), type: 'sad'}, {t: Wd('l01', 6), type: 'scribble'});
EV.push({t: Wd('l02', 1), type: 'scribble'}, {t: Wd('l02', 3), type: 'pop'});
for (let i = 0; i < 10; i++) EV.push({t: Wd('l03', 3) - .1 + i * .05, type: 'twinkle'});
EV.push({t: Wd('l04', 1), type: 'swoosh'}, {t: Wd('l04', 9), type: 'stamp'});
EV.push({t: Wd('l05', 1), type: 'pop'}, {t: Wd('l05', 5), type: 'ticks', dur: E('l05') + .2 - Wd('l05', 5)});
EV.push({t: Wd('l06', 7), type: 'sad'}, {t: Wd('l06', 9), type: 'scribble'});
EV.push({t: Wd('l07', 1), type: 'ding'}, {t: Wd('l07', 5), type: 'shine'});
EV.push({t: Wd('l08', 0) - .05, type: 'pop'}, {t: Wd('l08', 2) - .05, type: 'pop'}, {t: Wd('l08', 5) - .05, type: 'ding'});
EV.push({t: Wd('l09', 6), type: 'pop'}, {t: Wd('l09', 9), type: 'paper'});
EV.push({t: T('l10'), type: 'hmm'}, {t: Wd('l10', 4), type: 'scribble'});
EV.push({t: T('l11') + .1, type: 'swoosh'}, {t: Wd('l11', 3), type: 'shine'});
EV.push({t: T('l12'), type: 'pop'}, {t: Wd('l12', 3), type: 'wake'}, {t: Wd('l12', 3) + .1, type: 'ding'});
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
