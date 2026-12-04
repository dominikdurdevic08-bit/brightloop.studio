
// ---------- scenes: index funds ----------
const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
const GREEN = '#2e9e44', RED = '#d8263a', BLUE = '#2f6fd6';
const COLS = ['#9aa1aa', '#7fb3e6', '#e6a57f', '#9ccf8f', '#c9a0dc', '#f2c94c'];
function basket(x, y, s) { at(x, y, s * U, () => { shape([[-150, -110], [150, -110], [120, 0], [-120, 0]], '#d9a066'); for (let i = -2; i <= 2; i++) line(i * 50, -100, i * 42, -8, 3, '#a8743f'); line(-150, -110, 150, -110, 7, '#8a5a2a'); }); }
function screen(x, y, s, t, up) { at(x, y, s * U, () => { rect(-110, -150, 220, 150, '#2b2f36'); line(0, 0, 0, 30, 8); line(-40, 32, 40, 32, 8);
  c.beginPath(); for (let i = 0; i <= 12; i++) { const px = -95 + i * 16, py = -75 + Math.sin(i * 1.9 + t * 4 + up) * 40; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.lineWidth = 5; c.strokeStyle = up > 0 ? '#7CFC00' : '#ff6b6b'; c.stroke(); }); }
const SC = [
  ['l01', t => {
    max(270 * U, Y + 320 * U, 1.1, {suit: true, cap: false, shades: t < Wd('l01', 9), mood: t > Wd('l01', 9) ? 'sad' : 'proud', blink: blinkAt(t, .3), tearT: t});
    if (t < Wd('l01', 5)) { for (let i = 0; i < 3; i++) { const p = pop(t, Wd('l01', 3) + i * .12); if (t > Wd('l01', 3) + i * .12) bag((560 + i * 190) * U, Y + 320 * U, .75 * p, '$'); }
      if (t > Wd('l01', 3)) txt('$ millions', 750 * U, Y - 50 * U, 70 * U, GREEN); }
    else { jar(780 * U, Y + 320 * U, 1.0, .75, ''); txt('boring', 780 * U, Y + 380 * U, 54 * U, '#777', 400);
      if (t > Wd('l01', 9)) { const p = pop(t, Wd('l01', 9)); trophy(780 * U, Y - 40 * U, 1.2 * p); }
      if (t > Wd('l01', 12)) { const p = pop(t, Wd('l01', 12)); at(540 * U, Y - 500 * U, p, () => txt('Most pros LOSE', 0, 0, 92 * U, RED), -.04); } }
  }],
  ['l02', t => {
    max(250 * U, Y - 70 * U, .85, {blink: blinkAt(t, .2), lookX: Math.sin(t * 5), mood: 'worried'});
    screen(530 * U, Y - 190 * U, .8, t, 1); screen(820 * U, Y - 190 * U, .8, t + 1, -1);
    txt('picks stocks', 650 * U, Y - 30 * U, 50 * U, INK, 400);
    if (t > Wd('l02', 5)) { const p = pop(t, Wd('l02', 5)); penny(250 * U, Y + 520 * U, .85 * p, {blink: blinkAt(t, .8), mood: 'happy'}); basket(680 * U, Y + 480 * U, 1.0 * p);
      for (let i = 0; i < 10; i++) building((560 + (i % 5) * 60) * U, Y + 380 * U - Math.floor(i / 5) * 40 * U, .45 * pop(t, Wd('l02', 9) + i * .03), COLS[i % 6], 0, t > Wd('l02', 9) ? 1 : 0);
      if (t > Wd('l02', 9)) txt('the whole market', 680 * U, Y + 550 * U, 50 * U, GREEN); }
  }],
  ['l03', t => {
    basket(540 * U, Y + 340 * U, 1.9);
    const n = Math.round(48 * seg(t, Wd('l03', 8), Wd('l03', 13) + .2));
    for (let i = 0; i < n; i++) { const r = Math.floor(i / 8), k = i % 8; building((295 + k * 70) * U, Y + 120 * U - r * 72 * U, .55, COLS[(i * 7) % 6]); }
    if (t > Wd('l03', 2)) { const p = pop(t, Wd('l03', 2)); at(540 * U, Y - 620 * U, p, () => txt('INDEX FUND', 0, 0, 110 * U, BLUE), -.03); }
    if (t > Wd('l03', 5)) txt('a tiny piece of each', 540 * U, Y - 490 * U, 54 * U, INK, 400);
  }],
  ['l04', t => {
    if (t > Wd('l04', 0)) { const p = pop(t, Wd('l04', 0)); at(540 * U, Y - 640 * U, p, () => txt('S&P 500', 0, 0, 130 * U, BLUE)); }
    const n = Math.round(500 * seg(t, Wd('l04', 6), Wd('l04', 12) + .3));
    for (let i = 0; i < n; i++) { const r = Math.floor(i / 25), k = i % 25; ell((180 + k * 30) * U, (Y - 450 + r * 30) * U, 11, 11, COLS[(i * 5) % 6], 2); }
    if (n >= 500) txt('≈ 500 big US companies', 540 * U, Y + 220 * U, 62 * U);
    penny(540 * U, Y + 560 * U, .55, {blink: blinkAt(t, .4), mood: 'happy'});
  }],
  ['l05', t => {
    if (t > Wd('l05', 1)) txt('2025', 540 * U, Y - 720 * U, 64 * U, '#777', 400);
    const g = seg(t, Wd('l05', 4), Wd('l05', 13) + .2);
    for (let i = 0; i < 100; i++) { const r = Math.floor(i / 10), k = i % 10, bad = i < Math.round(79 * g); rect((215 + k * 66) * U, (Y - 640 + r * 66) * U, 54 * U, 54 * U, bad ? '#e86a6a' : '#cfd8e3', 3); }
    if (t > Wd('l05', 4)) { const p = pop(t, Wd('l05', 4)); at(540 * U, Y + 130 * U, p, () => txt('79%', 0, 0, 160 * U, RED)); }
    if (t > Wd('l05', 8)) txt('of active large-cap funds', 540 * U, Y + 250 * U, 52 * U, INK, 400);
    if (t > Wd('l05', 12)) txt('did worse than the S&P 500', 540 * U, Y + 320 * U, 52 * U, INK, 700);
    foot('Source: SPIVA U.S. Year-End 2025 Scorecard, S&P Dow Jones Indices', 1);
  }],
  ['l06', t => {
    const k = seg(t, Wd('l06', 7), E('l06'));
    pile(540 * U, Y + 160 * U, 560 - 160 * k, 480 - 170 * k);
    for (let i = 0; i < 3; i++) if (t > Wd('l06', 7) + i * .3) { const ph = seg(t, Wd('l06', 7) + i * .3, Wd('l06', 7) + i * .3 + .8); coin(lerp(540, 860 + i * 30, ph) * U, Y - 180 * U - Math.sin(Math.PI * ph) * 200 * U + ph * 260 * U, 30, '$'); }
    if (t > Wd('l06', 1)) { const p = pop(t, Wd('l06', 1)); at(540 * U, Y - 620 * U, p, () => txt('FEES', 0, 0, 150 * U, RED), -.05); }
    max(880 * U, Y + 420 * U, .7, {suit: true, cap: false, mood: 'happy', blink: blinkAt(t, .1), hold: () => bag(-150, -20, .5, '%')});
    if (t > Wd('l06', 8)) note('eats your return', 300 * U, Y - 420 * U, 420 * U, Y - 160 * U, seg(t, Wd('l06', 8), Wd('l06', 8) + .2), RED, 52);
  }],
  ['l07', t => {
    if (t > Wd('l07', 3)) tag(540 * U, Y - 450 * U, 1.6 * pop(t, Wd('l07', 3)), '< 0.1%', '#e9f7ec', 64);
    if (t > Wd('l07', 10)) txt('per year', 540 * U, Y - 300 * U, 58 * U, '#777', 400);
    if (t > Wd('l07', 9)) { const p = pop(t, Wd('l07', 9)); at(540 * U, Y - 110 * U, p, () => txt('$10,000 → under $10/year', 0, 0, 64 * U, GREEN)); }
    penny(540 * U, Y + 380 * U, 1.0, {mood: 'happy', blink: 0, wing: .5});
    foot('Example: a 0.1% fee on $10,000 is $10 a year. Fees vary by fund.', 1);
  }],
  ['l08', t => {
    const f = seg(t, Wd('l08', 3), Wd('l08', 4) + .3);
    for (let i = 0; i < 24; i++) { const r = Math.floor(i / 6), k = i % 6, dead = i === 8;
      building((215 + k * 130) * U, (Y - 340 + r * 150) * U, .9, dead ? '#e86a6a' : COLS[(i * 7) % 6], dead ? f * 1.2 : 0, dead ? 1 - f * .6 : 1);
      if (dead && f > .8) cross((215 + k * 130) * U, (Y - 380 + r * 150) * U, 1); }
    penny(540 * U, Y + 520 * U, .7, {mood: t > Wd('l08', 5) ? 'happy' : '', blink: blinkAt(t, .5)});
    if (t > Wd('l08', 5)) { const p = pop(t, Wd('l08', 5)); at(540 * U, Y - 600 * U, p, () => txt('the rest carry on', 0, 0, 74 * U, GREEN)); }
  }],
  ['l09', t => {
    const buy = t > Wd('l09', 12);
    haystack(540 * U, Y + 120 * U, 1.6, 1);
    if (!buy) { max(200 * U, Y + 420 * U, .8, {blink: blinkAt(t, .3), lookX: .8, mood: 'worried'}); at(400 * U, Y - 20 * U, 1, () => { ell(0, 0, 50 * U, 50 * U, 'rgba(200,230,255,.3)', 6); line(35 * U, 35 * U, 90 * U, 90 * U, 12); }); }
    else { const p = pop(t, Wd('l09', 12)); penny(860 * U, Y + 420 * U, .8, {mood: 'happy', blink: 0, wing: .8}); at(540 * U, Y - 500 * U, p, () => txt('Buy the haystack!', 0, 0, 84 * U, GREEN), -.03); }
    if (t > Wd('l09', 4) && !buy) { const p = pop(t, Wd('l09', 4)); at(540 * U, Y - 500 * U, p, () => txt("Don't look for the needle", 0, 0, 62 * U, RED)); }
    foot('John C. Bogle, founder of Vanguard, creator of the first index fund for regular investors', 1);
  }],
  ['l10', t => {
    const x0 = 140 * U, y0 = Y - 40 * U, w = 800 * U, h = 560 * U;
    axes(x0, y0, w, h);
    const pts = Array.from({length: 25}, (_, i) => .08 + .82 * (Math.pow(1.07, i) - 1) / (Math.pow(1.07, 24) - 1) + .05 * Math.sin(i * 1.3) * (i % 3 === 0 ? -1 : 1) * .6);
    chartLine(x0, y0, w, h, pts, GREEN, seg(t, T('l10') - .1, E('l10')));
    penny(540 * U, Y + 400 * U, .75, {blink: 1, zzz: t < Wd('l10', 3), mood: t > Wd('l10', 3) ? 'happy' : ''});
    if (t > Wd('l10', 0)) { const p = pop(t, Wd('l10', 0)); at(400 * U, Y - 680 * U, p, () => txt('Boring?', 0, 0, 74 * U, '#777')); }
    if (t > Wd('l10', 3)) { const p = pop(t, Wd('l10', 3)); at(540 * U, Y + 80 * U, p, () => txt('boring often WINS', 0, 0, 80 * U, GREEN), -.03); trophy(860 * U, Y + 400 * U, .8 * p); }
    foot('Illustration. Not financial advice. Markets go up and down.', 1);
  }],
];
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));

