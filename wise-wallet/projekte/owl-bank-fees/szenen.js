const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const GREEN = '#2e9e44', RED = '#d8263a', BLUE = '#2f6fd6', GREY = '#9aa1aa';
const P = (t, t0, f) => { if (t > t0) f(pop(t, t0)); };
// ---------- scenes: monthly bank fees ----------
const EV = [];
const SC = [
  ['l01', t => {
    building(540 * U, Y + 40 * U, 1.6, '#2f6fd6', 0);
    P(t, Wd('l01', 6), p => at(820 * U, Y - 520 * U, p, () => txt('-$12', 0, 0, 110 * U, RED), -.05));
    P(t, Wd('l01', 9), p => at(820 * U, Y - 420 * U, p, () => txt('every month', 0, 0, 44 * U, INK, 400)));
    max(260 * U, Y + 540 * U, .8, {blink: blinkAt(t, .3), mood: 'worried'});
  }],
  ['l02', t => {
    P(t, T('l02'), p => at(540 * U, Y - 820 * U, p, () => txt('MAINTENANCE FEE', 0, 0, 70 * U, INK), -.02));
    P(t, Wd('l02', 7), p => at(540 * U, Y - 640 * U, p, () => txt('~$12', 0, 0, 160 * U, RED), -.02));
    P(t, Wd('l02', 12), p => at(540 * U, Y - 500 * U, p, () => txt('on basic checking', 0, 0, 50 * U, INK, 400)));
    penny(540 * U, Y + 540 * U, .8, {blink: blinkAt(t, .6), mood: 'worried'});
  }],
  ['l03', t => {
    P(t, T('l03'), p => envelope(540 * U, Y - 520 * U, 1.3 * p, -.05));
    P(t, Wd('l03', 3), p => at(540 * U, Y - 800 * U, p, () => txt('quietly. every. month.', 0, 0, 60 * U, RED), -.02));
    max(540 * U, Y + 540 * U, .75, {blink: blinkAt(t, .5), mood: 'sad'});
  }],
  ['l04', t => {
    const k = seg(t, Wd('l04', 1), Wd('l04', 5));
    const k2 = seg(t, Wd('l04', 9), Wd('l04', 13));
    P(t, T('l04'), p => at(540 * U, Y - 820 * U, p, () => txt('$' + Math.round(144 * eo(k)) + ' a year', 0, 0, 100 * U, RED), -.02));
    P(t, Wd('l04', 8), p => at(540 * U, Y - 650 * U, p, () => txt('10 years:', 0, 0, 56 * U, INK, 400)));
    P(t, Wd('l04', 9), p => at(540 * U, Y - 510 * U, p, () => txt('$' + Math.round(1440 * eo(k2)).toLocaleString('en-US'), 0, 0, 150 * U, RED), -.02));
    stack(540 * U, Y + 160 * U, 8, 54);
  }],
  ['l05', t => {
    P(t, T('l05'), p => at(540 * U, Y - 780 * U, p, () => txt('$1,440', 0, 0, 120 * U, RED)));
    P(t, Wd('l05', 7), p => at(540 * U, Y - 630 * U, p, () => txt('your account pays: ~$0', 0, 0, 52 * U, INK, 400)));
    P(t, Wd('l05', 11), p => at(540 * U, Y - 490 * U, p, () => txt('how do you stop it?', 0, 0, 52 * U, BLUE, 400)));
    penny(540 * U, Y + 520 * U, .8, {blink: blinkAt(t, .4), mood: 'worried'});
  }],
  ['l06', t => {
    P(t, T('l06'), p => at(540 * U, Y - 840 * U, p, () => txt('FEE WAIVED IF:', 0, 0, 70 * U, INK), -.02));
    P(t, Wd('l06', 9), p => { check(220 * U, Y - 690 * U, p); at(560 * U, Y - 690 * U, p, () => txt('direct deposit', 0, 0, 56 * U, GREEN)); });
    P(t, Wd('l06', 14), p => { check(220 * U, Y - 570 * U, p); at(560 * U, Y - 570 * U, p, () => txt('minimum balance', 0, 0, 56 * U, GREEN)); });
    P(t, Wd('l06', 16), p => at(540 * U, Y - 440 * U, p, () => txt('just ask your bank', 0, 0, 48 * U, BLUE, 400)));
    max(540 * U, Y + 560 * U, .75, {blink: blinkAt(t, .5), mood: 'happy'});
  }],
  ['l07', t => {
    P(t, T('l07'), p => card(540 * U, Y - 320 * U, 1.3 * p, -.05, .3));
    P(t, Wd('l07', 3), p => at(540 * U, Y - 800 * U, p, () => txt('FREE CHECKING', 0, 0, 74 * U, GREEN), -.02));
    P(t, Wd('l07', 9), p => at(540 * U, Y - 680 * U, p, () => txt('$0 a month', 0, 0, 64 * U, GREEN), -.02));
    penny(300 * U, Y + 520 * U, .8, {mood: 'proud', wing: .4, blink: blinkAt(t, .3)});
  }],
  ['l08', t => {
    P(t, T('l08'), p => at(540 * U, Y - 780 * U, p, () => txt('CHECK YOUR STATEMENT', 0, 0, 60 * U, INK), -.02));
    P(t, Wd('l08', 4), p => at(540 * U, Y - 670 * U, p, () => txt('that money is yours', 0, 0, 54 * U, GREEN, 400)));
    penny(300 * U, Y + 480 * U, .85, {mood: 'proud', wing: .5}); max(780 * U, Y + 480 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot('Example: $12/month fee; fees vary. Not financial advice.', 1);
  }],
];
EV.push({t: Wd('l01', 6), type: 'swoosh'});
EV.push({t: T('l02'), type: 'tap'}, {t: Wd('l02', 7), type: 'pop'});
EV.push({t: Wd('l03', 3), type: 'pop'});
EV.push({t: Wd('l04', 1), type: 'coins', dur: .8}, {t: Wd('l04', 9), type: 'coins', dur: .8});
EV.push({t: T('l05'), type: 'sad'});
EV.push({t: Wd('l06', 9), type: 'pop'}, {t: Wd('l06', 14), type: 'pop'});
EV.push({t: Wd('l07', 3), type: 'shine'});
EV.push({t: T('l08'), type: 'pop'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
