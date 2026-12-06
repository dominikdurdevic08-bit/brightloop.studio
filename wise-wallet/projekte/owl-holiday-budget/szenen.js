const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
const GREEN = '#2e9e44', RED = '#d8263a', BLUE = '#2f6fd6', ORANGE = '#f39c12', PURPLE = '#8e5bd6';
const P = (t, t0, f) => { if (t > t0) f(pop(t, t0)); };
function gift(x, y, s, col = '#e74c3c', rib = '#ffd43b') { at(x, y, s * U, () => { rect(-80, -120, 160, 120, col); rect(-14, -120, 28, 120, rib, 3); rect(-92, -150, 184, 34, col); rect(-14, -150, 28, 34, rib, 3); ell(-26, -164, 26, 16, rib, 4, -.4); ell(26, -164, 26, 16, rib, 4, .4); }); }
function tree(x, y, s) { at(x, y, s * U, () => { rect(-24, -60, 48, 60, '#8a5a2a'); shape([[-170, -60], [170, -60], [0, -240]], '#2e8b57'); shape([[-140, -170], [140, -170], [0, -330]], '#34a065'); shape([[-105, -270], [105, -270], [0, -410]], '#3cb371');
  for (let i = 0; i < 9; i++) ell((hash(i, 2) - .5) * 200 * (1 - i / 11), -90 - i * 34, 12, 12, ['#e74c3c', '#ffd43b', '#2f6fd6'][i % 3], 3); star(0, -420, 40); }); }
function trashcan(x, y, s) { at(x, y, s * U, () => { shape([[-110, -260], [110, -260], [90, 0], [-90, 0]], '#9aa1aa'); for (const k of [-50, 0, 50]) line(k, -230, k * .85, -30, 5, '#6d737b'); rect(-130, -290, 260, 34, '#7d848d'); rect(-30, -312, 60, 22, '#7d848d'); }); }
function fridge(x, y, s, open = 0) { at(x, y, s * U, () => { rect(-150, -520, 300, 520, '#eef3f7'); line(-150, -340, 150, -340, LW);
  if (open > 0) { rect(-130, -320, 260, 300, '#fffbe6', 3); for (const sy of [-220, -120]) line(-130, sy, 130, sy, 4, '#c8c8c8'); shape([[150, -340], [150 + 120 * open, -320], [150 + 120 * open, -20], [150, 0]], '#dfe6ec'); }
  else { rect(110, -300, 14, 120, '#9aa1aa', 3); } rect(110, -480, 14, 100, '#9aa1aa', 3); }); }
