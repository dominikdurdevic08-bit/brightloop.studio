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
    P(t, T('l01') + .25, p => money(540 * U, Y - 180 * U, 1.5 * p, '$540', -.08));
    P(t, T('l01'), p => at(540 * U, Y + -860 * U, p, () => txt("YOUR PHONE BILL", 0, 0, 70 * U, INK, 700), -.02));
    P(t, Wd('l01', 6), p => at(540 * U, Y + -660 * U, p, () => txt("-$540", 0, 0, 200 * U, RED, 700), -.02));
    P(t, Wd('l01', 9), p => at(540 * U, Y + -500 * U, p, () => txt("a year", 0, 0, 70 * U, INK, 400), -.02));
    max(540 * U, Y + 540 * U, .8, {mood: 'worried', blink: blinkAt(t, .4)});
  }],
  ['l02', t => {
    P(t, T('l02') + .25, p => { tag(320 * U, Y - 180 * U, 1.3 * p, '$70', '#ffe3e3'); tag(760 * U, Y - 180 * U, 1.3 * p, '$25', '#e3f7e6'); });
    P(t, T('l02'), p => at(540 * U, Y + -860 * U, p, () => txt("YOU PAY", 0, 0, 70 * U, INK, 700), -.02));
    P(t, Wd('l02', 3), p => at(540 * U, Y + -700 * U, p, () => txt("$70/mo", 0, 0, 150 * U, RED, 700), -.02));
    P(t, Wd('l02', 8), p => at(540 * U, Y + -500 * U, p, () => txt("smaller carrier:", 0, 0, 60 * U, INK, 400), -.02));
    P(t, Wd('l02', 14), p => at(540 * U, Y + -360 * U, p, () => txt("$25/mo", 0, 0, 150 * U, GREEN, 700), -.02));
    penny(540 * U, Y + 540 * U, .8, {mood: 'worried', blink: blinkAt(t, .6)});
  }],
  ['l03', t => {
    P(t, T('l03') + .25, p => cross(540 * U, Y - 180 * U, 1.8 * p));
    P(t, Wd('l03', 1), p => at(540 * U, Y + -760 * U, p, () => txt("$45", 0, 0, 200 * U, RED, 700), -.02));
    P(t, Wd('l03', 4), p => at(540 * U, Y + -580 * U, p, () => txt("gone every month", 0, 0, 70 * U, INK, 400), -.02));
    P(t, Wd('l03', 8), p => at(540 * U, Y + -400 * U, p, () => txt("for what?", 0, 0, 80 * U, BLUE, 700), -.02));
    max(540 * U, Y + 540 * U, .8, {mood: 'sad', blink: blinkAt(t, .4)});
  }],
  ['l04', t => {
    P(t, T('l04') + .25, p => building(540 * U, Y - 180 * U, 1.0 * p));
    P(t, T('l04'), p => at(540 * U, Y + -800 * U, p, () => txt("CHEAP PLAN,", 0, 0, 70 * U, INK, 700), -.02));
    P(t, Wd('l04', 7), p => at(540 * U, Y + -640 * U, p, () => txt("SAME BIG", 0, 0, 100 * U, GREEN, 700), -.02));
    P(t, Wd('l04', 9), p => at(540 * U, Y + -500 * U, p, () => txt("NETWORKS", 0, 0, 100 * U, GREEN, 700), -.02));
    P(t, T('l04'), p => at(540 * U, Y + -340 * U, p, () => txt("(many carriers)", 0, 0, 48 * U, GREY, 400), -.02));
    penny(540 * U, Y + 540 * U, .8, {mood: 'happy', blink: blinkAt(t, .6)});
  }],
  ['l05', t => {
    P(t, T('l05') + .25, p => { axes(240 * U, Y - 60 * U, 600 * U, 320 * U); chartLine(240 * U, Y - 60 * U, 600 * U, 320 * U, [0, .08, .18, .3, .44, .6, .78, 1], GREEN, seg(t, T('l05'), T('l05') + 2.5)); });
    P(t, Wd('l05', 1), p => at(540 * U, Y + -860 * U, p, () => txt("$45 a month at 7%", 0, 0, 60 * U, INK, 400), -.02));
    P(t, Wd('l05', 7), p => at(540 * U, Y + -700 * U, p, () => txt("after 10 years:", 0, 0, 60 * U, INK, 400), -.02));
    P(t, Wd('l05', 12), p => at(540 * U, Y + -500 * U, p, () => txt("$7,800", 0, 0, 190 * U, GREEN, 700), -.02));
    max(540 * U, Y + 540 * U, .8, {mood: 'happy', blink: blinkAt(t, .4)});
  }],
  ['l06', t => {
    P(t, T('l06') + .25, p => gauge(540 * U, Y - 180 * U, 1.0 * p, .3, 'GB'));
    P(t, T('l06'), p => at(540 * U, Y + -860 * U, p, () => txt("STEP 1", 0, 0, 70 * U, BLUE, 700), -.02));
    P(t, Wd('l06', 3), p => at(540 * U, Y + -680 * U, p, () => txt("check your", 0, 0, 90 * U, INK, 700), -.02));
    P(t, Wd('l06', 5), p => at(540 * U, Y + -520 * U, p, () => txt("data use", 0, 0, 110 * U, GREEN, 700), -.02));
    penny(540 * U, Y + 540 * U, .8, {mood: 'happy', blink: blinkAt(t, .6)});
  }],
  ['l07', t => {
    P(t, T('l07') + .25, p => check(540 * U, Y - 180 * U, 1.8 * p));
    P(t, T('l07'), p => at(540 * U, Y + -860 * U, p, () => txt("STEP 2", 0, 0, 70 * U, BLUE, 700), -.02));
    P(t, Wd('l07', 1), p => at(540 * U, Y + -680 * U, p, () => txt("compare prepaid", 0, 0, 90 * U, INK, 700), -.02));
    P(t, Wd('l07', 6), p => at(540 * U, Y + -500 * U, p, () => txt("keep your number", 0, 0, 90 * U, GREEN, 700), -.02));
    max(540 * U, Y + 540 * U, .8, {mood: 'happy', blink: blinkAt(t, .4)});
  }],
  ['l08', t => {
    P(t, T('l08') + .25, p => money(540 * U, Y - 180 * U, 1.4 * p, '$45', .08));
    P(t, T('l08'), p => at(540 * U, Y + -760 * U, p, () => txt("SAME CALLS", 0, 0, 100 * U, INK, 700), -.02));
    P(t, Wd('l08', 2), p => at(540 * U, Y + -600 * U, p, () => txt("SMALLER BILL", 0, 0, 100 * U, GREEN, 700), -.02));
    penny(300 * U, Y + 480 * U, .85, {mood: 'proud', wing: .5}); max(780 * U, Y + 480 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot("Example: $70 vs $25 plan, 7% return (not guaranteed). Not financial advice.", 1);
  }],
];
EV.push({t: T('l01') + .5, type: 'pop'});
EV.push({t: T('l02') + .5, type: 'pop'});
EV.push({t: T('l03') + .5, type: 'pop'});
EV.push({t: T('l04') + .5, type: 'pop'});
EV.push({t: T('l05') + .5, type: 'pop'});
EV.push({t: T('l06') + .5, type: 'pop'});
EV.push({t: T('l07') + .5, type: 'pop'});
EV.push({t: T('l08') + .5, type: 'pop'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
