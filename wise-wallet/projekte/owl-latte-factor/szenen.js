const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
const GREEN = '#2e9e44', RED = '#d8263a', BLUE = '#2f6fd6', GREY = '#9aa1aa';
const P = (t, t0, f) => { if (t > t0) f(pop(t, t0)); };
function cup(x, y, s, steamA = 0, col = '#ffffff') {
  at(x, y, s * U, () => {
    ell(0, 14, 90, 16, '#d8dde3', 3);
    shape([[-60, -80], [60, -80], [46, 60], [-46, 60]], col);
    rect(-60, -92, 120, 16, '#6b4a2a');
    c.beginPath(); c.arc(68, -20, 30, -1.2, 1.2); c.lineWidth = 10 * U; c.strokeStyle = INK; c.stroke();
    if (steamA > 0) { c.save(); c.globalAlpha = steamA;
      for (const dx of [-20, 20]) { c.beginPath(); for (let i = 0; i <= 20; i++) { const yy = -100 - i * 8, xx = dx + Math.sin(i * .5) * 10; i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.lineWidth = 6; c.strokeStyle = '#bbb'; c.lineCap = 'round'; c.stroke(); }
      c.restore(); }
  });
}
// $5/day invested at 7%/yr (monthly compounding), computed from the actual numbers, not guessed
const FV = n => { const r = .07 / 12, pm = 5 * 365 / 12, m = n * 12; return pm * ((Math.pow(1 + r, m) - 1) / r); };
const MAXV = FV(30);
const GPTS = Array.from({length: 31}, (_, i) => FV(i) / MAXV);
// ---------- scenes: latte factor ----------
const EV = [];
const SC = [
  ['l01', t => {
    const k = seg(t, T('l01'), Wd('l01', 5));
    P(t, T('l01'), p => at(540 * U, Y - 800 * U, p, () => txt(fmt(1825 * eo(k)), 0, 0, 150 * U, RED), -.03));
    P(t, Wd('l01', 6), p => at(540 * U, Y - 650 * U, p, () => txt('on coffee this year', 0, 0, 58 * U, INK)));
    cup(820 * U, Y - 280 * U, 1.1, .7, '#e8d9b0');
    max(280 * U, Y + 480 * U, .85, {blink: blinkAt(t, .3), mood: 'worried'});
  }],
  ['l02', t => {
    P(t, T('l02'), p => at(540 * U, Y - 780 * U, p, () => txt('$5 a day', 0, 0, 130 * U, INK)));
    cup(540 * U, Y - 300 * U, 1.3, .5, '#e8d9b0');
    P(t, Wd('l02', 5), p => at(540 * U, Y + 20 * U, p, () => txt('every single day', 0, 0, 56 * U, '#555', 400)));
    penny(300 * U, Y + 500 * U, .8, {blink: blinkAt(t, .6), mood: 'worried', lookX: .5});
  }],
  ['l03', t => {
    const k = seg(t, T('l03'), E('l03'));
    cup(300 * U, Y - 250 * U, .9 * (1 - .3 * k), .3, '#e8d9b0');
    jar(760 * U, Y - 60 * U, 1.0, .25 + .2 * k, '');
    P(t, Wd('l03', 2), p => { const a = Math.atan2(0, 1); line(420 * U, Y - 260 * U, 650 * U, Y - 160 * U, 8 * U, BLUE); });
    P(t, T('l03'), p => at(540 * U, Y - 800 * U, p, () => txt('invest it instead', 0, 0, 80 * U, BLUE)));
    max(540 * U, Y + 500 * U, .8, {blink: blinkAt(t, .4), mood: 'happy', wing: .4});
  }],
  ['l04', t => {
    axes(160 * U, Y - 80 * U, 760 * U, 460 * U);
    const k = seg(t, T('l04'), E('l04') + .3);
    chartLine(160 * U, Y - 80 * U, 760 * U, 460 * U, GPTS.slice(0, 4), GREEN, k);
    P(t, T('l04'), p => at(540 * U, Y - 800 * U, p, () => txt('7% a year', 0, 0, 90 * U, GREEN)));
    penny(540 * U, Y + 540 * U, .7, {blink: blinkAt(t, .5), mood: 'happy'});
  }],
  ['l05', t => {
    axes(160 * U, Y - 80 * U, 760 * U, 460 * U);
    const k = seg(t, T('l05'), Wd('l05', 3));
    const pts10 = chartLine(160 * U, Y - 80 * U, 760 * U, 460 * U, GPTS.slice(0, 11), GREEN, k) || 0;
    P(t, Wd('l05', 2), p => { const x = 160 * U + 760 * U * 10 / 30, y = Y - 80 * U - 460 * U * GPTS[10]; star(x, y, 36 * p); });
    P(t, Wd('l05', 3), p => at(540 * U, Y - 800 * U, p, () => txt(fmt(26317), 0, 0, 110 * U, GREEN)));
    P(t, Wd('l05', 2), p => at(540 * U, Y - 660 * U, p, () => txt('after 10 years', 0, 0, 52 * U, '#555', 400)));
    max(540 * U, Y + 540 * U, .7, {blink: blinkAt(t, .8), mood: 'happy'});
  }],
  ['l06', t => {
    axes(160 * U, Y - 80 * U, 760 * U, 460 * U);
    const k = seg(t, T('l06'), Wd('l06', 3));
    chartLine(160 * U, Y - 80 * U, 760 * U, 460 * U, GPTS, GREEN, k);
    P(t, Wd('l06', 2), p => { const x = 160 * U + 760 * U, y = Y - 80 * U - 460 * U; star(x, y, 60 * p); });
    P(t, Wd('l06', 3), p => at(540 * U, Y - 820 * U, p, () => txt(fmt(MAXV), 0, 0, 130 * U, GREEN)));
    P(t, Wd('l06', 2), p => at(540 * U, Y - 670 * U, p, () => txt('after 30 years', 0, 0, 52 * U, '#555', 400)));
    penny(260 * U, Y + 540 * U, .75, {blink: blinkAt(t, .3), mood: 'proud', wing: .5}); max(820 * U, Y + 540 * U, .75, {blink: blinkAt(t, .7), mood: 'happy'});
  }],
  ['l07', t => {
    line(540 * U, Y - 860 * U, 540 * U, Y + 680 * U, 5 * U, '#ccc');
    cup(280 * U, Y - 300 * U, 1.0, .2, '#d9d9d9');
    at(280 * U, Y - 540 * U, 1, () => txt('same $5', 0, 0, 56 * U, '#777', 400));
    jar(800 * U, Y - 40 * U, 1.3, .9, '');
    at(800 * U, Y - 540 * U, 1, () => txt('different ending', 0, 0, 56 * U, GREEN));
    max(280 * U, Y + 460 * U, .7, {blink: blinkAt(t, .4), mood: 'worried'}); penny(800 * U, Y + 460 * U, .7, {blink: blinkAt(t, .9), mood: 'proud'});
  }],
  ['l08', t => {
    P(t, T('l08'), p => at(540 * U, Y - 800 * U, p, () => txt("not more income", 0, 0, 70 * U, INK, 400)));
    P(t, Wd('l08', 4), p => at(540 * U, Y - 640 * U, p, () => txt('A DIFFERENT HABIT', 0, 0, 90 * U, BLUE), -.02));
    penny(300 * U, Y + 480 * U, .85, {mood: 'proud', wing: .5}); max(780 * U, Y + 480 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot('Example assumes 5 dollars/day invested at 7%/yr average return. Not financial advice.', 1);
  }],
];
EV.push({t: T('l01'), type: 'sad'}, {t: Wd('l01', 6), type: 'paper'});
EV.push({t: T('l02'), type: 'pop'}, {t: Wd('l02', 5), type: 'tap'});
EV.push({t: T('l03'), type: 'swoosh'}, {t: Wd('l03', 2), type: 'coins', dur: .8});
EV.push({t: T('l04'), type: 'twinkle'});
EV.push({t: Wd('l05', 2), type: 'shine'}, {t: Wd('l05', 3), type: 'ding'});
EV.push({t: Wd('l06', 2), type: 'shine'}, {t: Wd('l06', 3), type: 'bang'});
EV.push({t: T('l07'), type: 'swoosh'});
EV.push({t: T('l08'), type: 'pop'}, {t: Wd('l08', 4), type: 'ding'});
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
