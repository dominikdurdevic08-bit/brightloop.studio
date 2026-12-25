const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const GREEN = '#2e9e44', RED = '#d8263a', BLUE = '#2f6fd6', GREY = '#9aa1aa';
const P = (t, t0, f) => { if (t > t0) f(pop(t, t0)); };
// ---------- scenes: food delivery markup ----------
const EV = [];
const SC = [
  ['l01', t => {
    P(t, T('l01') + .1, p => burger(330 * U, Y + 20 * U, 3.0 * p));
    P(t, Wd('l01', 7), p => at(790 * U, Y + -110 * U, p, () => txt('$24', 0, 0, 230 * U, RED, 700), -.05));
    P(t, T('l01'), p => at(540 * U, Y + -800 * U, p, () => txt("$12 BURGER", 0, 0, 130 * U, INK, 700), -.02));
    P(t, Wd('l01', 5), p => at(540 * U, Y + -600 * U, p, () => txt("you paid $24", 0, 0, 110 * U, RED, 700), -.02));
    max(540 * U, Y + 560 * U, 1.15, {mood: 'worried', blink: blinkAt(t, 0.4)});
  }],
  ['l02', t => {
    P(t, T('l02') + .1, p => burger(540 * U, Y - 40 * U, 2.6 * p));
    P(t, T('l02'), p => at(540 * U, Y + -800 * U, p, () => txt("ordered on an app", 0, 0, 80 * U, INK, 400), -.02));
    P(t, Wd('l02', 10), p => at(540 * U, Y + -600 * U, p, () => txt("+$12 ???", 0, 0, 200 * U, RED, 700), -.02));
    penny(540 * U, Y + 540 * U, 0.95, {mood: 'worried', blink: blinkAt(t, 0.6)});
  }],
  ['l03', t => {
    P(t, T('l03') + .15, p => tag(300 * U, Y - 130 * U, 1.6 * p, '$12', '#e3f7e6'));
    P(t, Wd('l03', 6), p => tag(790 * U, Y - 130 * U, 1.6 * p, '$14', '#ffe3e3'));
    P(t, T('l03'), p => at(540 * U, Y + -800 * U, p, () => txt("+$2", 0, 0, 200 * U, RED, 700), -.02));
    P(t, Wd('l03', 4), p => at(540 * U, Y + -590 * U, p, () => txt("higher menu price", 0, 0, 85 * U, INK, 700), -.02));
    P(t, T('l03'), p => at(540 * U, Y + -330 * U, p, () => txt("counter     vs.     app", 0, 0, 60 * U, GREY, 400), -.02));
    max(540 * U, Y + 540 * U, 0.95, {mood: 'worried', blink: blinkAt(t, 0.4)});
  }],
  ['l04', t => {
    P(t, T('l04') + .1, p => tag(300 * U, Y - 130 * U, 1.6 * p, '+$6', '#ffe3e3'));
    P(t, Wd('l04', 7), p => tag(790 * U, Y - 130 * U, 1.6 * p, '+$4', '#fff8e1'));
    P(t, T('l04'), p => at(540 * U, Y + -800 * U, p, () => txt("delivery + service", 0, 0, 95 * U, INK, 700), -.02));
    P(t, Wd('l04', 11), p => at(540 * U, Y + -600 * U, p, () => txt("+ the tip", 0, 0, 110 * U, BLUE, 700), -.02));
    P(t, Wd('l04', 11), p => at(540 * U, Y + -400 * U, p, () => txt("$2 + $6 + $4 = $12", 0, 0, 80 * U, RED, 700), -.02));
    penny(540 * U, Y + 540 * U, 0.95, {mood: 'sad', blink: blinkAt(t, 0.6)});
  }],
  ['l05', t => {
    P(t, T('l05') + .2, p => money(540 * U, Y - 120 * U, 1.5 * p, '$12', .06));
    P(t, Wd('l05', 4), p => at(540 * U, Y + -820 * U, p, () => txt("2x a week", 0, 0, 100 * U, INK, 700), -.02));
    P(t, Wd('l05', 11), p => at(540 * U, Y + -600 * U, p, () => txt("$1,248", 0, 0, 230 * U, RED, 700), -.02));
    P(t, Wd('l05', 13), p => at(540 * U, Y + -420 * U, p, () => txt("a year, just extras", 0, 0, 75 * U, INK, 400), -.02));
    max(540 * U, Y + 540 * U, 0.95, {mood: 'sad', blink: blinkAt(t, 0.4)});
  }],
  ['l06', t => {
    P(t, T('l06') + .1, p => { axes(240 * U, Y - 10 * U, 600 * U, 300 * U); chartLine(240 * U, Y - 10 * U, 600 * U, 300 * U, [0, .08, .18, .3, .44, .6, .78, 1], GREEN, seg(t, T('l06'), T('l06') + 3)); });
    P(t, T('l06'), p => at(540 * U, Y + -820 * U, p, () => txt("invested at 7%", 0, 0, 80 * U, INK, 400), -.02));
    P(t, Wd('l06', 13), p => at(540 * U, Y + -610 * U, p, () => txt("$18,000", 0, 0, 220 * U, GREEN, 700), -.02));
    P(t, Wd('l06', 9), p => at(540 * U, Y + -430 * U, p, () => txt("after 10 years", 0, 0, 70 * U, INK, 400), -.02));
    penny(540 * U, Y + 540 * U, 0.95, {mood: 'happy', blink: blinkAt(t, 0.6)});
  }],
  ['l07', t => {
    P(t, Wd('l07', 7), p => check(540 * U, Y - 130 * U, 2.0 * p));
    P(t, T('l07'), p => at(540 * U, Y + -820 * U, p, () => txt("quit burgers? NO.", 0, 0, 90 * U, INK, 700), -.02));
    P(t, Wd('l07', 7), p => at(540 * U, Y + -640 * U, p, () => txt("1. order directly", 0, 0, 95 * U, BLUE, 700), -.02));
    P(t, Wd('l07', 11), p => at(540 * U, Y + -480 * U, p, () => txt("2. pick it up", 0, 0, 95 * U, GREEN, 700), -.02));
    max(540 * U, Y + 540 * U, 0.95, {mood: 'happy', blink: blinkAt(t, 0.4)});
  }],
  ['l08', t => {
    P(t, T('l08'), p => burger(540 * U, Y - 80 * U, 2.8 * p));
    P(t, T('l08'), p => at(540 * U, Y + -760 * U, p, () => txt("SAME BURGER", 0, 0, 120 * U, INK, 700), -.02));
    P(t, Wd('l08', 2), p => at(540 * U, Y + -580 * U, p, () => txt("HALF THE PRICE", 0, 0, 120 * U, GREEN, 700), -.02));
    penny(290 * U, Y + 390 * U, .8, {mood: 'proud', wing: .5}); max(790 * U, Y + 390 * U, .8, {mood: 'happy', blink: blinkAt(t, .5)});
    foot("Example prices, 7% not guaranteed. Not financial advice.", 1);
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
