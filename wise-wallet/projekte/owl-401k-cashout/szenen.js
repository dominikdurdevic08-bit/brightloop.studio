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
    P(t, Wd('l01', 3), p => at(540 * U, Y - 820 * U, p, () => txt('$10,000 401k', 0, 0, 110 * U, INK), -.02));
    P(t, Wd('l01', 10), p => at(540 * U, Y - 670 * U, p, () => txt('cashed out early', 0, 0, 70 * U, INK, 400)));
    P(t, Wd('l01', 14), p => at(540 * U, Y - 500 * U, p, () => txt('-$3,200', 0, 0, 150 * U, RED)));
    P(t, Wd('l01', 3), p => bag(540 * U, Y - 120 * U, 1.3 * p, '401k'));
    max(540 * U, Y + 560 * U, .75, {blink: blinkAt(t, .3), mood: 'worried'});
  }],
  ['l02', t => {
    P(t, Wd('l02', 3), p => at(540 * U, Y - 820 * U, p, () => txt('10% PENALTY', 0, 0, 120 * U, RED), -.02));
    P(t, Wd('l02', 8), p => at(540 * U, Y - 670 * U, p, () => txt('under age 59 1/2', 0, 0, 72 * U, INK, 400)));
    P(t, Wd('l02', 15), p => at(540 * U, Y - 480 * U, p, () => txt('-$1,000', 0, 0, 130 * U, RED)));
    penny(540 * U, Y + 560 * U, .75, {blink: blinkAt(t, .6), mood: 'worried'});
  }],
  ['l03', t => {
    P(t, Wd('l03', 2), p => at(540 * U, Y - 820 * U, p, () => txt('+ INCOME TAX', 0, 0, 110 * U, INK), -.02));
    P(t, Wd('l03', 7), p => at(540 * U, Y - 670 * U, p, () => txt('22% bracket', 0, 0, 72 * U, INK, 400)));
    P(t, Wd('l03', 12), p => at(540 * U, Y - 480 * U, p, () => txt('-$2,200', 0, 0, 130 * U, RED)));
    max(540 * U, Y + 580 * U, .7, {blink: blinkAt(t, .5), mood: 'sad'});
  }],
  ['l04', t => {
    const k = seg(t, Wd('l04', 4), Wd('l04', 10));
    P(t, Wd('l04', 2), p => at(540 * U, Y - 820 * U, p, () => txt('$' + Math.round(10000 - 3200 * eo(k)).toLocaleString('en-US'), 0, 0, 150 * U, k > .99 ? RED : INK), -.02));
    P(t, Wd('l04', 2), p => bar(200 * U, Y - 600 * U, 680 * U, 80 * U, 1 - .32 * eo(k), GREEN));
    P(t, Wd('l04', 14), p => at(540 * U, Y - 380 * U, p, () => txt('not the worst part...', 0, 0, 66 * U, GREY, 400)));
    max(540 * U, Y + 560 * U, .75, {blink: blinkAt(t, .4), mood: 'worried'});
  }],
  ['l05', t => {
    const k = seg(t, Wd('l05', 8), Wd('l05', 19));
    const pts = []; for (let i = 0; i <= 30; i++) pts.push(Math.pow(1.07, i) / 7.62);
    P(t, Wd('l05', 3), p => at(540 * U, Y - 860 * U, p, () => txt('7% a year', 0, 0, 80 * U, INK, 400)));
    chartLine(170 * U, Y - 280 * U, 740 * U, 420 * U, pts, GREEN, k);
    P(t, Wd('l05', 14), p => at(540 * U, Y - 160 * U, p, () => txt('$76,000', 0, 0, 140 * U, GREEN), -.02));
    P(t, Wd('l05', 18), p => at(540 * U, Y - 30 * U, p, () => txt('in 30 years', 0, 0, 66 * U, INK, 400)));
    penny(540 * U, Y + 600 * U, .65, {blink: blinkAt(t, .5), mood: 'happy'});
  }],
  ['l06', t => {
    P(t, Wd('l06', 2), p => at(540 * U, Y - 820 * U, p, () => txt('quick cash: $6,800', 0, 0, 80 * U, INK), -.02));
    P(t, Wd('l06', 5), p => at(540 * U, Y - 660 * U, p, () => txt('real cost:', 0, 0, 72 * U, INK, 400)));
    P(t, Wd('l06', 9), p => at(540 * U, Y - 480 * U, p, () => txt('~$70,000', 0, 0, 160 * U, RED)));
    max(540 * U, Y + 560 * U, .75, {blink: blinkAt(t, .5), mood: 'sad', tearT: t});
  }],
  ['l07', t => {
    P(t, Wd('l07', 0), p => at(540 * U, Y - 820 * U, p, () => txt('BETTER', 0, 0, 110 * U, GREEN), -.02));
    P(t, Wd('l07', 5), p => at(540 * U, Y - 670 * U, p, () => txt('1. emergency fund', 0, 0, 72 * U, INK)));
    P(t, Wd('l07', 9), p => at(540 * U, Y - 560 * U, p, () => txt('2. 401k loan', 0, 0, 72 * U, INK)));
    P(t, Wd('l07', 5), p => jar(540 * U, Y - 240 * U, .9 * p, .7, 'SOS'));
    penny(540 * U, Y + 560 * U, .75, {mood: 'proud', wing: .4, blink: blinkAt(t, .3)});
  }],
  ['l08', t => {
    P(t, Wd('l08', 3), p => at(540 * U, Y - 800 * U, p, () => txt('KEEP IT GROWING', 0, 0, 100 * U, GREEN), -.02));
    P(t, Wd('l08', 4), p => bag(540 * U, Y - 450 * U, 1.3 * p, '$76k'));
    penny(300 * U, Y + 480 * U, .85, {mood: 'proud', wing: .5}); max(780 * U, Y + 480 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot('Example: 22% bracket, 7% return. Not financial advice.', 1);
  }],
];
EV.push({t: Wd('l01', 3), type: 'swoosh'}, {t: Wd('l01', 14), type: 'pop'});
EV.push({t: Wd('l02', 3), type: 'tap'}, {t: Wd('l02', 15), type: 'coins', dur: .6});
EV.push({t: Wd('l03', 12), type: 'coins', dur: .6});
EV.push({t: Wd('l04', 4), type: 'sad'});
EV.push({t: Wd('l05', 14), type: 'shine'});
EV.push({t: Wd('l06', 9), type: 'pop'});
EV.push({t: Wd('l07', 0), type: 'pop'});
EV.push({t: Wd('l08', 3), type: 'shine'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
