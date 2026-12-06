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
// ---------- scenes: buy now, pay later ----------
const SC = [
  ['l01', t => {
    gift(540 * U, Y - 260 * U, 1.3 * pop(t, T('l01') - .2), '#e74c3c');
    tag(540 * U, Y - 130 * U, 1.0, '$160', '#fff8e1', 64);
    P(t, T('l01'), p => at(540 * U, Y - 760 * U, p, () => txt('PAY IN 4', 0, 0, 120 * U, BLUE), -.03));
    P(t, Wd('l01', 3), p => at(540 * U, Y - 620 * U, p, () => txt('0% interest', 0, 0, 80 * U, GREEN)));
    P(t, Wd('l01', 9), p => at(540 * U, Y + 60 * U, p, () => txt('THE CATCH?', 0, 0, 100 * U, RED), .04));
    max(540 * U, Y + 520 * U, .85, {blink: blinkAt(t, .3), mood: t > Wd('l01', 9) ? 'worried' : 'happy', lookY: -.4});
  }],
  ['l02', t => {
    txt('Buy now, pay later', 540 * U, Y - 760 * U, 80 * U, BLUE);
    for (let i = 0; i < 4; i++) P(t, Wd('l02', 7) + i * .22, p => { const x = (180 + i * 240) * U; calendar(x, Y - 440 * U, .5 * p, 'WEEK', String(i * 2), ''); coin(x, Y - 220 * U, 50 * p, '$'); });
    P(t, Wd('l02', 11), p => at(540 * U, Y - 80 * U, p, () => txt('every 2 weeks', 0, 0, 70 * U, INK)));
    penny(540 * U, Y + 480 * U, .85, {blink: blinkAt(t, .7), lookY: -.5});
  }],
  ['l03', t => {
    const k = seg(t, Wd('l03', 6), Wd('l03', 9) + .3);
    gift(540 * U, Y - 560 * U, 1.3, '#e74c3c'); tag(540 * U, Y - 420 * U, .9, '$160', '#fff8e1', 60);
    for (let i = 0; i < 4; i++) { const x = lerp(540, 180 + i * 240, eio(k)) * U, y = lerp(Y - 300, Y - 80, eio(k)) * U; if (k > 0) coin(x, y, 80, '$40'); }
    P(t, Wd('l03', 9), p => at(540 * U, Y + 110 * U, p, () => txt('4 × $40 = $160', 0, 0, 84 * U, GREEN)));
    max(540 * U, Y + 560 * U, .7, {blink: blinkAt(t, .2), mood: 'happy'});
  }],
  ['l04', t => {
    P(t, T('l04'), p => at(540 * U, Y - 650 * U, p, () => txt('only $40?', 0, 0, 110 * U, ORANGE), -.04));
    P(t, Wd('l04', 4), p => { bag(320 * U, Y - 160 * U, 1.3 * p, 'SHOP'); gift(760 * U, Y - 160 * U, 1.1 * p, PURPLE); });
    max(540 * U, Y + 470 * U, 1.0, {blink: blinkAt(t, .5), mood: 'happy', wing: .4 + .2 * Math.sin(t * 6)});
  }],
  ['l05', t => {
    const items = [[Wd('l05', 0), x => gift(x, Y - 470 * U, 1.0, '#2f6fd6'), 'headphones'], [Wd('l05', 1), x => bag(x, Y - 400 * U, 1.1, 'SHOES'), 'shoes'], [Wd('l05', 3), x => gamepad(x, Y - 470 * U, .9), 'game']];
    items.forEach(([t0, f, lab], i) => P(t, t0, p => { const x = (220 + i * 320) * U; at(0, 0, 1, () => f(x)); at(x, Y - 260 * U, p, () => txt(lab, 0, 0, 52 * U, INK, 400)); tag(x, Y - 140 * U, .7 * p, '$40 ×4', '#fff8e1', 44); }));
    P(t, Wd('l05', 7), p => at(540 * U, Y + 60 * U, p, () => txt('3 plans at once', 0, 0, 96 * U, RED)));
    max(540 * U, Y + 560 * U, .7, {blink: blinkAt(t, .1), mood: t > Wd('l05', 7) ? 'worried' : 'happy'});
  }],
  ['l06', t => {
    for (let i = 0; i < 4; i++) { const x = (180 + i * 240) * U; calendar(x, Y - 640 * U, .4, 'WEEK', String(i * 2), '');
      for (let j = 0; j < 3; j++) P(t, T('l06') + .3 + i * .25 + j * .08, p => coin(x, Y - 420 * U + j * -0 + j * 95 * U, 44 * p, '$40', ['#f5c542', '#f39c12', '#ffb3b3'][j])); }
    P(t, Wd('l06', 4), p => at(540 * U, Y - 40 * U, p, () => txt('$120 every 2 weeks', 0, 0, 80 * U, RED)));
    max(540 * U, Y + 500 * U, .9, {blink: blinkAt(t, .4), mood: 'worried', tearT: t * .8});
  }],
  ['l07', t => {
    P(t, Wd('l07', 1), p => at(540 * U, Y - 470 * U, p, () => { envelope(0, 0, 1.3, -.06); txt('LATE FEE', 0, -170 * U, 90 * U, RED); }));
    P(t, Wd('l07', 6), p => at(540 * U, Y - 130 * U, p, () => txt('+ fee', 0, 0, 90 * U, RED)));
    max(540 * U, Y + 480 * U, .95, {blink: blinkAt(t, .2), mood: 'sad', tearT: t * .8});
    foot('Fees and rules differ by provider. Read the terms.', 1);
  }],
  ['l08', t => {
    const k = seg(t, Wd('l08', 7), Wd('l08', 11) + .3);
    gauge(540 * U, Y - 320 * U, 1.0, lerp(.72, .6, eio(k)) + (k > 0 && k < 1 ? Math.sin(t * 40) * .01 : 0), String(Math.round(lerp(720, 655, eio(k)))));
    P(t, Wd('l08', 3), p => at(540 * U, Y - 680 * U, p, () => txt('missed payment', 0, 0, 70 * U, RED)));
    P(t, Wd('l08', 9), p => at(540 * U, Y + 40 * U, p, () => txt('credit score ↓', 0, 0, 80 * U, RED)));
    max(540 * U, Y + 520 * U, .8, {blink: blinkAt(t, .6), mood: 'sad', tearT: t * .8});
    foot('Illustration. Reporting rules differ by provider and country.', 1);
  }],
  ['l09', t => {
    penny(300 * U, Y + 420 * U, 1.0, {blink: blinkAt(t, .7), mood: 'proud', wing: .6});
    P(t, T('l09'), p => at(540 * U, Y - 720 * U, p, () => txt("PENNY'S RULE", 0, 0, 100 * U, ORANGE), -.03));
    P(t, Wd('l09', 6), p => at(540 * U, Y - 560 * U, p, () => txt('Could you pay it ALL today?', 0, 0, 62 * U, INK)));
    P(t, Wd('l09', 9), p => { stack(760 * U, Y - 160 * U, 7, 70); at(760 * U, Y - 20 * U, p, () => txt('$160', 0, 0, 80 * U, GREEN)); });
    P(t, Wd('l09', 11), p => check(760 * U, Y - 380 * U, 2.4 * p));
  }],
  ['l10', t => {
    penny(300 * U, Y + 380 * U, .9, {mood: 'happy', wing: .5});
    max(780 * U, Y + 380 * U, .9, {mood: 'happy', blink: blinkAt(t, .5)});
    tag(540 * U, Y - 560 * U, 1.4, 'PAY IN 4', '#e9f7ec', 38);
    P(t, Wd('l10', 6), p => at(540 * U, Y - 300 * U, p, () => { txt('a TOOL', 0, 0, 100 * U, GREEN); txt('not a trap', 0, 110 * U, 76 * U, RED); }));
  }],
];
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
const EV = [];
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.push({t: T('l01') - .2, type: 'pop'}, {t: T('l01'), type: 'shine'}, {t: Wd('l01', 3), type: 'ding'}, {t: Wd('l01', 9), type: 'hmm'});
for (let i = 0; i < 4; i++) EV.push({t: Wd('l02', 7) + i * .22, type: 'pop'});
EV.push({t: Wd('l03', 6), type: 'coins', dur: .6}, {t: Wd('l03', 9), type: 'ding'});
EV.push({t: T('l04'), type: 'pop'}, {t: Wd('l04', 4), type: 'swoosh'});
EV.push({t: Wd('l05', 0), type: 'pop'}, {t: Wd('l05', 1), type: 'pop'}, {t: Wd('l05', 3), type: 'pop'}, {t: Wd('l05', 7), type: 'stamp'});
for (let i = 0; i < 4; i++) EV.push({t: T('l06') + .3 + i * .25, type: 'clink'}); EV.push({t: Wd('l06', 4), type: 'sad'});
EV.push({t: Wd('l07', 1), type: 'paper'}, {t: Wd('l07', 6), type: 'bang'});
EV.push({t: Wd('l08', 3), type: 'pop'}, {t: Wd('l08', 7), type: 'sad'});
EV.push({t: T('l09'), type: 'pop'}, {t: Wd('l09', 9), type: 'coins', dur: .6}, {t: Wd('l09', 11), type: 'ding'});
EV.push({t: T('l10'), type: 'pop'}, {t: Wd('l10', 6), type: 'shine'});
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
