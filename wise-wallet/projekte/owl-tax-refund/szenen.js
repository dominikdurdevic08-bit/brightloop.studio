const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
const GREEN = '#2e9e44', RED = '#d8263a', BLUE = '#2f6fd6', GREY = '#9aa1aa';
const P = (t, t0, f) => { if (t > t0) f(pop(t, t0)); };
function arrow(x0, y0, x1, y1, col = INK, lw = 10) { line(x0, y0, x1, y1, lw * U, col); const a = Math.atan2(y1 - y0, x1 - x0), L = 40 * U; shape([[x1, y1], [x1 - L * Math.cos(a - .5), y1 - L * Math.sin(a - .5)], [x1 - L * Math.cos(a + .5), y1 - L * Math.sin(a + .5)]], col, 3 * U); }
// ---------- scenes: tax refund ----------
const EV = [];
const SC = [
  ['l01', t => {
    envelope(540 * U, Y - 300 * U, 1.6, 0);
    P(t, Wd('l01', 5), p => at(540 * U, Y - 700 * U, p, () => txt(fmt(3000 * eo(seg(t, Wd('l01', 5), Wd('l01', 7)))), 0, 0, 130 * U, GREEN), -.03));
    P(t, Wd('l01', 7), p => at(540 * U, Y - 580 * U, p, () => txt('TAX REFUND', 0, 0, 60 * U, INK)));
    penny(540 * U, Y + 500 * U, .85, {blink: blinkAt(t, .4), mood: 'happy', wing: .4});
  }],
  ['l02', t => {
    P(t, T('l02'), p => at(540 * U, Y - 780 * U, p, () => { txt('NOT A GIFT', 0, 0, 100 * U, RED), cross(760 * U, Y - 780 * U, 1.1 * p); }, -.02));
    P(t, Wd('l02', 4), p => at(540 * U, Y - 620 * U, p, () => txt("it's your own money", 0, 0, 60 * U, INK)));
    max(540 * U, Y + 500 * U, .8, {blink: blinkAt(t, .6), mood: 'worried'});
  }],
  ['l03', t => {
    const k = seg(t, Wd('l03', 3), E('l03'));
    for (let i = 0; i < 12; i++) P(t, Wd('l03', 3) + i * .18, p => { const x = (160 + (i % 6) * 150) * U, y = (Y - (i < 6 ? 420 : 220)) * U; money(x, y, .45 * p, '$250'); });
    P(t, T('l03'), p => at(540 * U, Y - 830 * U, p, () => txt('$250/month, overpaid', 0, 0, 56 * U, RED)));
    penny(540 * U, Y + 540 * U, .7, {blink: blinkAt(t, .5), mood: 'worried'});
  }],
  ['l04', t => {
    gauge(540 * U, Y - 160 * U, .95, 0, '');
    P(t, T('l04'), p => at(540 * U, Y - 740 * U, p, () => txt('0% INTEREST', 0, 0, 90 * U, RED), -.02));
    P(t, Wd('l04', 3), p => at(540 * U, Y + 60 * U, p, () => txt('they just gave it back', 0, 0, 52 * U, '#555', 400)));
    max(540 * U, Y + 520 * U, .75, {blink: blinkAt(t, .8), mood: 'worried'});
  }],
  ['l05', t => {
    building(300 * U, Y - 40 * U, 2.6, GREY);
    P(t, T('l05'), p => { arrow(420 * U, Y - 260 * U, 700 * U, Y - 260 * U, RED); at(540 * U, Y - 760 * U, p, () => txt('INTEREST-FREE LOAN', 0, 0, 66 * U, RED), -.02); });
    envelope(820 * U, Y - 260 * U, 1.3, .3);
    penny(540 * U, Y + 540 * U, .7, {blink: blinkAt(t, .3), mood: 'sad', tearT: t * .6});
  }],
  ['l06', t => {
    const k = seg(t, Wd('l06', 11), E('l06'));
    jar(300 * U, Y - 60 * U, 1.1, .2 + .5 * k, '');
    at(300 * U, Y - 540 * U, 1, () => txt('$250/mo here instead', 0, 0, 48 * U, INK, 400));
    P(t, Wd('l06', 13), p => at(800 * U, Y - 560 * U, p, () => txt('real interest', 0, 0, 64 * U, GREEN)));
    max(540 * U, Y + 560 * U, .7, {blink: blinkAt(t, .6), mood: 'happy'});
  }],
  ['l07', t => {
    calendar(540 * U, Y - 420 * U, 1.1, 'FORM', 'W-4', 'update it');
    P(t, T('l07'), p => at(540 * U, Y - 850 * U, p, () => txt('fix your withholding', 0, 0, 62 * U, BLUE)));
    P(t, Wd('l07', 8), p => at(540 * U, Y + 40 * U, p, () => txt('not by waiting for April', 0, 0, 50 * U, '#555', 400)));
    penny(540 * U, Y + 540 * U, .7, {blink: blinkAt(t, .4), mood: 'proud'});
  }],
  ['l08', t => {
    P(t, T('l08'), p => at(540 * U, Y - 760 * U, p, () => txt('LET YOUR MONEY', 0, 0, 72 * U, INK), -.02));
    P(t, Wd('l08', 4), p => at(540 * U, Y - 620 * U, p, () => txt('WORK ALL YEAR', 0, 0, 86 * U, BLUE), -.02));
    penny(300 * U, Y + 480 * U, .85, {mood: 'proud', wing: .5}); max(780 * U, Y + 480 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot('Example amounts. Withholding rules vary by country/state. Not financial or tax advice.', 1);
  }],
];
EV.push({t: T('l01'), type: 'paper'}, {t: Wd('l01', 5), type: 'shine'}, {t: Wd('l01', 7), type: 'stamp'});
EV.push({t: T('l02'), type: 'stamp'});
EV.push({t: Wd('l03', 3), type: 'coins', dur: 1.6});
EV.push({t: T('l04'), type: 'sad'});
EV.push({t: T('l05'), type: 'swoosh'});
EV.push({t: Wd('l06', 11), type: 'coins', dur: .9}, {t: Wd('l06', 13), type: 'ding'});
EV.push({t: T('l07'), type: 'paper'});
EV.push({t: T('l08'), type: 'pop'}, {t: Wd('l08', 4), type: 'bang'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
