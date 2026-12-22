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
    P(t, T('l01') + .25, p => gamepad(540 * U, Y - 180 * U, 1.6 * p));
    P(t, T('l01'), p => at(540 * U, Y + -860 * U, p, () => txt("AT CHECKOUT:", 0, 0, 70 * U, INK, 700), -.02));
    P(t, Wd('l01', 1), p => at(540 * U, Y + -690 * U, p, () => txt("$80", 0, 0, 190 * U, RED, 700), -.02));
    P(t, Wd('l01', 3), p => at(540 * U, Y + -520 * U, p, () => txt("warranty?", 0, 0, 80 * U, INK, 700), -.02));
    max(540 * U, Y + 540 * U, .8, {mood: 'worried', blink: blinkAt(t, .4)});
  }],
  ['l02', t => {
    P(t, T('l02') + .25, p => pie(540 * U, Y - 180 * U, 190 * U * p, [[.8, '#cfd4dc', '', 1], [.2, RED, '', 1]]));
    P(t, Wd('l02', 1), p => at(540 * U, Y + -840 * U, p, () => txt("$400 gadget", 0, 0, 70 * U, INK, 400), -.02));
    P(t, Wd('l02', 5), p => at(540 * U, Y + -660 * U, p, () => txt("+20%", 0, 0, 200 * U, RED, 700), -.02));
    P(t, Wd('l02', 6), p => at(540 * U, Y + -500 * U, p, () => txt("extra", 0, 0, 70 * U, INK, 400), -.02));
    penny(540 * U, Y + 540 * U, .8, {mood: 'worried', blink: blinkAt(t, .6)});
  }],
  ['l03', t => {
    P(t, T('l03') + .25, p => check(540 * U, Y - 180 * U, 1.8 * p));
    P(t, T('l03'), p => at(540 * U, Y + -840 * U, p, () => txt("MAKER'S WARRANTY", 0, 0, 70 * U, INK, 700), -.02));
    P(t, Wd('l03', 5), p => at(540 * U, Y + -660 * U, p, () => txt("covers defects", 0, 0, 90 * U, GREEN, 700), -.02));
    P(t, Wd('l03', 8), p => at(540 * U, Y + -500 * U, p, () => txt("~1 year", 0, 0, 90 * U, GREEN, 700), -.02));
    max(540 * U, Y + 540 * U, .8, {mood: 'happy', blink: blinkAt(t, .4)});
  }],
  ['l04', t => {
    P(t, T('l04') + .25, p => { tag(320 * U, Y - 180 * U, 1.2 * p, 'free', '#e3f7e6'); tag(760 * U, Y - 180 * U, 1.2 * p, '$80', '#ffe3e3'); });
    P(t, T('l04'), p => at(540 * U, Y + -820 * U, p, () => txt("paying twice?", 0, 0, 80 * U, INK, 700), -.02));
    P(t, Wd('l04', 10), p => at(540 * U, Y + -620 * U, p, () => txt("now what?", 0, 0, 100 * U, BLUE, 700), -.02));
    penny(540 * U, Y + 540 * U, .8, {mood: 'worried', blink: blinkAt(t, .6)});
  }],
  ['l05', t => {
    P(t, T('l05') + .25, p => money(540 * U, Y - 180 * U, 1.5 * p, 'CARD', -.06));
    P(t, Wd('l05', 1), p => at(540 * U, Y + -840 * U, p, () => txt("credit cards", 0, 0, 80 * U, INK, 700), -.02));
    P(t, Wd('l05', 3), p => at(540 * U, Y + -680 * U, p, () => txt("may add time", 0, 0, 90 * U, GREEN, 700), -.02));
    P(t, Wd('l05', 8), p => at(540 * U, Y + -520 * U, p, () => txt("for free", 0, 0, 90 * U, GREEN, 700), -.02));
    P(t, Wd('l05', 9), p => at(540 * U, Y + -360 * U, p, () => txt("check yours", 0, 0, 60 * U, BLUE, 400), -.02));
    max(540 * U, Y + 540 * U, .8, {mood: 'happy', blink: blinkAt(t, .4)});
  }],
  ['l06', t => {
    P(t, T('l06') + .25, p => mattress(540 * U, Y - 180 * U, 1.0 * p));
    P(t, T('l06'), p => at(540 * U, Y + -840 * U, p, () => txt("INSTEAD:", 0, 0, 70 * U, BLUE, 700), -.02));
    P(t, Wd('l06', 3), p => at(540 * U, Y + -660 * U, p, () => txt("+$80", 0, 0, 190 * U, GREEN, 700), -.02));
    P(t, Wd('l06', 5), p => at(540 * U, Y + -500 * U, p, () => txt("to savings", 0, 0, 70 * U, INK, 400), -.02));
    penny(540 * U, Y + 540 * U, .8, {mood: 'proud', blink: blinkAt(t, .6)});
  }],
  ['l07', t => {
    P(t, T('l07'), p => at(540 * U, Y + -860 * U, p, () => txt("skip it 5 times", 0, 0, 70 * U, INK, 400), -.02));
    P(t, Wd('l07', 6), p => at(540 * U, Y + -660 * U, p, () => txt("$400", 0, 0, 190 * U, GREEN, 700), -.02));
    P(t, Wd('l07', 9), p => at(540 * U, Y + -500 * U, p, () => txt("for repairs", 0, 0, 70 * U, INK, 400), -.02));
    stack(540 * U, Y + 180 * U, 6, 54);
  }],
  ['l08', t => {
    P(t, T('l08') + .25, p => trophy(540 * U, Y - 180 * U, 1.4 * p));
    P(t, T('l08'), p => at(540 * U, Y + -760 * U, p, () => txt("BE YOUR OWN", 0, 0, 100 * U, INK, 700), -.02));
    P(t, Wd('l08', 3), p => at(540 * U, Y + -590 * U, p, () => txt("WARRANTY", 0, 0, 120 * U, GREEN, 700), -.02));
    penny(300 * U, Y + 480 * U, .85, {mood: 'proud', wing: .5}); max(780 * U, Y + 480 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot("Example: $80 plan on a $400 item. Terms vary. Not financial advice.", 1);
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
