const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
const GREEN = '#2e9e44', RED = '#d8263a', BLUE = '#2f6fd6', GREY = '#9aa1aa';
const P = (t, t0, f) => { if (t > t0) f(pop(t, t0)); };
function shield(x, y, s, col = GREEN) { at(x, y, s * U, () => { shape([[-80, -100], [80, -100], [80, -10], [0, 100], [-80, -10]], col); check(0, -20, .9, '#ffffff'); }); }
function clock(x, y, s, ha = -1, ma = 1.4) { at(x, y, s * U, () => { ell(0, 0, 90, 90, '#ffffff', 6); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; line(Math.cos(a) * 80, Math.sin(a) * 80, Math.cos(a) * 88, Math.sin(a) * 88, 3); } line(0, 0, Math.cos(ha) * 42, Math.sin(ha) * 42, 8); line(0, 0, Math.cos(ma) * 66, Math.sin(ma) * 66, 6); ell(0, 0, 8, 8, INK, 0); }); }
// ---------- scenes: high-yield savings ----------
const EV = [];
const SC = [
  ['l01', t => {
    const k = seg(t, T('l01'), Wd('l01', 5));
    bag(540 * U, Y - 160 * U, 1.2, '$');
    P(t, Wd('l01', 5), p => at(540 * U, Y - 740 * U, p, () => txt(fmt(1 * eo(k)), 0, 0, 150 * U, RED), -.03));
    P(t, Wd('l01', 7), p => at(540 * U, Y - 600 * U, p, () => txt('a year', 0, 0, 56 * U, INK)));
    max(260 * U, Y + 500 * U, .8, {blink: blinkAt(t, .4), mood: 'sad', tearT: t * .6});
  }],
  ['l02', t => {
    P(t, T('l02'), p => at(540 * U, Y - 800 * U, p, () => txt('$10,000', 0, 0, 120 * U, INK)));
    P(t, Wd('l02', 3), p => coin(540 * U, Y - 360 * U, 90 * p, '$1'));
    P(t, Wd('l02', 6), p => at(540 * U, Y - 120 * U, p, () => txt("that's it", 0, 0, 60 * U, RED)));
    penny(540 * U, Y + 520 * U, .8, {blink: blinkAt(t, .7), mood: 'worried'});
  }],
  ['l03', t => {
    gauge(540 * U, Y - 160 * U, .95, .01, '');
    P(t, T('l03'), p => at(540 * U, Y - 740 * U, p, () => txt('0.01%', 0, 0, 120 * U, RED)));
    max(540 * U, Y + 500 * U, .8, {blink: blinkAt(t, .5), mood: 'worried'});
  }],
  ['l04', t => {
    gauge(540 * U, Y - 160 * U, .95, .85, '');
    P(t, Wd('l04', 7), p => at(540 * U, Y - 740 * U, p, () => txt('4.5%', 0, 0, 130 * U, GREEN)));
    P(t, T('l04'), p => at(540 * U, Y - 870 * U, p, () => txt('HIGH-YIELD SAVINGS', 0, 0, 62 * U, BLUE)));
    penny(540 * U, Y + 500 * U, .8, {blink: blinkAt(t, .8), mood: 'happy', wing: .5});
  }],
  ['l05', t => {
    const k = seg(t, T('l05'), Wd('l05', 4));
    stack(300 * U, Y - 120 * U, 8, 70);
    P(t, T('l05'), p => at(300 * U, Y - 700 * U, p, () => txt('$10,000', 0, 0, 72 * U, INK)));
    P(t, Wd('l05', 4), p => at(820 * U, Y - 740 * U, p, () => txt(fmt(450 * eo(k)), 0, 0, 140 * U, GREEN), -.02));
    P(t, Wd('l05', 6), p => at(820 * U, Y - 600 * U, p, () => txt('a year', 0, 0, 52 * U, INK)));
    penny(540 * U, Y + 540 * U, .7, {blink: blinkAt(t, .3), mood: 'proud'});
  }],
  ['l06', t => {
    shield(300 * U, Y - 260 * U, 1.3);
    P(t, T('l06'), p => at(300 * U, Y - 540 * U, p, () => txt('same safety', 0, 0, 54 * U, INK)));
    P(t, Wd('l06', 2), p => at(300 * U, Y - 460 * U, p, () => txt('FDIC-insured*', 0, 0, 40 * U, '#555', 400)));
    P(t, Wd('l06', 4), p => at(800 * U, Y - 540 * U, p, () => txt('way more', 0, 0, 56 * U, GREEN)));
    P(t, Wd('l06', 4), p => at(800 * U, Y - 460 * U, p, () => txt('interest', 0, 0, 56 * U, GREEN)));
    max(800 * U, Y - 260 * U, .9, {blink: blinkAt(t, .5), mood: 'happy'}, 0);
    penny(540 * U, Y + 540 * U, .7, {blink: blinkAt(t, .7), mood: 'proud'});
  }],
  ['l07', t => {
    clock(540 * U, Y - 280 * U, 1.3);
    P(t, T('l07'), p => at(540 * U, Y - 720 * U, p, () => txt('~10 minutes', 0, 0, 80 * U, BLUE)));
    P(t, Wd('l07', 4), p => at(540 * U, Y + 60 * U, p, () => txt('online, no branch visit', 0, 0, 48 * U, '#555', 400)));
    max(540 * U, Y + 520 * U, .75, {blink: blinkAt(t, .4), mood: 'happy'});
  }],
  ['l08', t => {
    P(t, T('l08'), p => at(540 * U, Y - 740 * U, p, () => txt('MONEY SHOULDN’T', 0, 0, 72 * U, INK), -.02));
    P(t, Wd('l08', 3), p => at(540 * U, Y - 610 * U, p, () => txt('SLEEP FOR FREE', 0, 0, 86 * U, BLUE), -.02));
    penny(300 * U, Y + 480 * U, .85, {mood: 'proud', wing: .5}); max(780 * U, Y + 480 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot('*FDIC insurance limits apply. Rates vary by bank and change over time. Not financial advice.', 1);
  }],
];
EV.push({t: T('l01'), type: 'sad'});
EV.push({t: Wd('l02', 3), type: 'clink'}, {t: Wd('l02', 6), type: 'tap'});
EV.push({t: T('l03'), type: 'hmm'});
EV.push({t: Wd('l04', 7), type: 'shine'});
EV.push({t: T('l05'), type: 'coins', dur: .8}, {t: Wd('l05', 4), type: 'ding'});
EV.push({t: T('l06'), type: 'shine'});
EV.push({t: T('l07'), type: 'tap'}, {t: Wd('l07', 4), type: 'wake'});
EV.push({t: T('l08'), type: 'pop'}, {t: Wd('l08', 3), type: 'bang'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
