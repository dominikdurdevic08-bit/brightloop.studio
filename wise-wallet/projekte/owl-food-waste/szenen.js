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
// ---------- scenes: food waste ----------
const fly = (t, t0, i, x1, y1) => { const k = seg(t, t0 + i * .18, t0 + i * .18 + .6); if (k <= 0 || k >= 1) return; const x = lerp(200 + hash(i, 4) * 680, x1, eio(k)), y = lerp(Y - 820, y1, eio(k)) - Math.sin(k * Math.PI) * 120; money(x * U, y * U, .45, '$100', k * 3); };
const SC = [
  ['l01', t => {
    trashcan(540 * U, Y - 80 * U, 1.3 * pop(t, T('l01') - .2));
    for (let i = 0; i < 12; i++) fly(t, Wd('l01', 3), i, 540, Y - 420);
    const k = seg(t, Wd('l01', 3), Wd('l01', 11) + .2);
    P(t, Wd('l01', 3), p => at(540 * U, Y - 760 * U, p, () => txt(fmt(1500 * eo(k)), 0, 0, 130 * U, RED), -.03));
    P(t, Wd('l01', 9), p => at(540 * U, Y - 620 * U, p, () => txt('every year', 0, 0, 70 * U, INK)));
    max(240 * U, Y + 480 * U, .8, {blink: blinkAt(t, .3), mood: 'worried', lookX: .6});
    penny(840 * U, Y + 480 * U, .8, {blink: blinkAt(t, .8), mood: 'worried', lookX: -.6});
  }],
  ['l02', t => {
    P(t, T('l02'), p => { money(300 * U, Y - 660 * U, .8 * p); }); P(t, Wd('l02', 1), p => cross(300 * U, Y - 660 * U, 2.2 * p));
    P(t, Wd('l02', 2), p => { burger(620 * U, Y - 660 * U, .9 * p); pizza(860 * U, Y - 640 * U, .7 * p); bread(740 * U, Y - 470 * U, .9 * p); });
    const k = seg(t, Wd('l02', 5), Wd('l02', 8) + .3);
    bar(140 * U, Y - 260 * U, 800 * U, 90 * U, .35 * eo(k), RED);
    P(t, Wd('l02', 8), p => at(540 * U, Y - 80 * U, p, () => txt('30–40% wasted', 0, 0, 96 * U, RED)));
    txt('US food supply', 540 * U, Y - 320 * U, 46 * U, '#777', 400);
    max(540 * U, Y + 520 * U, .75, {blink: blinkAt(t, .2), mood: 'sad', tearT: t * .8});
    foot('Source: USDA, estimate for the United States', 1);
  }],
  ['l03', t => {
    owl(220 * U, Y + 220 * U, .8, {glasses: true, bow: true, blink: blinkAt(t, .2)}); owl(500 * U, Y + 220 * U, .8, {cap: true, blink: blinkAt(t, .6)});
    P(t, Wd('l03', 4), p => { mini(720 * U, Y + 220 * U, 1.6 * p, '#c79a6a'); mini(880 * U, Y + 220 * U, 1.4 * p, '#b0805a'); });
    P(t, Wd('l03', 3), p => at(540 * U, Y - 720 * U, p, () => txt('family of 4', 0, 0, 90 * U, INK)));
    P(t, Wd('l03', 8), p => { tag(540 * U, Y - 460 * U, 1.6 * p, '$1,500', '#ffe3e3', 64); });
    P(t, Wd('l03', 11), p => at(540 * U, Y - 300 * U, p, () => txt('per year, in food', 0, 0, 62 * U, RED)));
    foot('Source: USDA, "Let\'s Talk Trash" (average US family of four)', 1);
  }],
  ['l04', t => {
    P(t, T('l04'), p => at(540 * U, Y - 700 * U, p, () => txt('3 EASY FIXES', 0, 0, 110 * U, GREEN), -.03));
    for (let i = 0; i < 3; i++) P(t, T('l04') + .2 + i * .18, p => at((240 + i * 300) * U, Y - 400 * U, p, () => { ell(0, 0, 90 * U, 90 * U, [BLUE, ORANGE, '#6ec3ff'][i], 5); txt(String(i + 1), 0, 6 * U, 100 * U, '#fff'); }));
    penny(540 * U, Y + 440 * U, 1.0, {blink: blinkAt(t, .4), mood: 'proud', wing: .6});
  }],
  ['l05', t => {
    txt('1', 120 * U, Y - 800 * U, 110 * U, BLUE);
    fridge(330 * U, Y - 100 * U, 1.0, seg(t, Wd('l05', 1), Wd('l05', 3)));
    P(t, Wd('l05', 3), p => { burger(330 * U, Y - 300 * U, .45 * p); check(240 * U, Y - 470 * U, 1.4 * p); });
    P(t, Wd('l05', 5), p => paper(780 * U, Y - 520 * U, 1.0 * p, [['milk', '✓'], ['eggs', '✓'], ['apples', '✓'], ['bread', '✗', RED]], seg(t, Wd('l05', 6), E('l05')), .05));
    penny(780 * U, Y + 460 * U, .8, {blink: blinkAt(t, .7), mood: 'proud'});
    foot('✗ = already at home, so don\'t buy it again', 1);
  }],
  ['l06', t => {
    txt('2', 120 * U, Y - 800 * U, 110 * U, ORANGE);
    fridge(540 * U, Y - 40 * U, 1.3, 1);
    const k = eio(seg(t, Wd('l06', 5), Wd('l06', 9) + .3));
    at(lerp(640, 440, k) * U, Y - 340 * U, 1, () => { rect(-50, -90, 100, 90, '#ffd9a6'); txt('OLD', 0, -40 * U, 34 * U, RED); });
    at(lerp(440, 640, k) * U, Y - 340 * U, 1, () => { rect(-50, -90, 100, 90, '#d9f2d9'); txt('NEW', 0, -40 * U, 34 * U, GREEN); });
    P(t, Wd('l06', 1), p => at(540 * U, Y - 800 * U, p, () => txt('first in, first out', 0, 0, 80 * U, INK)));
    max(860 * U, Y + 480 * U, .7, {blink: blinkAt(t, .3), mood: 'happy', lookX: -.6});
  }],
  ['l07', t => {
    txt('3', 120 * U, Y - 800 * U, 110 * U, '#6ec3ff');
    P(t, Wd('l07', 1), p => { at(540 * U, Y - 760 * U, p, () => txt('FREEZE IT', 0, 0, 110 * U, '#2f8fd6')); });
    for (let i = 0; i < 6; i++) P(t, Wd('l07', 1) + i * .1, p => snowflake((150 + i * 156) * U, Y - 600 * U, 34 * p * U));
    P(t, Wd('l07', 7), p => bread(250 * U, Y - 280 * U, 1.1 * p));
    P(t, Wd('l07', 8), p => banana(540 * U, Y - 200 * U, 1.0 * p));
    P(t, Wd('l07', 9), p => at(830 * U, Y - 300 * U, p, () => { rect(-100, -90, 200, 110, '#ffffff'); txt('leftovers', 0, -30 * U, 36 * U, INK); }));
    penny(540 * U, Y + 480 * U, .8, {blink: blinkAt(t, .5), mood: 'happy'});
  }],
  ['l08', t => {
    P(t, Wd('l08', 1), p => at(540 * U, Y - 560 * U, p, () => { rect(-330, -110, 660, 220, '#fff8e1'); txt('BEST IF USED BY', 0, -30 * U, 64 * U, INK); txt('12 / 10', 0, 60 * U, 60 * U, '#555', 400); }, -.03));
    P(t, Wd('l08', 7), p => at(330 * U, Y - 230 * U, p, () => { txt('quality', 0, 0, 80 * U, GREEN); check(0, 90 * U, 1.6); }));
    P(t, Wd('l08', 9), p => at(760 * U, Y - 230 * U, p, () => { txt('not safety', 0, 0, 80 * U, ORANGE); }));
    max(540 * U, Y + 480 * U, .85, {blink: blinkAt(t, .2), mood: 'worried', lookY: -.4});
    foot('USDA. Still check look & smell. Follow "use by" dates and baby formula dates.', 1);
  }],
  ['l09', t => {
    const k = seg(t, Wd('l09', 6), Wd('l09', 10) + .4);
    jar(540 * U, Y - 80 * U, 1.15, .5 * eo(k), 'SAVED');
    txt(fmt(750 * eo(k)), 540 * U, Y - 720 * U, 130 * U, GREEN);
    P(t, Wd('l09', 3), p => at(540 * U, Y - 590 * U, p, () => txt('half of $1,500', 0, 0, 64 * U, INK, 400)));
    penny(240 * U, Y + 460 * U, .8, {blink: blinkAt(t, .4), mood: 'happy', wing: .5}); max(840 * U, Y + 460 * U, .8, {blink: blinkAt(t, .9), mood: 'happy'});
  }],
  ['l10', t => {
    P(t, T('l10'), p => at(540 * U, Y - 760 * U, p, () => txt('same food', 0, 0, 90 * U, INK)));
    P(t, Wd('l10', 2), p => { at(540 * U, Y - 640 * U, p, () => txt('less trash', 0, 0, 90 * U, ORANGE)); trashcan(240 * U, Y - 300 * U, .7 * p); });
    P(t, Wd('l10', 4), p => { at(540 * U, Y - 520 * U, p, () => txt('MORE MONEY', 0, 0, 100 * U, GREEN)); pile(780 * U, Y - 200 * U, 320 * p, 220 * p); });
    penny(300 * U, Y + 440 * U, .85, {mood: 'happy', wing: .5}); max(780 * U, Y + 440 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
  }],
];
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
const EV = [];
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.push({t: T('l01') - .2, type: 'pop'}, {t: Wd('l01', 3), type: 'coins', dur: 2.2}, {t: Wd('l01', 9), type: 'sad'});
EV.push({t: T('l02'), type: 'pop'}, {t: Wd('l02', 1), type: 'scribble'}, {t: Wd('l02', 2), type: 'pop'}, {t: Wd('l02', 5), type: 'swoosh'}, {t: Wd('l02', 8), type: 'sad'});
EV.push({t: Wd('l03', 3), type: 'pop'}, {t: Wd('l03', 4), type: 'twinkle'}, {t: Wd('l03', 8), type: 'stamp'});
EV.push({t: T('l04'), type: 'shine'}); for (let i = 0; i < 3; i++) EV.push({t: T('l04') + .2 + i * .18, type: 'pop'});
EV.push({t: Wd('l05', 1), type: 'swoosh'}, {t: Wd('l05', 3), type: 'ding'}, {t: Wd('l05', 5), type: 'paper'}, {t: Wd('l05', 6), type: 'scribble'});
EV.push({t: Wd('l06', 1), type: 'pop'}, {t: Wd('l06', 5), type: 'swoosh'});
EV.push({t: Wd('l07', 1), type: 'twinkle'}, {t: Wd('l07', 7), type: 'pop'}, {t: Wd('l07', 8), type: 'pop'}, {t: Wd('l07', 9), type: 'pop'});
EV.push({t: Wd('l08', 1), type: 'paper'}, {t: Wd('l08', 7), type: 'ding'}, {t: Wd('l08', 9), type: 'hmm'});
EV.push({t: Wd('l09', 6), type: 'coins', dur: 1.2}, {t: Wd('l09', 10) + .4, type: 'ding'});
EV.push({t: T('l10'), type: 'pop'}, {t: Wd('l10', 2), type: 'pop'}, {t: Wd('l10', 4), type: 'shine'});
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
