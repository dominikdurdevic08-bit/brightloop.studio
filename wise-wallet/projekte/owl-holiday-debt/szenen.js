const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const GREEN = '#2e9e44', RED = '#d8263a', BLUE = '#2f6fd6', GREY = '#9aa1aa';
const P = (t, t0, f) => { if (t > t0) f(pop(t, t0)); };
// ---------- scenes ----------
const EV = [];
const SC = [
  ['l01', t => {
    P(t, Wd('l01', 1), p => at(540 * U, Y - 820 * U, p, () => txt('CHRISTMAS', 0, 0, 120 * U, GREEN), -.02));
    P(t, Wd('l01', 8), p => at(540 * U, Y - 670 * U, p, () => txt('$1,000', 0, 0, 110 * U, INK)));
    P(t, Wd('l01', 13), p => at(540 * U, Y - 530 * U, p, () => txt('+$257 more', 0, 0, 100 * U, RED), .02));
    card(540 * U, Y - 220 * U, 1.0, -.06, 0);
    max(540 * U, Y + 540 * U, .8, {blink: blinkAt(t, .3), mood: t > Wd('l01', 13) ? 'worried' : 'happy'});
  }],
  ['l02', t => {
    P(t, Wd('l02', 0), p => bag(260 * U, Y - 420 * U, .9 * p, 'GIFTS'));
    P(t, Wd('l02', 1), p => at(540 * U, Y - 470 * U, p, () => pizza(0, 0, .8)));
    P(t, Wd('l02', 2), p => car(820 * U, Y - 420 * U, .6 * p));
    P(t, Wd('l02', 10), p => calendar(330 * U, Y - 40 * U, .6 * p, 'DEC', '24', 'spend'));
    P(t, Wd('l02', 17), p => calendar(750 * U, Y - 40 * U, .6 * p, 'JAN', '15', 'the bill'));
    penny(540 * U, Y + 580 * U, .7, {blink: blinkAt(t, .6), mood: t > Wd('l02', 17) ? 'worried' : 'happy'});
  }],
  ['l03', t => {
    P(t, Wd('l03', 5), p => at(540 * U, Y - 780 * U, p, () => txt('~22% APR', 0, 0, 150 * U, RED), -.02));
    P(t, Wd('l03', 15), p => at(540 * U, Y - 600 * U, p, () => txt('pay $50 / month?', 0, 0, 80 * U, INK)));
    card(540 * U, Y - 260 * U, 1.0, .05, 0);
    max(540 * U, Y + 560 * U, .75, {blink: blinkAt(t, .5), mood: 'worried'});
  }],
  ['l04', t => {
    const k = seg(t, Wd('l04', 3), Wd('l04', 11));
    P(t, Wd('l04', 3), p => at(540 * U, Y - 820 * U, p, () => txt('2+ YEARS', 0, 0, 120 * U, RED), -.02));
    calendar(540 * U, Y - 380 * U, .85, 'MONTH', String(1 + Math.floor(k * 25)), 'still paying');
    max(540 * U, Y + 560 * U, .7, {blink: blinkAt(t, .5), mood: 'sad'});
  }],
  ['l05', t => {
    const k = seg(t, Wd('l05', 4), Wd('l05', 9));
    P(t, Wd('l05', 4), p => at(540 * U, Y - 790 * U, p, () => txt('$' + Math.round(257 * eo(k)), 0, 0, 170 * U, RED), -.02));
    P(t, Wd('l05', 9), p => at(540 * U, Y - 630 * U, p, () => txt('in interest', 0, 0, 60 * U, INK, 400)));
    P(t, Wd('l05', 14), p => bag(540 * U, Y - 220 * U, 1.0 * p, 'BANK'));
    stack(540 * U, Y + 200 * U, 6, 54);
    max(860 * U, Y + 560 * U, .6, {blink: blinkAt(t, .2), mood: 'sad'});
  }],
  ['l06', t => {
    P(t, Wd('l06', 2), p => at(540 * U, Y - 800 * U, p, () => txt('$100 / month', 0, 0, 100 * U, BLUE), -.02));
    P(t, Wd('l06', 6), p => at(540 * U, Y - 640 * U, p, () => txt('12 months', 0, 0, 80 * U, INK)));
    P(t, Wd('l06', 11), p => at(540 * U, Y - 480 * U, p, () => txt('~$115 interest', 0, 0, 80 * U, GREEN)));
    P(t, Wd('l06', 11), p => at(540 * U, Y - 360 * U, p, () => txt('(not $257)', 0, 0, 56 * U, GREY, 400)));
    penny(540 * U, Y + 540 * U, .8, {blink: blinkAt(t, .4), mood: 'happy'});
  }],
  ['l07', t => {
    P(t, Wd('l07', 0), p => at(540 * U, Y - 820 * U, p, () => txt('BEST MOVE', 0, 0, 110 * U, BLUE), -.02));
    P(t, Wd('l07', 4), p => jar(540 * U, Y - 330 * U, .9 * p, .6, 'BUDGET'));
    P(t, Wd('l07', 12), p => at(540 * U, Y - 660 * U, p, () => txt('pay it off in JANUARY', 0, 0, 66 * U, GREEN)));
    penny(540 * U, Y + 560 * U, .75, {mood: 'proud', wing: .4, blink: blinkAt(t, .3)});
  }],
  ['l08', t => {
    P(t, Wd('l08', 4), p => at(540 * U, Y - 800 * U, p, () => txt('PAID IN FULL', 0, 0, 110 * U, GREEN), -.02));
    P(t, Wd('l08', 4), p => check(540 * U, Y - 620 * U, 2.2 * p));
    P(t, Wd('l08', 9), p => at(540 * U, Y - 450 * U, p, () => txt('bank gets: $0', 0, 0, 80 * U, INK)));
    penny(300 * U, Y + 480 * U, .85, {mood: 'proud', wing: .5}); max(780 * U, Y + 480 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot('Example: $1,000 at 22% APR. Not financial advice.', 1);
  }],
];
EV.push({t: Wd('l01', 1), type: 'swoosh'}, {t: Wd('l01', 13), type: 'pop'});
EV.push({t: Wd('l02', 0), type: 'pop'}, {t: Wd('l02', 17), type: 'tap'});
EV.push({t: Wd('l03', 5), type: 'tap'}, {t: Wd('l03', 15), type: 'pop'});
EV.push({t: Wd('l04', 3), type: 'pop'});
EV.push({t: Wd('l05', 4), type: 'coins', dur: .8}, {t: Wd('l05', 14), type: 'sad'});
EV.push({t: Wd('l06', 2), type: 'pop'}, {t: Wd('l06', 11), type: 'shine'});
EV.push({t: Wd('l07', 0), type: 'pop'}, {t: Wd('l07', 12), type: 'shine'});
EV.push({t: Wd('l08', 4), type: 'pop'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
