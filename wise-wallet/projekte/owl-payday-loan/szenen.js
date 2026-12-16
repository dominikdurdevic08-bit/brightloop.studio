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
    P(t, Wd('l01', 1), p => at(540 * U, Y - 820 * U, p, () => txt('$400 LOAN', 0, 0, 120 * U, INK), -.02));
    P(t, Wd('l01', 9), p => at(540 * U, Y - 660 * U, p, () => txt('costs $60', 0, 0, 110 * U, RED)));
    P(t, Wd('l01', 13), p => at(540 * U, Y - 520 * U, p, () => txt('in 2 weeks', 0, 0, 70 * U, INK, 400)));
    shop(540 * U, Y - 80 * U, .8);
    max(540 * U, Y + 560 * U, .75, {blink: blinkAt(t, .3), mood: 'worried'});
  }],
  ['l02', t => {
    P(t, Wd('l02', 0), p => at(540 * U, Y - 820 * U, p, () => txt('small?', 0, 0, 90 * U, GREY, 400)));
    P(t, Wd('l02', 6), p => at(540 * U, Y - 660 * U, p, () => txt('$15 fee', 0, 0, 120 * U, RED), -.02));
    P(t, Wd('l02', 10), p => at(540 * U, Y - 520 * U, p, () => txt('per $100 borrowed', 0, 0, 66 * U, INK, 400)));
    P(t, Wd('l02', 10), p => money(540 * U, Y - 260 * U, 1.0 * p, '$100'));
    penny(540 * U, Y + 560 * U, .75, {blink: blinkAt(t, .6), mood: 'worried'});
  }],
  ['l03', t => {
    const k = seg(t, Wd('l03', 11), Wd('l03', 15));
    P(t, Wd('l03', 4), p => calendar(540 * U, Y - 650 * U, .6 * p, 'ONLY', '14', 'days'));
    P(t, Wd('l03', 12), p => at(540 * U, Y - 260 * U, p, () => txt(Math.round(15 + 375 * eo(k)) + '%', 0, 0, 220 * U, RED), -.02));
    P(t, Wd('l03', 14), p => at(540 * U, Y - 80 * U, p, () => txt('per year (APR)', 0, 0, 60 * U, INK, 400)));
    max(540 * U, Y + 580 * U, .7, {blink: blinkAt(t, .5), mood: 'sad'});
  }],
  ['l04', t => {
    P(t, Wd('l04', 0), p => card(540 * U, Y - 520 * U, 1.0 * p, .05, 0));
    P(t, Wd('l04', 5), p => at(540 * U, Y - 820 * U, p, () => txt('card: ~22%', 0, 0, 110 * U, BLUE), -.02));
    P(t, Wd('l04', 5), p => at(540 * U, Y - 160 * U, p, () => txt('payday: ~390%', 0, 0, 80 * U, RED)));
    penny(540 * U, Y + 560 * U, .75, {blink: blinkAt(t, .4), mood: 'worried'});
  }],
  ['l05', t => {
    P(t, Wd('l05', 4), p => at(540 * U, Y - 820 * U, p, () => txt("can't repay?", 0, 0, 90 * U, INK), -.02));
    P(t, Wd('l05', 10), p => at(540 * U, Y - 660 * U, p, () => txt('ROLL IT OVER', 0, 0, 100 * U, RED)));
    P(t, Wd('l05', 14), p => at(540 * U, Y - 500 * U, p, () => txt('+$60 again', 0, 0, 90 * U, RED)));
    max(540 * U, Y + 560 * U, .75, {blink: blinkAt(t, .5), mood: 'sad'});
  }],
  ['l06', t => {
    const n = 1 + Math.floor(5 * seg(t, Wd('l06', 0), Wd('l06', 7)) - 1e-6);
    for (let i = 0; i < Math.max(1, Math.min(5, n)); i++) coin((220 + i * 160) * U, Y - 780 * U, 62 * U, '$60', '#f5c542');
    P(t, Wd('l06', 8), p => at(540 * U, Y - 590 * U, p, () => txt('paid: $300', 0, 0, 120 * U, RED), -.02));
    P(t, Wd('l06', 13), p => at(540 * U, Y - 430 * U, p, () => txt('still owe: $400', 0, 0, 90 * U, INK)));
    max(540 * U, Y + 560 * U, .75, {blink: blinkAt(t, .5), mood: 'sad', tearT: t});
  }],
  ['l07', t => {
    P(t, Wd('l07', 0), p => at(540 * U, Y - 820 * U, p, () => txt('BETTER', 0, 0, 110 * U, GREEN), -.02));
    P(t, Wd('l07', 3), p => at(540 * U, Y - 670 * U, p, () => txt('1. pay advance', 0, 0, 72 * U, INK)));
    P(t, Wd('l07', 10), p => at(540 * U, Y - 560 * U, p, () => txt('2. credit union loan', 0, 0, 72 * U, INK)));
    P(t, Wd('l07', 18), p => at(540 * U, Y - 420 * U, p, () => txt('max 28%', 0, 0, 110 * U, GREEN)));
    penny(540 * U, Y + 560 * U, .75, {mood: 'proud', wing: .4, blink: blinkAt(t, .3)});
  }],
  ['l08', t => {
    P(t, Wd('l08', 1), p => at(540 * U, Y - 800 * U, p, () => txt('28%', 0, 0, 140 * U, GREEN), -.02));
    P(t, Wd('l08', 3), p => at(540 * U, Y - 640 * U, p, () => txt('beats ~390%', 0, 0, 90 * U, RED)));
    penny(300 * U, Y + 480 * U, .85, {mood: 'proud', wing: .5}); max(780 * U, Y + 480 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot('Typical fee: $15 per $100. Not financial advice.', 1);
  }],
];
EV.push({t: Wd('l01', 1), type: 'swoosh'}, {t: Wd('l01', 9), type: 'pop'});
EV.push({t: Wd('l02', 6), type: 'tap'});
EV.push({t: Wd('l03', 12), type: 'pop'});
EV.push({t: Wd('l04', 5), type: 'tap'});
EV.push({t: Wd('l05', 10), type: 'pop'}, {t: Wd('l05', 14), type: 'coins', dur: .6});
EV.push({t: Wd('l06', 8), type: 'coins', dur: .8}, {t: Wd('l06', 13), type: 'sad'});
EV.push({t: Wd('l07', 0), type: 'pop'}, {t: Wd('l07', 18), type: 'shine'});
EV.push({t: Wd('l08', 1), type: 'pop'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
