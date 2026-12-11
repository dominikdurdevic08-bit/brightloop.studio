const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const GREEN = '#2e9e44', RED = '#d8263a', BLUE = '#2f6fd6', GREY = '#9aa1aa';
const P = (t, t0, f) => { if (t > t0) f(pop(t, t0)); };
// ---------- scenes: 401(k) match ----------
const EV = [];
const SC = [
  ['l01', t => {
    stack(540 * U, Y - 20 * U, 6, 56);
    P(t, Wd('l01', 7), p => at(540 * U, Y - 780 * U, p, () => txt('401(k) MATCH', 0, 0, 68 * U, INK), -.02));
    max(260 * U, Y + 540 * U, .8, {blink: blinkAt(t, .3), mood: 'worried'});
  }],
  ['l02', t => {
    const k = seg(t, Wd('l02', 7), Wd('l02', 12));
    pie(540 * U, Y - 160 * U, 230 * U, [[.75, GREY, '', 1], [.25, RED, '1 in 4', k]]);
    P(t, Wd('l02', 12), p => at(540 * U, Y + 180 * U, p, () => txt('miss the full match', 0, 0, 46 * U, INK, 400)));
  }],
  ['l03', t => {
    const k = seg(t, T('l03'), Wd('l03', 7));
    P(t, T('l03'), p => at(540 * U, Y - 760 * U, p, () => txt(fmtd(1336 * eo(k)), 0, 0, 140 * U, RED), -.02));
    P(t, Wd('l03', 10), p => at(540 * U, Y - 590 * U, p, () => txt('left unclaimed, per year', 0, 0, 48 * U, INK, 400)));
    penny(540 * U, Y + 560 * U, .75, {blink: blinkAt(t, .6), mood: 'sad', tearT: t * .5});
  }],
  ['l04', t => {
    P(t, T('l04'), p => at(540 * U, Y - 760 * U, p, () => txt('NOT SLOWER GROWTH', 0, 0, 56 * U, INK), -.02));
    P(t, Wd('l04', 7), p => at(540 * U, Y - 600 * U, p, () => txt('FREE MONEY, GONE', 0, 0, 76 * U, RED), -.02));
    max(540 * U, Y + 540 * U, .8, {blink: blinkAt(t, .5), mood: 'angry'});
  }],
  ['l05', t => {
    P(t, T('l05'), p => check(380 * U, Y - 300 * U, 2.4 * p));
    P(t, Wd('l05', 7), p => at(620 * U, Y - 740 * U, p, () => txt('ONE SETTING', 0, 0, 60 * U, GREEN), -.02));
    penny(780 * U, Y + 540 * U, .75, {blink: blinkAt(t, .4), mood: 'proud', wing: .4});
  }],
  ['l06', t => {
    const k = seg(t, Wd('l06', 3), Wd('l06', 14));
    bar(200 * U, Y - 80 * U, 300 * U, 90 * U, 1 * eo(k), BLUE);
    bar(580 * U, Y - 80 * U, 300 * U, 90 * U, 1 * eo(k), GREEN);
    P(t, Wd('l06', 3), p => at(350 * U, Y - 170 * U, p, () => txt('you put in', 0, 0, 38 * U, INK, 400)));
    P(t, Wd('l06', 14), p => at(730 * U, Y - 170 * U, p, () => txt('they match', 0, 0, 38 * U, GREEN, 400)));
  }],
  ['l07', t => {
    P(t, T('l07'), p => trophy(540 * U, Y - 60 * U, 1.1 * p));
    P(t, Wd('l07', 7), p => at(540 * U, Y - 740 * U, p, () => txt('GUARANTEED RETURN', 0, 0, 54 * U, INK), -.02));
  }],
  ['l08', t => {
    P(t, T('l08'), p => at(540 * U, Y - 760 * U, p, () => txt("DON'T LEAVE IT", 0, 0, 64 * U, INK), -.02));
    penny(300 * U, Y + 480 * U, .85, {mood: 'proud', wing: .5}); max(780 * U, Y + 480 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot('Based on a 2015 Financial Engines study (~4.4M plan participants); exact figures vary by employer today. Not financial advice.', 1);
  }],
];
function fmtd(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
EV.push({t: Wd('l01', 7), type: 'shine'});
EV.push({t: Wd('l02', 12), type: 'tap'});
EV.push({t: T('l03'), type: 'sad'}, {t: Wd('l03', 10), type: 'tap'});
EV.push({t: T('l04'), type: 'pop'}, {t: Wd('l04', 7), type: 'stamp'});
EV.push({t: T('l05'), type: 'pop'}, {t: Wd('l05', 7), type: 'shine'});
EV.push({t: Wd('l06', 3), type: 'tap'}, {t: Wd('l06', 14), type: 'tap'});
EV.push({t: T('l07'), type: 'shine'});
EV.push({t: T('l08'), type: 'pop'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
