const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const GREEN = '#2e9e44', RED = '#d8263a', BLUE = '#2f6fd6', GREY = '#9aa1aa';
const P = (t, t0, f) => { if (t > t0) f(pop(t, t0)); };
// ---------- scenes: ATM fees ----------
const EV = [];
const SC = [
  ['l01', t => {
    building(540 * U, Y + 40 * U, 1.6, '#9aa1aa', 0);
    P(t, Wd('l01', 4), p => tag(820 * U, Y - 460 * U, 1.2 * p, '-$4.77', '#ffe3e3', 40));
    P(t, Wd('l01', 9), p => money(300 * U, Y - 420 * U, .9 * p, '$20', -.1));
    max(260 * U, Y + 540 * U, .8, {blink: blinkAt(t, .3), mood: 'worried'});
  }],
  ['l02', t => {
    const k = seg(t, Wd('l02', 7), Wd('l02', 11));
    P(t, T('l02'), p => at(540 * U, Y - 760 * U, p, () => txt('$' + (4.77 * eo(k)).toFixed(2), 0, 0, 160 * U, RED), -.02));
    P(t, Wd('l02', 4), p => at(540 * U, Y - 580 * U, p, () => txt('average out-of-network ATM', 0, 0, 48 * U, INK, 400)));
    penny(540 * U, Y + 540 * U, .8, {blink: blinkAt(t, .6), mood: 'worried'});
  }],
  ['l03', t => {
    P(t, Wd('l03', 4), p => at(540 * U, Y - 660 * U, p, () => txt('ATM owner: $3.19', 0, 0, 72 * U, RED)));
    P(t, Wd('l03', 10), p => at(540 * U, Y - 520 * U, p, () => txt('your bank: +$1.58', 0, 0, 72 * U, RED)));
    P(t, T('l03'), p => at(540 * U, Y - 860 * U, p, () => txt('YOU PAY TWICE', 0, 0, 76 * U, RED), -.02));
    max(540 * U, Y + 540 * U, .75, {blink: blinkAt(t, .5), mood: 'sad'});
  }],
  ['l04', t => {
    const k = seg(t, Wd('l04', 6), Wd('l04', 11));
    P(t, T('l04'), p => at(540 * U, Y - 800 * U, p, () => txt('2× A WEEK', 0, 0, 80 * U, INK), -.02));
    P(t, Wd('l04', 6), p => at(540 * U, Y - 600 * U, p, () => txt('$' + Math.round(496 * eo(k)), 0, 0, 170 * U, RED), -.02));
    P(t, Wd('l04', 10), p => at(540 * U, Y - 450 * U, p, () => txt('a year', 0, 0, 52 * U, INK, 400)));
    stack(540 * U, Y + 120 * U, 7, 54);
  }],
  ['l05', t => {
    P(t, T('l05'), p => at(540 * U, Y - 760 * U, p, () => txt('$496', 0, 0, 120 * U, RED)));
    P(t, Wd('l05', 4), p => at(540 * U, Y - 610 * U, p, () => txt('for YOUR OWN cash', 0, 0, 56 * U, INK, 400)));
    P(t, Wd('l05', 10), p => at(540 * U, Y - 470 * U, p, () => txt('how do you stop it?', 0, 0, 52 * U, BLUE, 400)));
    penny(540 * U, Y + 520 * U, .8, {blink: blinkAt(t, .4), mood: 'worried'});
  }],
  ['l06', t => {
    P(t, T('l06'), p => building(300 * U, Y - 120 * U, 1.0 * p, '#2f6fd6', 0));
    P(t, Wd('l06', 7), p => shop(780 * U, Y - 80 * U, .9 * p));
    P(t, Wd('l06', 7), p => at(540 * U, Y - 820 * U, p, () => txt('CASH BACK', 0, 0, 76 * U, INK), -.02));
    P(t, Wd('l06', 13), p => at(540 * U, Y - 700 * U, p, () => txt('$0 fee', 0, 0, 72 * U, GREEN), -.02));
    max(540 * U, Y + 560 * U, .75, {blink: blinkAt(t, .5), mood: 'happy'});
  }],
  ['l07', t => {
    P(t, T('l07'), p => card(540 * U, Y - 300 * U, 1.3 * p, -.05, .3));
    P(t, Wd('l07', 6), p => at(540 * U, Y - 760 * U, p, () => txt('FEES REFUNDED', 0, 0, 70 * U, GREEN), -.02));
    penny(300 * U, Y + 520 * U, .8, {mood: 'proud', wing: .4, blink: blinkAt(t, .3)});
  }],
  ['l08', t => {
    P(t, T('l08'), p => at(540 * U, Y - 780 * U, p, () => txt('STOP PAYING RENT', 0, 0, 66 * U, INK), -.02));
    P(t, Wd('l08', 4), p => at(540 * U, Y - 670 * U, p, () => txt('on your own money', 0, 0, 54 * U, GREEN, 400)));
    penny(300 * U, Y + 480 * U, .85, {mood: 'proud', wing: .5}); max(780 * U, Y + 480 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot('Avg. ATM cost per Bankrate 2024 survey ($3.19 + $1.58); fees vary by bank. Not financial advice.', 1);
  }],
];
EV.push({t: Wd('l01', 4), type: 'swoosh'});
EV.push({t: T('l02'), type: 'tap'}, {t: Wd('l02', 4), type: 'tap'});
EV.push({t: Wd('l03', 4), type: 'pop'}, {t: Wd('l03', 10), type: 'pop'});
EV.push({t: Wd('l04', 6), type: 'coins', dur: .8});
EV.push({t: T('l05'), type: 'sad'});
EV.push({t: Wd('l06', 7), type: 'pop'}, {t: Wd('l06', 13), type: 'shine'});
EV.push({t: Wd('l07', 6), type: 'shine'});
EV.push({t: T('l08'), type: 'pop'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
