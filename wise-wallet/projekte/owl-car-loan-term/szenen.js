const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const GREEN = '#2e9e44', RED = '#d8263a', BLUE = '#2f6fd6', GREY = '#9aa1aa';
const P = (t, t0, f) => { if (t > t0) f(pop(t, t0)); };
// ---------- scenes: car loan term ----------
const EV = [];
const SC = [
  ['l01', t => {
    car(540 * U, Y - 260 * U, 1.3, 0, t);
    P(t, Wd('l01', 4), p => at(540 * U, Y - 780 * U, p, () => txt('-$4,710', 0, 0, 170 * U, RED), -.02));
    P(t, Wd('l01', 1), p => at(540 * U, Y - 600 * U, p, () => txt('lower payment?', 0, 0, 60 * U, INK, 400)));
    max(540 * U, Y + 540 * U, .8, {blink: blinkAt(t, .3), mood: 'worried'});
  }],
  ['l02', t => {
    car(540 * U, Y - 220 * U, 1.1, 0, t);
    P(t, Wd('l02', 2), p => at(540 * U, Y - 780 * U, p, () => txt('$30,000 LOAN', 0, 0, 110 * U, INK), -.02));
    P(t, Wd('l02', 8), p => at(540 * U, Y - 630 * U, p, () => txt('9% interest', 0, 0, 70 * U, RED, 400)));
    penny(540 * U, Y + 540 * U, .8, {blink: blinkAt(t, .6)});
  }],
  ['l03', t => {
    P(t, Wd('l03', 3), p => calendar(300 * U, Y - 420 * U, .9 * p, 'LOAN', '4', 'years'));
    P(t, Wd('l03', 9), p => at(760 * U, Y - 460 * U, p, () => txt('$747', 0, 0, 130 * U, INK), -.02));
    P(t, Wd('l03', 10), p => at(760 * U, Y - 340 * U, p, () => txt('a month', 0, 0, 52 * U, INK, 400)));
    max(540 * U, Y + 540 * U, .75, {blink: blinkAt(t, .5), mood: 'worried'});
  }],
  ['l04', t => {
    P(t, Wd('l04', 3), p => calendar(300 * U, Y - 420 * U, .9 * p, 'LOAN', '7', 'years'));
    P(t, Wd('l04', 10), p => at(760 * U, Y - 460 * U, p, () => txt('$483', 0, 0, 130 * U, GREEN), -.02));
    P(t, Wd('l04', 12), p => at(760 * U, Y - 340 * U, p, () => txt('a month', 0, 0, 52 * U, INK, 400)));
    P(t, Wd('l04', 14), p => at(540 * U, Y - 800 * U, p, () => txt('sounds better?', 0, 0, 66 * U, BLUE, 400)));
    max(540 * U, Y + 540 * U, .75, {blink: blinkAt(t, .5), mood: 'happy'});
  }],
  ['l05', t => {
    const k = seg(t, Wd('l05', 3), Wd('l05', 9));
    P(t, T('l05'), p => at(540 * U, Y - 860 * U, p, () => txt('TOTAL INTEREST', 0, 0, 72 * U, INK), -.02));
    at(540 * U, Y - 720 * U, 1, () => txt('7 years', 0, 0, 50 * U, RED, 400));
    bar(140 * U, Y - 680 * U, 800 * U, 70 * U, eo(k), RED);
    P(t, Wd('l05', 5), p => at(540 * U, Y - 540 * U, p, () => txt('$10,544', 0, 0, 90 * U, RED)));
    P(t, Wd('l05', 10), p => { at(540 * U, Y - 420 * U, 1, () => txt('4 years', 0, 0, 50 * U, GREY, 400)); bar(140 * U, Y - 380 * U, 800 * U, 70 * U, .553 * eo(p), GREY); at(540 * U, Y - 250 * U, p, () => txt('$5,834', 0, 0, 80 * U, GREY)); });
    max(540 * U, Y + 580 * U, .7, {blink: blinkAt(t, .4), mood: 'sad'});
  }],
  ['l06', t => {
    const k = seg(t, T('l06'), Wd('l06', 4));
    P(t, T('l06'), p => at(540 * U, Y - 760 * U, p, () => txt('+$' + Math.round(4710 * eo(k)).toLocaleString('en-US'), 0, 0, 170 * U, RED), -.02));
    P(t, Wd('l06', 6), p => at(540 * U, Y - 590 * U, p, () => txt('for the SAME car', 0, 0, 62 * U, INK, 400)));
    P(t, Wd('l06', 6), p => car(540 * U, Y - 240 * U, .9 * p, 0, t));
    penny(540 * U, Y + 560 * U, .75, {blink: blinkAt(t, .4), mood: 'angry'});
  }],
  ['l07', t => {
    car(540 * U, Y - 260 * U, 1.0, 0, t);
    P(t, Wd('l07', 5), p => at(540 * U, Y - 800 * U, p, () => txt('car worth: less', 0, 0, 66 * U, RED), -.02));
    P(t, Wd('l07', 10), p => at(540 * U, Y - 680 * U, p, () => txt('than you still owe', 0, 0, 56 * U, INK, 400)));
    max(540 * U, Y + 560 * U, .75, {blink: blinkAt(t, .5), mood: 'worried'});
  }],
  ['l08', t => {
    P(t, T('l08'), p => at(540 * U, Y - 800 * U, p, () => txt('SHORTEST LOAN', 0, 0, 80 * U, INK), -.02));
    P(t, Wd('l08', 4), p => at(540 * U, Y - 680 * U, p, () => txt('you can afford', 0, 0, 58 * U, GREEN, 400)));
    P(t, Wd('l08', 8), p => at(540 * U, Y - 570 * U, p, () => txt('not the lowest payment', 0, 0, 48 * U, RED, 400)));
    penny(300 * U, Y + 480 * U, .85, {mood: 'proud', wing: .5}); max(780 * U, Y + 480 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot('Example: $30,000 at 9% APR, 48 vs 84 months ($5,834 vs $10,544 interest). Rates vary. Not financial advice.', 1);
  }],
];
EV.push({t: Wd('l01', 4), type: 'swoosh'});
EV.push({t: Wd('l02', 2), type: 'tap'}, {t: Wd('l02', 8), type: 'pop'});
EV.push({t: Wd('l03', 3), type: 'pop'}, {t: Wd('l03', 9), type: 'tap'});
EV.push({t: Wd('l04', 3), type: 'pop'}, {t: Wd('l04', 10), type: 'shine'});
EV.push({t: Wd('l05', 3), type: 'coins', dur: .8}, {t: T('l05'), type: 'sad'});
EV.push({t: T('l06'), type: 'coins', dur: .6});
EV.push({t: Wd('l07', 5), type: 'pop'});
EV.push({t: T('l08'), type: 'pop'}, {t: Wd('l08', 4), type: 'shine'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
