const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
const GREEN = '#2e9e44', RED = '#d8263a', BLUE = '#2f6fd6', GREY = '#9aa1aa';
const P = (t, t0, f) => { if (t > t0) f(pop(t, t0)); };
// ---------- scenes: car depreciation ----------
const EV = [];
const SC = [
  ['l01', t => {
    car(540 * U, Y - 40 * U, 1.3);
    P(t, Wd('l01', 4), p => tag(820 * U, Y - 420 * U, 1.2 * p, '$30,000'));
    max(260 * U, Y + 500 * U, .8, {blink: blinkAt(t, .3), mood: 'proud', wing: .4});
  }],
  ['l02', t => {
    car(540 * U, Y - 40 * U, 1.3);
    P(t, T('l02'), p => at(540 * U, Y - 780 * U, p, () => txt('off the lot...', 0, 0, 64 * U, INK, 400)));
    P(t, Wd('l02', 13), p => tag(820 * U, Y - 420 * U, 1.2 * p, '$27,000', '#ffe3e3'));
    max(260 * U, Y + 500 * U, .8, {blink: blinkAt(t, .6), mood: 'worried'});
  }],
  ['l03', t => {
    const k = seg(t, T('l03'), Wd('l03', 2));
    P(t, T('l03'), p => at(540 * U, Y - 780 * U, p, () => txt(fmt(3000 * eo(k)), 0, 0, 150 * U, RED), -.03));
    P(t, Wd('l03', 2), p => at(540 * U, Y - 620 * U, p, () => { txt('GONE', 0, 0, 80 * U, RED); cross(820 * U, Y - 620 * U, 1.0 * p); }));
    max(540 * U, Y + 500 * U, .8, {blink: blinkAt(t, .4), mood: 'sad', tearT: t * .6});
  }],
  ['l04', t => {
    car(540 * U, Y - 40 * U, 1.1, 0);
    P(t, T('l04'), p => at(540 * U, Y - 800 * U, p, () => txt('after 1 year', 0, 0, 60 * U, INK, 400)));
    P(t, Wd('l04', 9), p => tag(820 * U, Y - 420 * U, 1.2 * p, '$24,000', '#ffe3e3'));
    penny(260 * U, Y + 500 * U, .8, {blink: blinkAt(t, .8), mood: 'worried'});
  }],
  ['l05', t => {
    const k = seg(t, Wd('l05', 2), Wd('l05', 4));
    bar(200 * U, Y - 80 * U, 680 * U, 90 * U, .8 * eo(k), RED);
    P(t, Wd('l05', 2), p => at(540 * U, Y - 740 * U, p, () => txt('~20%', 0, 0, 130 * U, RED)));
    P(t, Wd('l05', 6), p => at(540 * U, Y + 120 * U, p, () => txt('in 12 months', 0, 0, 56 * U, '#555', 400)));
    max(540 * U, Y + 520 * U, .7, {blink: blinkAt(t, .5), mood: 'worried'});
  }],
  ['l06', t => {
    car(290 * U, Y - 40 * U, .85, 0);
    at(290 * U, Y - 420 * U, 1, () => txt('2-3 years old', 0, 0, 46 * U, INK, 400));
    car(790 * U, Y - 40 * U, .85, 0);
    at(790 * U, Y - 420 * U, 1, () => txt('brand new', 0, 0, 46 * U, '#777', 400));
    P(t, T('l06'), p => at(540 * U, Y - 780 * U, p, () => txt('SKIPS THE DROP', 0, 0, 68 * U, GREEN), -.02));
    penny(540 * U, Y + 540 * U, .7, {blink: blinkAt(t, .4), mood: 'happy'});
  }],
  ['l07', t => {
    stack(300 * U, Y - 140 * U, 10, 70);
    at(300 * U, Y - 700 * U, 1, () => txt('same car', 0, 0, 52 * U, INK));
    P(t, Wd('l07', 3), p => at(800 * U, Y - 740 * U, p, () => txt('thousands', 0, 0, 72 * U, GREEN)));
    P(t, Wd('l07', 3), p => at(800 * U, Y - 610 * U, p, () => txt('cheaper', 0, 0, 72 * U, GREEN)));
    max(540 * U, Y + 560 * U, .7, {blink: blinkAt(t, .6), mood: 'proud'});
  }],
  ['l08', t => {
    P(t, T('l08'), p => at(540 * U, Y - 760 * U, p, () => txt('LET SOMEONE ELSE', 0, 0, 68 * U, INK), -.02));
    P(t, Wd('l08', 3), p => at(540 * U, Y - 620 * U, p, () => txt('PAY FOR "NEW"', 0, 0, 86 * U, BLUE), -.02));
    penny(300 * U, Y + 480 * U, .85, {mood: 'proud', wing: .5}); max(780 * U, Y + 480 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot('Typical depreciation estimates, actual loss varies by make/model. Not financial advice.', 1);
  }],
];
EV.push({t: Wd('l01', 4), type: 'shine'});
EV.push({t: T('l02'), type: 'swoosh'}, {t: Wd('l02', 13), type: 'tap'});
EV.push({t: T('l03'), type: 'sad'}, {t: Wd('l03', 2), type: 'stamp'});
EV.push({t: Wd('l04', 9), type: 'tap'});
EV.push({t: Wd('l05', 2), type: 'bang'});
EV.push({t: T('l06'), type: 'shine'});
EV.push({t: Wd('l07', 3), type: 'coins', dur: .8});
EV.push({t: T('l08'), type: 'pop'}, {t: Wd('l08', 3), type: 'bang'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
