const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const GREEN = '#2e9e44', RED = '#d8263a', BLUE = '#2f6fd6', GREY = '#9aa1aa';
const P = (t, t0, f) => { if (t > t0) f(pop(t, t0)); };
// ---------- scenes: lifestyle creep ----------
const EV = [];
const SC = [
  ['l01', t => {
    P(t, Wd('l01', 3), p => at(540 * U, Y - 800 * U, p, () => txt('+$400 RAISE', 0, 0, 130 * U, GREEN), -.02));
    P(t, Wd('l01', 8), p => at(540 * U, Y - 640 * U, p, () => txt('1 year later: $0 saved', 0, 0, 66 * U, RED)));
    P(t, Wd('l01', 14), p => at(540 * U, Y - 520 * U, p, () => txt('why?', 0, 0, 70 * U, BLUE, 400)));
    max(540 * U, Y + 520 * U, .85, {blink: blinkAt(t, .3), mood: t > Wd('l01', 8) ? 'sad' : 'happy'});
  }],
  ['l02', t => {
    P(t, Wd('l02', 2), p => at(540 * U, Y - 820 * U, p, () => txt('LIFESTYLE CREEP', 0, 0, 100 * U, RED), -.02));
    P(t, Wd('l02', 5), p => car(250 * U, Y - 420 * U, .7 * p, 0, t));
    P(t, Wd('l02', 8), p => burger(560 * U, Y - 420 * U, .8 * p));
    P(t, Wd('l02', 11), p => gamepad(850 * U, Y - 420 * U, .9 * p));
    max(540 * U, Y + 540 * U, .75, {blink: blinkAt(t, .5), mood: 'happy'});
  }],
  ['l03', t => {
    const k = seg(t, T('l03'), E('l03'));
    P(t, T('l03'), p => at(540 * U, Y - 840 * U, p, () => txt('MONTHLY BILLS', 0, 0, 74 * U, INK), -.02));
    bar(140 * U, Y - 740 * U, 800 * U, 80 * U, .55 + .4 * eo(k), RED);
    P(t, Wd('l03', 8), p => at(540 * U, Y - 520 * U, p, () => txt('savings: $0', 0, 0, 90 * U, RED), -.02));
    jar(540 * U, Y - 120 * U, .8, .03, 'SAVINGS');
    penny(540 * U, Y + 560 * U, .7, {blink: blinkAt(t, .6), mood: 'worried'});
  }],
  ['l04', t => {
    P(t, Wd('l04', 5), p => at(540 * U, Y - 820 * U, p, () => txt('SAVE HALF', 0, 0, 120 * U, GREEN), -.02));
    P(t, Wd('l04', 7), p => money(540 * U, Y - 450 * U, 1.1 * p, '$200', -.04));
    P(t, Wd('l04', 12), p => at(540 * U, Y - 650 * U, p, () => txt('/ month at 7%', 0, 0, 62 * U, INK, 400)));
    penny(540 * U, Y + 540 * U, .8, {blink: blinkAt(t, .4), mood: 'happy'});
  }],
  ['l05', t => {
    const k = seg(t, Wd('l05', 2), Wd('l05', 7));
    calendar(260 * U, Y - 430 * U, .7, 'YEARS', '10', '');
    P(t, Wd('l05', 2), p => at(700 * U, Y - 470 * U, p, () => txt('$' + Math.round(34617 * eo(k)).toLocaleString('en-US'), 0, 0, 110 * U, GREEN), -.02));
    jar(540 * U, Y + 30 * U, .8, .45 * eo(k), '');
    max(540 * U, Y + 600 * U, .65, {blink: blinkAt(t, .5), mood: 'happy'});
  }],
  ['l06', t => {
    const k = seg(t, T('l06'), E('l06'));
    P(t, T('l06'), p => at(540 * U, Y - 840 * U, p, () => txt('20 YEARS', 0, 0, 100 * U, INK), -.02));
    chartLine(150 * U, Y - 300 * U, 780 * U, 420 * U, [0, .05, .12, .2, .3, .42, .56, .72, .9, 1], GREEN, eo(k));
    P(t, Wd('l06', 8), p => at(540 * U, Y - 160 * U, p, () => txt('$104,185', 0, 0, 130 * U, GREEN), -.02));
    penny(540 * U, Y + 580 * U, .7, {mood: 'proud', wing: .4, blink: blinkAt(t, .3)});
  }],
  ['l07', t => {
    P(t, Wd('l07', 3), p => at(540 * U, Y - 800 * U, p, () => txt('the other half?', 0, 0, 80 * U, INK, 400)));
    P(t, Wd('l07', 5), p => at(540 * U, Y - 670 * U, p, () => txt('ENJOY IT', 0, 0, 120 * U, BLUE), -.02));
    P(t, Wd('l07', 5), p => burger(540 * U, Y - 380 * U, 1.0 * p));
    max(540 * U, Y + 540 * U, .8, {mood: 'happy', blink: blinkAt(t, .5)});
  }],
  ['l08', t => {
    P(t, Wd('l08', 1), p => at(540 * U, Y - 790 * U, p, () => txt('NEXT RAISE', 0, 0, 110 * U, INK), -.02));
    P(t, Wd('l08', 3), p => at(540 * U, Y - 660 * U, p, () => txt('half to savings, auto', 0, 0, 60 * U, GREEN, 400)));
    penny(300 * U, Y + 480 * U, .85, {mood: 'proud', wing: .5}); max(780 * U, Y + 480 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot('Example: $200/mo at 7%/yr, not guaranteed. Not financial advice.', 1);
  }],
];
EV.push({t: Wd('l01', 3), type: 'shine'}, {t: Wd('l01', 8), type: 'sad'});
EV.push({t: Wd('l02', 2), type: 'swoosh'}, {t: Wd('l02', 5), type: 'pop'}, {t: Wd('l02', 8), type: 'pop'}, {t: Wd('l02', 11), type: 'pop'});
EV.push({t: Wd('l03', 8), type: 'sad'});
EV.push({t: Wd('l04', 5), type: 'pop'}, {t: Wd('l04', 7), type: 'shine'});
EV.push({t: Wd('l05', 2), type: 'coins', dur: .8});
EV.push({t: Wd('l06', 8), type: 'shine'});
EV.push({t: Wd('l07', 5), type: 'pop'});
EV.push({t: Wd('l08', 1), type: 'pop'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
