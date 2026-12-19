const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const GREEN = '#2e9e44', RED = '#d8263a', BLUE = '#2f6fd6', GREY = '#9aa1aa';
const P = (t, t0, f) => { if (t > t0) f(pop(t, t0)); };
// ---------- scenes: unused gym membership ----------
const EV = [];
const SC = [
  ['l01', t => {
    P(t, T('l01'), p => card(540 * U, Y - 560 * U, 1.3 * p, -.06));
    P(t, Wd('l01', 1), p => at(540 * U, Y - 860 * U, p, () => txt('GYM MEMBERSHIP', 0, 0, 72 * U, INK), -.02));
    P(t, Wd('l01', 11), p => at(780 * U, Y - 300 * U, p, () => txt('-$600', 0, 0, 120 * U, RED), -.05));
    P(t, Wd('l01', 14), p => at(780 * U, Y - 190 * U, p, () => txt('a year', 0, 0, 48 * U, INK, 400)));
    max(260 * U, Y + 540 * U, .8, {blink: blinkAt(t, .3), mood: 'worried'});
  }],
  ['l02', t => {
    P(t, T('l02'), p => at(540 * U, Y - 820 * U, p, () => txt('$50', 0, 0, 170 * U, RED), -.02));
    P(t, Wd('l02', 2), p => at(540 * U, Y - 670 * U, p, () => txt('every month', 0, 0, 56 * U, INK, 400)));
    P(t, Wd('l02', 7), p => at(540 * U, Y - 560 * U, p, () => txt('automatic', 0, 0, 60 * U, BLUE)));
    P(t, Wd('l02', 9), p => at(540 * U, Y - 450 * U, p, () => txt('go or not', 0, 0, 52 * U, RED, 400)));
    penny(540 * U, Y + 540 * U, .8, {blink: blinkAt(t, .6), mood: 'worried'});
  }],
  ['l03', t => {
    P(t, T('l03'), p => calendar(540 * U, Y - 520 * U, 1.1 * p, 'AUTO-PAY', '$50', 'every month'));
    P(t, Wd('l03', 10), p => at(540 * U, Y - 860 * U, p, () => txt('still charging...', 0, 0, 60 * U, RED), -.02));
    max(540 * U, Y + 540 * U, .75, {blink: blinkAt(t, .5), mood: 'sad'});
  }],
  ['l04', t => {
    const k = seg(t, Wd('l04', 3), Wd('l04', 6));
    P(t, T('l04'), p => at(540 * U, Y - 840 * U, p, () => txt('10 years:', 0, 0, 60 * U, INK, 400)));
    P(t, Wd('l04', 3), p => at(540 * U, Y - 680 * U, p, () => txt('$' + Math.round(6000 * eo(k)).toLocaleString('en-US'), 0, 0, 160 * U, RED), -.02));
    P(t, Wd('l04', 8), p => at(540 * U, Y - 530 * U, p, () => txt('for a card in your wallet', 0, 0, 48 * U, INK, 400)));
    stack(540 * U, Y + 180 * U, 8, 54);
  }],
  ['l05', t => {
    const k = seg(t, Wd('l05', 10), Wd('l05', 16));
    P(t, T('l05'), p => at(540 * U, Y - 860 * U, p, () => txt('INVESTED at 7%', 0, 0, 66 * U, GREEN), -.02));
    P(t, Wd('l05', 10), p => at(540 * U, Y - 700 * U, p, () => txt('~$' + Math.round(8600 * eo(k)).toLocaleString('en-US'), 0, 0, 150 * U, GREEN), -.02));
    P(t, Wd('l05', 17), p => at(540 * U, Y - 550 * U, p, () => txt('so what do you do?', 0, 0, 52 * U, BLUE, 400)));
    P(t, T('l05'), p => jar(260 * U, Y + 160 * U, .9 * p, Math.min(1, k + .1), '$'));
    penny(760 * U, Y + 520 * U, .75, {blink: blinkAt(t, .4), mood: 'happy'});
  }],
  ['l06', t => {
    P(t, T('l06'), p => at(540 * U, Y - 860 * U, p, () => txt('LAST VISIT?', 0, 0, 74 * U, INK), -.02));
    P(t, Wd('l06', 7), p => at(540 * U, Y - 730 * U, p, () => txt('over a month ago:', 0, 0, 54 * U, RED, 400)));
    P(t, Wd('l06', 11), p => { check(260 * U, Y - 600 * U, p); at(560 * U, Y - 600 * U, p, () => txt('cancel it', 0, 0, 60 * U, GREEN)); });
    P(t, Wd('l06', 14), p => { check(260 * U, Y - 480 * U, p); at(560 * U, Y - 480 * U, p, () => txt('or freeze it', 0, 0, 60 * U, GREEN)); });
    max(540 * U, Y + 560 * U, .75, {blink: blinkAt(t, .5), mood: 'happy'});
  }],
  ['l07', t => {
    P(t, T('l07'), p => at(540 * U, Y - 860 * U, p, () => txt('NEW YEAR, NEW START', 0, 0, 66 * U, BLUE), -.02));
    P(t, Wd('l07', 7), p => at(540 * U, Y - 720 * U, p, () => txt('cheaper gym', 0, 0, 62 * U, GREEN)));
    P(t, Wd('l07', 11), p => at(540 * U, Y - 600 * U, p, () => txt('free workouts at home', 0, 0, 56 * U, GREEN)));
    P(t, Wd('l07', 11), p => house(780 * U, Y - 220 * U, .9 * p));
    penny(300 * U, Y + 520 * U, .8, {mood: 'proud', wing: .4, blink: blinkAt(t, .3)});
  }],
  ['l08', t => {
    P(t, T('l08'), p => at(540 * U, Y - 800 * U, p, () => txt('MAKE YOUR MONEY', 0, 0, 66 * U, INK), -.02));
    P(t, Wd('l08', 3), p => at(540 * U, Y - 680 * U, p, () => txt('WORK OUT', 0, 0, 90 * U, GREEN), -.02));
    penny(300 * U, Y + 480 * U, .85, {mood: 'proud', wing: .5}); max(780 * U, Y + 480 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot('Example: $50/month, 7% return. Not financial advice.', 1);
  }],
];
EV.push({t: Wd('l01', 11), type: 'swoosh'});
EV.push({t: T('l02'), type: 'tap'}, {t: Wd('l02', 7), type: 'pop'});
EV.push({t: Wd('l03', 10), type: 'pop'});
EV.push({t: Wd('l04', 3), type: 'coins', dur: .8});
EV.push({t: Wd('l05', 10), type: 'coins', dur: .8});
EV.push({t: Wd('l06', 11), type: 'pop'}, {t: Wd('l06', 14), type: 'pop'});
EV.push({t: T('l07'), type: 'shine'});
EV.push({t: T('l08'), type: 'pop'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
