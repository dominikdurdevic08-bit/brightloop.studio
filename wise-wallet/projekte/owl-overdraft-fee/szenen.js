const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const GREEN = '#2e9e44', RED = '#d8263a', BLUE = '#2f6fd6', GREY = '#9aa1aa';
const P = (t, t0, f) => { if (t > t0) f(pop(t, t0)); };
// ---------- scenes: overdraft fee ----------
const EV = [];
const SC = [
  ['l01', t => {
    building(540 * U, Y + 40 * U, 1.6, '#9aa1aa', 0);
    P(t, Wd('l01', 4), p => tag(820 * U, Y - 460 * U, 1.2 * p, '-$35', '#ffe3e3'));
    max(260 * U, Y + 540 * U, .8, {blink: blinkAt(t, .3), mood: 'worried'});
  }],
  ['l02', t => {
    const k = seg(t, T('l02'), Wd('l02', 4));
    P(t, T('l02'), p => at(540 * U, Y - 760 * U, p, () => txt(fmtd(35 * eo(k)), 0, 0, 160 * U, RED), -.02));
    P(t, Wd('l02', 12), p => at(540 * U, Y - 580 * U, p, () => txt('average overdraft fee', 0, 0, 52 * U, INK, 400)));
    penny(540 * U, Y + 540 * U, .8, {blink: blinkAt(t, .6), mood: 'worried', glasses: true});
  }],
  ['l03', t => {
    stack(380 * U, Y - 60 * U, 9, 54);
    stack(700 * U, Y - 60 * U, 11, 54);
    P(t, T('l03'), p => at(540 * U, Y - 800 * U, p, () => txt('BILLIONS', 0, 0, 86 * U, RED), -.02));
    P(t, Wd('l03', 10), p => at(540 * U, Y - 660 * U, p, () => txt('a year, in fees', 0, 0, 48 * U, INK, 400)));
    max(540 * U, Y + 560 * U, .75, {blink: blinkAt(t, .5), mood: 'sad', tearT: t * .5});
  }],
  ['l04', t => {
    const k = seg(t, Wd('l04', 7), Wd('l04', 11));
    pie(540 * U, Y - 160 * U, 230 * U, [[.78, GREY, '', 1], [.22, RED, 'repeat', k]]);
    P(t, Wd('l04', 11), p => at(540 * U, Y + 180 * U, p, () => txt('small group pays most of it', 0, 0, 44 * U, INK, 400)));
  }],
  ['l05', t => {
    P(t, T('l05'), p => check(380 * U, Y - 300 * U, 2.4 * p));
    P(t, Wd('l05', 3), p => at(540 * U, Y - 760 * U, p, () => txt('LOW BALANCE', 0, 0, 62 * U, INK), -.02));
    P(t, Wd('l05', 4), p => at(540 * U, Y - 650 * U, p, () => txt('ALERT: ON', 0, 0, 72 * U, GREEN), -.02));
    penny(780 * U, Y + 540 * U, .75, {blink: blinkAt(t, .4), mood: 'proud', wing: .4});
  }],
  ['l06', t => {
    stack(540 * U, Y - 40 * U, 4, 56);
    P(t, T('l06'), p => at(540 * U, Y - 760 * U, p, () => txt('BACKUP SAVINGS', 0, 0, 58 * U, INK), -.02));
    P(t, Wd('l06', 8), p => at(540 * U, Y - 650 * U, p, () => txt('usually free to link', 0, 0, 46 * U, GREEN, 400)));
  }],
  ['l07', t => {
    P(t, T('l07'), p => at(540 * U, Y - 740 * U, p, () => txt('$35', 0, 0, 110 * U, RED)));
    P(t, Wd('l07', 3), p => line(430 * U, Y - 755 * U, 650 * U, Y - 755 * U, 10 * U, RED));
    P(t, Wd('l07', 9), p => at(540 * U, Y - 560 * U, p, () => txt('$0', 0, 0, 150 * U, GREEN)));
    max(260 * U, Y + 540 * U, .8, {blink: blinkAt(t, .6), mood: 'happy'});
  }],
  ['l08', t => {
    P(t, T('l08'), p => at(540 * U, Y - 760 * U, p, () => txt('CHECK YOUR SETTINGS', 0, 0, 58 * U, INK), -.02));
    penny(300 * U, Y + 480 * U, .85, {mood: 'proud', wing: .5}); max(780 * U, Y + 480 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot('Average fee and totals are illustrative estimates; figures vary by bank and year. Not financial advice.', 1);
  }],
];
function fmtd(n) { return '$' + Math.round(n); }
EV.push({t: Wd('l01', 4), type: 'swoosh'});
EV.push({t: T('l02'), type: 'tap'}, {t: Wd('l02', 12), type: 'tap'});
EV.push({t: T('l03'), type: 'sad'});
EV.push({t: Wd('l04', 11), type: 'tap'});
EV.push({t: T('l05'), type: 'pop'}, {t: Wd('l05', 4), type: 'shine'});
EV.push({t: T('l06'), type: 'coins', dur: .8});
EV.push({t: T('l07'), type: 'stamp'}, {t: Wd('l07', 9), type: 'shine'});
EV.push({t: T('l08'), type: 'pop'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
