const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const GREEN = '#2e9e44', RED = '#d8263a', BLUE = '#2f6fd6', GREY = '#9aa1aa';
const P = (t, t0, f) => { if (t > t0) f(pop(t, t0)); };
// ---------- scenes: unclaimed money ----------
const EV = [];
const SC = [
  ['l01', t => {
    const k = seg(t, Wd('l01', 5), Wd('l01', 8));
    P(t, Wd('l01', 5), p => at(540 * U, Y - 780 * U, p, () => txt('$70 BILLION', 0, 0, 110 * eo(k) * p, RED), -.02));
    P(t, Wd('l01', 8), p => at(540 * U, Y - 610 * U, p, () => txt('unclaimed', 0, 0, 54 * U, INK, 400)));
    stack(300 * U, Y, 7, 50); stack(780 * U, Y, 9, 50);
    max(540 * U, Y + 580 * U, .7, {blink: blinkAt(t, .3), mood: 'proud'});
  }],
  ['l02', t => {
    haystack(540 * U, Y + 60 * U, 1.3, seg(t, Wd('l02', 6), Wd('l02', 10)) > .5 ? 1 : 0);
    P(t, T('l02'), p => at(540 * U, Y - 800 * U, p, () => txt('unclaimed property', 0, 0, 54 * U, INK, 400)));
    P(t, Wd('l02', 7), p => at(540 * U, Y - 680 * U, p, () => txt('old accounts, uncashed checks', 0, 0, 36 * U, '#555', 400)));
  }],
  ['l03', t => {
    building(540 * U, Y - 20 * U, 1.5, '#9aa1aa', 0);
    P(t, T('l03'), p => at(540 * U, Y - 760 * U, p, () => txt('HELD BY YOUR STATE', 0, 0, 54 * U, INK), -.02));
    penny(260 * U, Y + 560 * U, .75, {blink: blinkAt(t, .6), mood: 'happy'});
  }],
  ['l04', t => {
    const k = seg(t, Wd('l04', 2), Wd('l04', 4));
    pie(540 * U, Y - 160 * U, 230 * U, [[.857, GREY, '', 1], [.143, GREEN, '1 in 7', k]]);
    P(t, Wd('l04', 11), p => at(540 * U, Y + 180 * U, p, () => txt('has unclaimed money', 0, 0, 44 * U, INK, 400)));
  }],
  ['l05', t => {
    P(t, T('l05'), p => at(540 * U, Y - 780 * U, p, () => txt('MISSINGMONEY.COM', 0, 0, 56 * eo(seg(t, T('l05'), T('l05') + .4)) * p, BLUE), -.02));
    P(t, Wd('l05', 9), p => check(540 * U, Y - 480 * U, 2.2 * p));
    max(780 * U, Y + 540 * U, .75, {blink: blinkAt(t, .4), mood: 'proud', wing: .4});
  }],
  ['l06', t => {
    P(t, T('l06'), p => at(380 * U, Y - 740 * U, p, () => txt('NO FEE TO SEARCH', 0, 0, 46 * U, GREEN), -.02));
    P(t, Wd('l06', 6), p => at(380 * U, Y - 640 * U, p, () => txt('NO FEE TO CLAIM', 0, 0, 46 * U, GREEN), -.02));
    penny(780 * U, Y + 560 * U, .8, {blink: blinkAt(t, .5), mood: 'happy'});
  }],
  ['l07', t => {
    P(t, T('l07'), p => at(540 * U, Y - 760 * U, p, () => txt('SEARCH YOUR NAME', 0, 0, 54 * U, INK), -.02));
    P(t, Wd('l07', 5), p => at(540 * U, Y - 650 * U, p, () => txt('+ old addresses + family', 0, 0, 40 * U, '#555', 400)));
  }],
  ['l08', t => {
    P(t, T('l08'), p => at(540 * U, Y - 760 * U, p, () => txt('2 MINUTES', 0, 0, 90 * U, GREEN), -.02));
    penny(300 * U, Y + 480 * U, .85, {mood: 'proud', wing: .5}); max(780 * U, Y + 480 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot('National total and 1-in-7 figure are commonly cited NAUPA estimates and vary by year/source. Not financial advice.', 1);
  }],
];
EV.push({t: Wd('l01', 5), type: 'shine'});
EV.push({t: Wd('l02', 10), type: 'tap'});
EV.push({t: T('l03'), type: 'swoosh'});
EV.push({t: Wd('l04', 11), type: 'tap'});
EV.push({t: T('l05'), type: 'pop'}, {t: Wd('l05', 9), type: 'shine'});
EV.push({t: T('l06'), type: 'pop'});
EV.push({t: T('l07'), type: 'tap'});
EV.push({t: T('l08'), type: 'shine'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