// ---------- events for sound ----------
const EV = [];
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.push({t: T('l01') - .3, type: 'pop'}, {t: Wd('l01', 3), type: 'coins', dur: .5}, {t: Wd('l01', 5), type: 'swoosh'}, {t: Wd('l01', 9), type: 'shine'}, {t: Wd('l01', 12), type: 'stamp'});
EV.push({t: T('l02'), type: 'beep_s'}, {t: T('l02') + .5, type: 'beep_s'}, {t: Wd('l02', 5), type: 'pop'}, {t: Wd('l02', 9), type: 'twinkle'});
EV.push({t: Wd('l03', 2), type: 'pop'}); for (let x = Wd('l03', 8); x < Wd('l03', 13) + .2; x += .12) EV.push({t: x, type: 'twinkle'});
EV.push({t: Wd('l04', 0), type: 'pop'}, {t: Wd('l04', 6), type: 'ticks', dur: Wd('l04', 12) + .3 - Wd('l04', 6)});
EV.push({t: Wd('l05', 4), type: 'stamp'}, {t: Wd('l05', 12), type: 'sad'});
EV.push({t: Wd('l06', 1), type: 'pop'}); for (let i = 0; i < 3; i++) EV.push({t: Wd('l06', 7) + i * .3, type: 'clink'}); EV.push({t: Wd('l06', 8), type: 'scribble'});
EV.push({t: Wd('l07', 3), type: 'pop'}, {t: Wd('l07', 9), type: 'ding'});
EV.push({t: Wd('l08', 3), type: 'bang'}, {t: Wd('l08', 5), type: 'pop'});
EV.push({t: Wd('l09', 4), type: 'hmm'}, {t: Wd('l09', 12), type: 'shine'});
EV.push({t: Wd('l10', 0), type: 'pop'}, {t: Wd('l10', 3), type: 'wake'}, {t: Wd('l10', 3) + .1, type: 'ding'});
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
