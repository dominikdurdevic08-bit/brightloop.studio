const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const GREEN = '#2e9e44', RED = '#d8263a', BLUE = '#2f6fd6', GREY = '#9aa1aa';
const P = (t, t0, f) => { if (t > t0) f(pop(t, t0)); };
// ---------- scenes: credit card late fee ----------
const EV = [];
const SC = [
  ['l01', t => {
    P(t, T('l01'), p => calendar(400 * U, Y - 400 * U, 1.1 * p, 'DUE DATE', '3', 'days late'));
    P(t, Wd('l01', 9), p => at(760 * U, Y - 380 * U, p, () => txt('-$35', 0, 0, 130 * U, RED), -.05));
    P(t, Wd('l01', 11), p => at(540 * U, Y - 880 * U, p, () => txt('LATE FEE', 0, 0, 72 * U, INK), -.02));
    max(260 * U, Y + 540 * U, .8, {blink: blinkAt(t, .3), mood: 'worried'});
  }],
  ['l02', t => {
    P(t, T('l02'), p => at(540 * U, Y - 860 * U, p, () => txt('MISSED AGAIN', 0, 0, 66 * U, INK), -.02));
    P(t, Wd('l02', 5), p => at(540 * U, Y - 700 * U, p, () => txt('another $35', 0, 0, 120 * U, RED), -.02));
    P(t, Wd('l02', 8), p => at(540 * U, Y - 560 * U, p, () => txt('+ interest on it all', 0, 0, 56 * U, RED, 400)));
    P(t, T('l02'), p => envelope(540 * U, Y - 220 * U, 1.1 * p, -.05));
    penny(540 * U, Y + 540 * U, .8, {blink: blinkAt(t, .6), mood: 'worried'});
  }],
  ['l03', t => {
    const k = seg(t, Wd('l03', 3), Wd('l03', 6));
    P(t, T('l03'), p => at(540 * U, Y - 840 * U, p, () => txt('4 slips a year:', 0, 0, 60 * U, INK, 400)));
    P(t, Wd('l03', 3), p => at(540 * U, Y - 680 * U, p, () => txt('$' + Math.round(140 * eo(k)), 0, 0, 170 * U, RED), -.02));
    P(t, Wd('l03', 8), p => at(540 * U, Y - 530 * U, p, () => txt('for forgetting a date', 0, 0, 52 * U, INK, 400)));
    stack(540 * U, Y + 180 * U, 6, 54);
  }],
  ['l04', t => {
    const k = seg(t, Wd('l04', 4), Wd('l04', 11));
    P(t, T('l04'), p => at(540 * U, Y - 880 * U, p, () => txt('30 DAYS LATE', 0, 0, 70 * U, RED), -.02));
    P(t, Wd('l04', 4), p => at(540 * U, Y - 740 * U, p, () => txt('reported to bureaus', 0, 0, 52 * U, INK, 400)));
    P(t, T('l04'), p => gauge(540 * U, Y - 280 * U, 1.0 * p, lerp(.72, .55, eio(k)) + (k > 0 && k < 1 ? Math.sin(t * 40) * .01 : 0), String(Math.round(lerp(740, 640, eio(k))))));
    max(540 * U, Y + 560 * U, .75, {blink: blinkAt(t, .5), mood: 'sad'});
  }],
  ['l05', t => {
    P(t, T('l05'), p => at(540 * U, Y - 860 * U, p, () => txt('LOWER SCORE =', 0, 0, 64 * U, INK), -.02));
    P(t, Wd('l05', 4), p => at(540 * U, Y - 720 * U, p, () => txt('higher rates', 0, 0, 90 * U, RED), -.02));
    P(t, Wd('l05', 8), p => car(300 * U, Y - 320 * U, 1.0 * p));
    P(t, Wd('l05', 10), p => house(780 * U, Y - 320 * U, .9 * p));
    P(t, Wd('l05', 13), p => at(540 * U, Y - 80 * U, p, () => txt('so what do you do?', 0, 0, 52 * U, BLUE, 400)));
    penny(540 * U, Y + 560 * U, .75, {blink: blinkAt(t, .4), mood: 'worried'});
  }],
  ['l06', t => {
    P(t, T('l06'), p => at(540 * U, Y - 860 * U, p, () => txt('STEP 1', 0, 0, 66 * U, BLUE), -.02));
    P(t, Wd('l06', 1), p => { check(260 * U, Y - 700 * U, p); at(600 * U, Y - 700 * U, p, () => txt('autopay', 0, 0, 80 * U, GREEN)); });
    P(t, Wd('l06', 4), p => at(540 * U, Y - 560 * U, p, () => txt('at least the minimum', 0, 0, 54 * U, INK, 400)));
    P(t, Wd('l06', 8), p => at(540 * U, Y - 440 * U, p, () => txt('never late', 0, 0, 70 * U, GREEN), -.02));
    max(540 * U, Y + 560 * U, .75, {blink: blinkAt(t, .5), mood: 'happy'});
  }],
  ['l07', t => {
    P(t, T('l07'), p => at(540 * U, Y - 860 * U, p, () => txt('STEP 2', 0, 0, 66 * U, BLUE), -.02));
    P(t, Wd('l07', 3), p => calendar(300 * U, Y - 420 * U, .9 * p, 'DUE DATE', '+3', 'after payday'));
    P(t, Wd('l07', 10), p => { check(620 * U, Y - 520 * U, p); at(820 * U, Y - 520 * U, p, () => txt('pay the rest', 0, 0, 48 * U, GREEN)); });
    P(t, Wd('l07', 10), p => at(760 * U, Y - 420 * U, p, () => txt('by hand', 0, 0, 48 * U, GREEN)));
    penny(540 * U, Y + 540 * U, .8, {mood: 'proud', wing: .4, blink: blinkAt(t, .3)});
  }],
  ['l08', t => {
    P(t, T('l08'), p => at(540 * U, Y - 800 * U, p, () => txt('YOUR MONEY', 0, 0, 66 * U, INK), -.02));
    P(t, Wd('l08', 2), p => at(540 * U, Y - 660 * U, p, () => txt('NEVER PAYS', 0, 0, 90 * U, GREEN), -.02));
    P(t, Wd('l08', 4), p => at(540 * U, Y - 540 * U, p, () => txt('for your memory', 0, 0, 56 * U, INK, 400)));
    penny(300 * U, Y + 480 * U, .85, {mood: 'proud', wing: .5}); max(780 * U, Y + 480 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot('Example: $35 late fee. Fees vary. Not financial advice.', 1);
  }],
];
EV.push({t: Wd('l01', 9), type: 'swoosh'});
EV.push({t: Wd('l02', 5), type: 'pop'});
EV.push({t: Wd('l03', 3), type: 'coins', dur: .8});
EV.push({t: Wd('l04', 4), type: 'pop'});
EV.push({t: Wd('l05', 4), type: 'pop'});
EV.push({t: Wd('l06', 1), type: 'pop'}, {t: Wd('l06', 8), type: 'pop'});
EV.push({t: T('l07'), type: 'shine'}, {t: Wd('l07', 10), type: 'pop'});
EV.push({t: T('l08'), type: 'pop'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
