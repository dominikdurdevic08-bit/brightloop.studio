const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const GREEN = '#2e9e44', RED = '#d8263a', BLUE = '#2f6fd6', GREY = '#9aa1aa';
const P = (t, t0, f) => { if (t > t0) f(pop(t, t0)); };
// ---------- scenes: store card ----------
const EV = [];
const SC = [
  ['l01', t => {
    P(t, Wd('l01', 1), p => at(540 * U, Y - 800 * U, p, () => txt('20% OFF', 0, 0, 150 * U, GREEN), -.02));
    P(t, Wd('l01', 9), p => at(540 * U, Y - 640 * U, p, () => txt('could cost you $117', 0, 0, 70 * U, RED)));
    card(540 * U, Y - 280 * U, 1.1, -.06, 0);
    max(540 * U, Y + 540 * U, .8, {blink: blinkAt(t, .3), mood: 'worried'});
  }],
  ['l02', t => {
    shop(300 * U, Y + 80 * U, .9);
    P(t, Wd('l02', 3), p => at(700 * U, Y - 700 * U, p, () => txt('open our card?', 0, 0, 64 * U, INK, 400)));
    P(t, Wd('l02', 8), p => at(700 * U, Y - 580 * U, p, () => txt('SAVE 20%', 0, 0, 100 * U, GREEN), -.02));
    penny(780 * U, Y + 520 * U, .75, {blink: blinkAt(t, .6), mood: 'happy'});
  }],
  ['l03', t => {
    P(t, T('l03'), p => at(540 * U, Y - 800 * U, p, () => txt('$500', 0, 0, 130 * U, GREY), -.02));
    if (t > Wd('l03', 6)) line(390 * U, Y - 800 * U, 690 * U, Y - 800 * U, 12, RED);
    P(t, Wd('l03', 7), p => at(540 * U, Y - 620 * U, p, () => txt('$400', 0, 0, 150 * U, GREEN), -.02));
    P(t, Wd('l03', 10), p => at(540 * U, Y - 470 * U, p, () => txt('saved: $100', 0, 0, 64 * U, INK, 400)));
    P(t, Wd('l03', 13), p => at(540 * U, Y - 360 * U, p, () => txt('...but', 0, 0, 64 * U, RED, 400)));
    max(540 * U, Y + 540 * U, .75, {blink: blinkAt(t, .4), mood: t > Wd('l03', 13) ? 'worried' : 'happy'});
  }],
  ['l04', t => {
    P(t, Wd('l04', 4), p => at(540 * U, Y - 780 * U, p, () => txt('~30% APR', 0, 0, 150 * U, RED), -.02));
    P(t, Wd('l04', 8), p => at(540 * U, Y - 620 * U, p, () => txt('normal card: ~22%', 0, 0, 60 * U, INK, 400)));
    card(540 * U, Y - 260 * U, 1.0, .05, 0);
    penny(540 * U, Y + 560 * U, .75, {blink: blinkAt(t, .5), mood: 'worried'});
  }],
  ['l05', t => {
    const k = seg(t, Wd('l05', 6), E('l05'));
    P(t, Wd('l05', 1), p => at(540 * U, Y - 820 * U, p, () => txt('$25 / month', 0, 0, 90 * U, INK), -.02));
    const mo = 1 + Math.floor(k * 20);
    calendar(540 * U, Y - 360 * U, .85, 'MONTH', String(mo), 'still paying');
    max(540 * U, Y + 560 * U, .7, {blink: blinkAt(t, .5), mood: 'sad'});
  }],
  ['l06', t => {
    const k = seg(t, Wd('l06', 2), Wd('l06', 6));
    P(t, Wd('l06', 2), p => at(540 * U, Y - 780 * U, p, () => txt('$' + Math.round(117 * eo(k)), 0, 0, 170 * U, RED), -.02));
    P(t, Wd('l06', 7), p => at(540 * U, Y - 620 * U, p, () => txt('in interest', 0, 0, 60 * U, INK, 400)));
    P(t, Wd('l06', 9), p => at(540 * U, Y - 480 * U, p, () => txt('discount: $100', 0, 0, 66 * U, GREY, 400)));
    if (t > Wd('l06', 13)) line(320 * U, Y - 480 * U, 760 * U, Y - 480 * U, 10, RED);
    stack(540 * U, Y + 150 * U, 6, 54);
  }],
  ['l07', t => {
    P(t, Wd('l07', 3), p => at(540 * U, Y - 800 * U, p, () => txt('THE RULE', 0, 0, 110 * U, BLUE), -.02));
    P(t, Wd('l07', 10), p => at(540 * U, Y - 660 * U, p, () => txt('pay it ALL', 0, 0, 80 * U, GREEN)));
    P(t, Wd('l07', 14), p => at(540 * U, Y - 550 * U, p, () => txt('on the first bill', 0, 0, 60 * U, INK, 400)));
    P(t, Wd('l07', 14), p => calendar(540 * U, Y - 220 * U, .7 * p, 'BILL', '1', 'paid in full'));
    penny(540 * U, Y + 560 * U, .75, {mood: 'proud', wing: .4, blink: blinkAt(t, .3)});
  }],
  ['l08', t => {
    P(t, Wd('l08', 2), p => at(540 * U, Y - 790 * U, p, () => txt('20% = REAL', 0, 0, 110 * U, GREEN), -.02));
    P(t, Wd('l08', 9), p => at(540 * U, Y - 660 * U, p, () => txt('otherwise: no thanks', 0, 0, 58 * U, INK, 400)));
    penny(300 * U, Y + 480 * U, .85, {mood: 'proud', wing: .5}); max(780 * U, Y + 480 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot('Example: $400 at 30% APR, $25/mo. Not financial advice.', 1);
  }],
];
EV.push({t: Wd('l01', 1), type: 'swoosh'}, {t: Wd('l01', 9), type: 'pop'});
EV.push({t: Wd('l02', 8), type: 'shine'});
EV.push({t: Wd('l03', 7), type: 'pop'}, {t: Wd('l03', 13), type: 'sad'});
EV.push({t: Wd('l04', 4), type: 'tap'});
EV.push({t: Wd('l05', 1), type: 'pop'});
EV.push({t: Wd('l06', 2), type: 'coins', dur: .8});
EV.push({t: Wd('l07', 3), type: 'pop'}, {t: Wd('l07', 10), type: 'shine'});
EV.push({t: Wd('l08', 2), type: 'pop'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
