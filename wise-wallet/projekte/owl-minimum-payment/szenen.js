const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const GREEN = '#2e9e44', RED = '#d8263a', BLUE = '#2f6fd6', GREY = '#9aa1aa';
const P = (t, t0, f) => { if (t > t0) f(pop(t, t0)); };
// ---------- scenes: minimum payment ----------
const EV = [];
const SC = [
  ['l01', t => {
    card(540 * U, Y - 300 * U, 1.3, -.05, 0);
    P(t, Wd('l01', 12), p => at(540 * U, Y - 780 * U, p, () => txt('15 YEARS', 0, 0, 160 * U, RED), -.02));
    P(t, Wd('l01', 3), p => at(540 * U, Y - 620 * U, p, () => txt('paying the minimum', 0, 0, 58 * U, INK, 400)));
    max(540 * U, Y + 540 * U, .8, {blink: blinkAt(t, .3), mood: 'worried'});
  }],
  ['l02', t => {
    P(t, Wd('l02', 1), p => at(540 * U, Y - 780 * U, p, () => txt('22% APR', 0, 0, 150 * U, RED), -.02));
    P(t, Wd('l02', 5), p => at(540 * U, Y - 620 * U, p, () => txt('minimum = interest', 0, 0, 62 * U, INK, 400)));
    P(t, Wd('l02', 10), p => at(540 * U, Y - 530 * U, p, () => txt('+ about 1%', 0, 0, 62 * U, INK, 400)));
    penny(540 * U, Y + 540 * U, .8, {blink: blinkAt(t, .6), mood: 'worried'});
  }],
  ['l03', t => {
    const k = seg(t, T('l03'), E('l03'));
    P(t, T('l03'), p => at(540 * U, Y - 860 * U, p, () => txt('BALANCE', 0, 0, 72 * U, INK), -.02));
    const mo = 1 + Math.floor(k * 11), bal = 3000 * Math.pow(.99, mo);
    bar(140 * U, Y - 760 * U, 800 * U, 80 * U, bal / 3000, RED);
    at(540 * U, Y - 600 * U, 1, () => txt('$' + Math.round(bal).toLocaleString('en-US'), 0, 0, 100 * U, RED));
    calendar(540 * U, Y - 220 * U, .8, 'MONTH', String(mo), '');
    max(540 * U, Y + 580 * U, .7, {blink: blinkAt(t, .5), mood: 'sad'});
  }],
  ['l04', t => {
    const k = seg(t, Wd('l04', 7), Wd('l04', 11));
    P(t, Wd('l04', 7), p => at(540 * U, Y - 700 * U, p, () => txt('$' + Math.round(4433 * eo(k)).toLocaleString('en-US'), 0, 0, 170 * U, RED), -.02));
    P(t, Wd('l04', 12), p => at(540 * U, Y - 540 * U, p, () => txt('in interest', 0, 0, 60 * U, INK, 400)));
    stack(540 * U, Y + 120 * U, 8, 54);
  }],
  ['l05', t => {
    P(t, T('l05'), p => at(540 * U, Y - 800 * U, p, () => txt('interest: $4,433', 0, 0, 80 * U, RED)));
    P(t, Wd('l05', 4), p => at(540 * U, Y - 670 * U, p, () => txt('you spent: $3,000', 0, 0, 70 * U, INK, 400)));
    P(t, Wd('l05', 9), p => at(540 * U, Y - 520 * U, p, () => txt("so what's the fix?", 0, 0, 56 * U, BLUE, 400)));
    penny(540 * U, Y + 520 * U, .8, {blink: blinkAt(t, .4), mood: 'worried'});
  }],
  ['l06', t => {
    P(t, Wd('l06', 2), p => money(540 * U, Y - 330 * U, 1.2 * p, '$150', -.05));
    P(t, Wd('l06', 2), p => at(540 * U, Y - 780 * U, p, () => txt('$150 / MONTH', 0, 0, 110 * U, GREEN), -.02));
    P(t, Wd('l06', 7), p => at(540 * U, Y - 650 * U, p, () => txt('fixed, every month', 0, 0, 54 * U, INK, 400)));
    max(540 * U, Y + 560 * U, .75, {blink: blinkAt(t, .5), mood: 'happy'});
  }],
  ['l07', t => {
    P(t, T('l07'), p => calendar(300 * U, Y - 420 * U, .9 * p, 'PAID OFF', '26', 'months'));
    P(t, Wd('l07', 9), p => at(760 * U, Y - 470 * U, p, () => txt('$771', 0, 0, 130 * U, GREEN), -.02));
    P(t, Wd('l07', 11), p => at(760 * U, Y - 350 * U, p, () => txt('interest', 0, 0, 52 * U, INK, 400)));
    P(t, Wd('l07', 11), p => at(540 * U, Y - 800 * U, p, () => txt('saved: $3,662', 0, 0, 76 * U, GREEN), -.02));
    penny(540 * U, Y + 540 * U, .8, {mood: 'proud', wing: .4, blink: blinkAt(t, .3)});
  }],
  ['l08', t => {
    P(t, Wd('l08', 4), p => at(540 * U, Y - 790 * U, p, () => txt('PAY MORE', 0, 0, 100 * U, INK), -.02));
    P(t, Wd('l08', 8), p => at(540 * U, Y - 670 * U, p, () => txt('than the minimum', 0, 0, 58 * U, GREEN, 400)));
    penny(300 * U, Y + 480 * U, .85, {mood: 'proud', wing: .5}); max(780 * U, Y + 480 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot('Example: $3,000 at 22% APR, minimum = interest + 1% (min. $25). Card terms vary. Not financial advice.', 1);
  }],
];
EV.push({t: Wd('l01', 12), type: 'swoosh'});
EV.push({t: Wd('l02', 1), type: 'tap'}, {t: Wd('l02', 5), type: 'pop'});
EV.push({t: T('l03'), type: 'sad'});
EV.push({t: Wd('l04', 7), type: 'coins', dur: .8});
EV.push({t: T('l05'), type: 'pop'}, {t: Wd('l05', 4), type: 'pop'});
EV.push({t: Wd('l06', 2), type: 'shine'});
EV.push({t: T('l07'), type: 'pop'}, {t: Wd('l07', 9), type: 'shine'});
EV.push({t: Wd('l08', 4), type: 'pop'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