function paper(x, y, s, rows, k = 1, rot = 0) { at(x, y, s * U, () => { shape([[-200, -60], [200, -60], [200, 60 + rows.length * 80], [-200, 60 + rows.length * 80]], '#ffffff'); rows.forEach((r, i) => { if (i < rows.length * k) { txt(r[0], -170, 20 + i * 80, 46, INK, 700, 'left'); if (r[1]) txt(r[1], 170, 20 + i * 80, 46, r[2] || GREEN, 700, 'right'); } }); }, rot); }
function arrow(x0, y0, x1, y1, col = INK, lw = 10) { line(x0, y0, x1, y1, lw * U, col); const a = Math.atan2(y1 - y0, x1 - x0), L = 40 * U; shape([[x1, y1], [x1 - L * Math.cos(a - .5), y1 - L * Math.sin(a - .5)], [x1 - L * Math.cos(a + .5), y1 - L * Math.sin(a + .5)]], col, 3 * U); }
function snowflake(x, y, r, col = '#6ec3ff') { for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; line(x - Math.cos(a) * r, y - Math.sin(a) * r, x + Math.cos(a) * r, y + Math.sin(a) * r, 8 * U, col); } ell(x, y, 10 * U, 10 * U, '#fff', 4 * U); }
function bread(x, y, s) { at(x, y, s * U, () => { shape([[-110, 0], [-120, -70], [-80, -110], [80, -110], [120, -70], [110, 0]], '#d99a4e'); for (const k of [-50, 0, 50]) line(k - 15, -90, k + 15, -60, 5, '#a8692a'); }); }
function banana(x, y, s) { at(x, y, s * U, () => { c.beginPath(); c.arc(0, -160, 150, Math.PI * .2, Math.PI * .8); c.arc(0, -230, 190, Math.PI * .75, Math.PI * .25, true); c.closePath(); c.fillStyle = '#ffe066'; c.fill(); c.lineWidth = LW; c.strokeStyle = INK; c.stroke(); }); }
// ---------- scenes: holiday budget ----------
const CAT = [['gifts', 500, '#e74c3c'], ['food', 250, ORANGE], ['decorations', 100, GREEN], ['travel', 300, BLUE]];
const snow = t => { for (let i = 0; i < 18; i++) { const x = hash(i, 1) * 1080, y = ((hash(i, 2) * 1920 + t * (40 + hash(i, 3) * 40)) % 1920); ell(x * U, y * U, 6 * U, 6 * U, '#dfefff', 0); } };
const SC = [
  ['l01', t => {
    snow(t);
    tree(330 * U, Y + 120 * U, 1.1 * pop(t, T('l01') - .2));
    P(t, Wd('l01', 0), p => { gift(620 * U, Y + 120 * U, .8 * p, '#e74c3c'); gift(800 * U, Y + 120 * U, .65 * p, BLUE, '#fff'); });
    P(t, Wd('l01', 2), p => calendar(780 * U, Y - 500 * U, .55 * p, 'DEC', '25', ''));
    P(t, Wd('l01', 10), p => tag(540 * U, Y - 780 * U, 1.4 * p, '$ ???', '#ffe3e3', 70));
    max(700 * U, Y + 560 * U, .7, {blink: blinkAt(t, .3), mood: t > Wd('l01', 10) ? 'worried' : 'happy'});
  }],
  ['l02', t => {
    max(300 * U, Y + 400 * U, 1.0, {blink: blinkAt(t, .5), mood: 'happy'});
    P(t, Wd('l02', 3), p => { for (let i = 0; i < 4; i++) P(t, Wd('l02', 3) + i * .2, q => gift((620 + (i % 2) * 220) * U, (Y + 260 - Math.floor(i / 2) * 230) * U, .7 * q, ['#e74c3c', BLUE, PURPLE, GREEN][i])); });
    const k = seg(t, Wd('l02', 6), Wd('l02', 8) + .3);
    card(lerp(380, 560, eio(k)) * U, Y - 520 * U, 1.0, -.1);
    reader(760 * U, Y - 440 * U, 1.0, k > .8 ? 1 : 0);
    P(t, Wd('l02', 6), p => at(540 * U, Y - 800 * U, p, () => txt('swipe… swipe…', 0, 0, 80 * U, RED)));
  }],
  ['l03', t => {
    let sum = 0;
    CAT.forEach(([lab, v, col], i) => { const t0 = Wd('l03', i); if (t > t0) { sum += v; const p = pop(t, t0), y = (Y - 700 + i * 150) * U; at(300 * U, y, p, () => txt(lab, 0, 0, 64 * U, col, 700, 'left')); at(860 * U, y, p, () => txt(fmt(v), 0, 0, 64 * U, INK, 700, 'right')); } });
    line(160 * U, Y - 130 * U, 920 * U, Y - 130 * U, 6 * U);
    P(t, Wd('l03', 5), p => at(540 * U, Y - 30 * U, p, () => txt('= ' + fmt(sum), 0, 0, 110 * U, RED)));
    max(540 * U, Y + 540 * U, .75, {blink: blinkAt(t, .2), mood: t > Wd('l03', 5) ? 'worried' : 'happy'});
    foot('Example numbers', 1);
  }],
  ['l04', t => {
    calendar(250 * U, Y - 640 * U, .5, 'JAN', '15', '');
    P(t, Wd('l04', 4), p => { paper(640 * U, Y - 560 * U, 1.0 * p, [['CARD BILL', ''], ['Balance', '$1,150', INK], ['Due', 'Jan 25', '#555'], ['Interest', '+ %', RED]], seg(t, Wd('l04', 4), Wd('l04', 7) + .2), .04); });
    P(t, Wd('l04', 7), p => at(620 * U, Y + 60 * U, p, () => txt('+ interest', 0, 0, 90 * U, RED)));
    max(260 * U, Y + 440 * U, .9, {blink: blinkAt(t, .4), mood: 'sad', tearT: t * .8});
  }],
  ['l05', t => {
    penny(300 * U, Y + 420 * U, 1.0, {blink: blinkAt(t, .7), mood: 'proud'});
    P(t, Wd('l05', 6), p => at(540 * U, Y - 760 * U, p, () => txt('ONE NUMBER FIRST', 0, 0, 90 * U, ORANGE), -.03));
    P(t, Wd('l05', 10), p => jar(740 * U, Y - 220 * U, 1.3 * p, .8, 'HOLIDAYS'));
    P(t, Wd('l05', 11), p => at(740 * U, Y - 580 * U, p, () => txt('$600', 0, 0, 110 * U, GREEN)));
    foot('Example budget. Pick a number that fits your income.', 1);
  }],
  ['l06', t => {
    P(t, Wd('l06', 3), p => paper(540 * U, Y - 720 * U, 1.2 * p, [['Mom', '$50'], ['Dad', '$50'], ['Sis', '$50'], ['Grandma', '$50'], ['Max', '$50'], ['Best friend', '$50']], seg(t, Wd('l06', 5), Wd('l06', 10) + .3)));
    penny(860 * U, Y + 520 * U, .7, {blink: blinkAt(t, .3), mood: 'proud', lookX: -.5});
  }],
  ['l07', t => {
    for (let i = 0; i < 6; i++) P(t, T('l07') + i * .12, p => mini((150 + i * 156) * U, Y - 520 * U, 1.3 * p, ['#c79a6a', '#b0805a', '#9b6a3c', '#d4a373', '#8e9198', '#a9744f'][i]));
    P(t, Wd('l07', 2), p => at(540 * U, Y - 330 * U, p, () => txt('6 × $50', 0, 0, 120 * U, INK)));
    P(t, Wd('l07', 6), p => at(540 * U, Y - 160 * U, p, () => txt('= $300 for gifts', 0, 0, 90 * U, GREEN)));
    penny(540 * U, Y + 500 * U, .8, {blink: blinkAt(t, .6), mood: 'happy', wing: .4});
  }],
  ['l08', t => {
    const k = seg(t, T('l08'), Wd('l08', 4) + .3);
    txt('gifts', 160 * U, Y - 700 * U, 60 * U, '#e74c3c', 700, 'left');
    bar(160 * U, Y - 640 * U, 760 * U, 80 * U, 1 - eo(k), '#e74c3c');
    P(t, Wd('l08', 4), p => at(540 * U, Y - 480 * U, p, () => txt('$0 left', 0, 0, 80 * U, RED)));
    P(t, Wd('l08', 6), p => sign(780 * U, Y + 120 * U, 1.0 * p, 'STOP', RED));
    penny(330 * U, Y + 420 * U, .95, {blink: blinkAt(t, .2), mood: 'proud', wing: .5});
  }],
  ['l09', t => {
    P(t, T('l09'), p => at(540 * U, Y - 800 * U, p, () => txt('PRO TIP', 0, 0, 100 * U, ORANGE), -.03));
    const k = seg(t, Wd('l09', 5), Wd('l09', 14) + .2);
    for (let i = 0; i < 12; i++) if (k * 12 > i) { const x = (150 + (i % 6) * 156) * U, y = (Y - 600 + Math.floor(i / 6) * 150) * U; coin(x, y, 54, '$50'); }
    jar(540 * U, Y - 30 * U, 1.0, k, '');
    txt(fmt(600 * k), 540 * U, Y + 70 * U, 64 * U, GREEN);
    penny(860 * U, Y + 520 * U, .7, {blink: blinkAt(t, .5), mood: 'happy'});
    foot('12 months × $50 = $600', 1);
  }],
  ['l10', t => {
    snow(t); tree(540 * U, Y - 180 * U, 1.0);
    gift(400 * U, Y - 180 * U, .6, '#e74c3c'); gift(690 * U, Y - 180 * U, .55, BLUE, '#fff');
    penny(280 * U, Y + 460 * U, .85, {mood: 'happy', wing: .5}); max(800 * U, Y + 460 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    P(t, Wd('l10', 2), p => at(540 * U, Y + 50 * U, p, () => txt('NO January debt', 0, 0, 90 * U, GREEN)));
    P(t, Wd('l10', 4), p => check(900 * U, Y - 700 * U, 2.4 * p));
  }],
];
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
const EV = [];
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.push({t: T('l01') - .2, type: 'twinkle'}, {t: Wd('l01', 0), type: 'pop'}, {t: Wd('l01', 2), type: 'paper'}, {t: Wd('l01', 10), type: 'hmm'});
for (let i = 0; i < 4; i++) EV.push({t: Wd('l02', 3) + i * .2, type: 'pop'}); EV.push({t: Wd('l02', 6), type: 'swoosh'}, {t: Wd('l02', 8) + .3, type: 'beep'});
for (let i = 0; i < 4; i++) EV.push({t: Wd('l03', i), type: 'tap'}); EV.push({t: Wd('l03', 5), type: 'bang'});
EV.push({t: Wd('l04', 4), type: 'paper'}, {t: Wd('l04', 7), type: 'sad'});
EV.push({t: Wd('l05', 6), type: 'pop'}, {t: Wd('l05', 10), type: 'pop'}, {t: Wd('l05', 11), type: 'ding'});
EV.push({t: Wd('l06', 3), type: 'paper'}, {t: Wd('l06', 5), type: 'scribble'});
for (let i = 0; i < 6; i++) EV.push({t: T('l07') + i * .12, type: 'pop'}); EV.push({t: Wd('l07', 6), type: 'ding'});
EV.push({t: T('l08'), type: 'roll', dur: 1.0}, {t: Wd('l08', 6), type: 'stamp'});
EV.push({t: T('l09'), type: 'pop'}, {t: Wd('l09', 5), type: 'coins', dur: 2.0}, {t: Wd('l09', 14), type: 'ding'});
EV.push({t: T('l10'), type: 'twinkle'}, {t: Wd('l10', 2), type: 'shine'}, {t: Wd('l10', 4), type: 'ding'});
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
