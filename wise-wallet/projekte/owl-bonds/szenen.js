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
// ---------- scenes: bonds ----------
const coinRow = (n, y, lab, t0, t) => { for (let i = 0; i < n; i++) P(t, t0 + i * .12, p => coin((140 + (i % 10) * 89) * U, y, 40 * p, lab)); };
const SC = [
  ['l01', t => {
    const k = seg(t, Wd('l01', 6), Wd('l01', 11) + .3);
    chartLine(160 * U, Y - 520 * U, 340 * U, 200 * U, [.1, .3, .2, .5, .4, .8], GREEN, seg(t, T('l01') - .2, Wd('l01', 3) + .2));
    P(t, Wd('l01', 1), p => at(330 * U, Y - 260 * U, p, () => { pile(0, 0, 300, 230); txt('STOCKS', 0, 60 * U, 54 * U, INK); txt('$127T', 0, 120 * U, 50 * U, '#777', 400); }));
    P(t, Wd('l01', 6), p => at(760 * U, Y - 260 * U, p, () => { pile(0, 0, 330, 230 + 60 * eo(k), '#9fd3ff'); txt('BONDS', 0, 60 * U, 58 * U, BLUE); txt('$145T', 0, 120 * U, 50 * U, '#777', 400); }));
    P(t, Wd('l01', 10), p => at(540 * U, Y - 780 * U, p, () => txt('even BIGGER', 0, 0, 110 * U, BLUE), -.03));
    max(540 * U, Y + 520 * U, .8, {blink: blinkAt(t, .3), mood: 'worried', lookY: -.5});
    foot('Global bonds vs. stocks, end of 2024. Source: SIFMA Capital Markets Fact Book 2025', 1);
  }],
  ['l02', t => {
    P(t, Wd('l02', 1), p => at(540 * U, Y - 760 * U, p, () => txt('BOND = LOAN', 0, 0, 120 * U, BLUE), -.03));
    penny(220 * U, Y + 330 * U, .85, {blink: blinkAt(t, .7), mood: 'proud'});
    P(t, Wd('l02', 7), p => { money(lerp(260, 540, eio(seg(t, Wd('l02', 7), Wd('l02', 9)))) * U, Y - 200 * U, .9 * p); arrow(400 * U, Y - 60 * U, 680 * U, Y - 60 * U, INK); });
    P(t, Wd('l02', 11), p => at(860 * U, Y - 300 * U, p, () => { building(0, 0, 2.2, '#c9b38a'); txt('government', 0, 60 * U, 46 * U, INK); }));
    P(t, Wd('l02', 14), p => at(860 * U, Y + 260 * U, p, () => { building(0, 0, 2.2, '#9aa1aa'); txt('company', 0, 60 * U, 46 * U, INK); }));
  }],
  ['l03', t => {
    penny(260 * U, Y + 400 * U, .9, {blink: blinkAt(t, .4), mood: 'proud'});
    P(t, Wd('l03', 2), p => money(540 * U, Y - 480 * U, 1.3 * p, '$1,000'));
    P(t, Wd('l03', 6), p => calendar(780 * U, Y + 150 * U, .7 * p, 'LOAN', '10', 'years'));
    P(t, Wd('l03', 2), p => at(540 * U, Y - 720 * U, p, () => txt('$1,000', 0, 0, 120 * U, GREEN)));
  }],
  ['l04', t => {
    txt('$1,000 loan', 540 * U, Y - 800 * U, 64 * U, '#777', 400);
    P(t, Wd('l04', 6), p => at(540 * U, Y - 660 * U, p, () => txt('4% a year = $40', 0, 0, 96 * U, BLUE)));
    for (let i = 0; i < 10; i++) P(t, Wd('l04', 4) + i * .25, p => { const x = (130 + (i % 5) * 205) * U, y = (Y - 420 + Math.floor(i / 5) * 210) * U; coin(x, y, 68 * p, '$40'); txt('yr ' + (i + 1), x, y + 95 * U, 36 * U, '#777', 400); });
    penny(540 * U, Y + 480 * U, .85, {blink: blinkAt(t, .2), mood: 'happy', wing: .4});
  }],
  ['l05', t => {
    calendar(250 * U, Y - 520 * U, .55, 'YEAR', '10', '');
    P(t, Wd('l05', 6), p => { money(lerp(860, 600, eio(seg(t, Wd('l05', 6), Wd('l05', 8) + .3))) * U, Y - 520 * U, 1.0 * p, '$1,000'); });
    P(t, Wd('l05', 8), p => at(540 * U, Y - 260 * U, p, () => { txt('$1,000 back', 0, 0, 90 * U, GREEN); txt('+ $400 interest', 0, 100 * U, 70 * U, BLUE); }));
    P(t, Wd('l05', 8), p => check(860 * U, Y - 260 * U, 2.0 * p));
    penny(540 * U, Y + 480 * U, .9, {blink: 0, mood: 'happy', wing: .6});
    foot('10 years × $40 = $400 interest (example rate)', 1);
  }],
  ['l06', t => {
    txt('STOCKS', 300 * U, Y - 720 * U, 70 * U, INK); txt('BONDS', 780 * U, Y - 720 * U, 70 * U, BLUE);
    const k1 = seg(t, Wd('l06', 1), Wd('l06', 4) + .2), k2 = seg(t, Wd('l06', 6), Wd('l06', 9) + .2);
    txt('risk', 540 * U, Y - 590 * U, 50 * U, '#777', 400); bar(120 * U, Y - 560 * U, 360 * U, 60 * U, .85 * eo(k1), RED); bar(600 * U, Y - 560 * U, 360 * U, 60 * U, .4 * eo(k1), ORANGE);
    txt('return (usually)', 540 * U, Y - 390 * U, 50 * U, '#777', 400); bar(120 * U, Y - 360 * U, 360 * U, 60 * U, .8 * eo(k2), GREEN); bar(600 * U, Y - 360 * U, 360 * U, 60 * U, .4 * eo(k2), GREEN);
    max(300 * U, Y + 400 * U, .85, {blink: blinkAt(t, .5), mood: 'happy'});
    penny(780 * U, Y + 400 * U, .85, {blink: blinkAt(t, .9), mood: 'proud'});
    foot('General rule of thumb. Some bonds are risky too.', 1);
  }],
  ['l07', t => {
    P(t, T('l07'), p => at(540 * U, Y - 780 * U, p, () => txt('THE TWIST', 0, 0, 110 * U, RED), .03));
    const k = seg(t, Wd('l07', 6), Wd('l07', 12) + .3), a = .3 * eio(k);
    at(540 * U, Y - 260 * U, 1, () => { shape([[-50, 80], [50, 80], [0, 0]], '#9aa1aa'); c.save(); c.rotate(a); rect(-380, -24, 760, 24, '#d99a4e');
      at(-300, -24, 1, () => { rect(-90, -120, 180, 120, '#ffe3e3'); txt('rates', 0, -60, 46, RED); }); at(300, -24, 1, () => { rect(-90, -120, 180, 120, '#e3efff'); txt('prices', 0, -60, 46, BLUE); }); c.restore(); });
    P(t, Wd('l07', 7), p => at(260 * U, Y + 40 * U, p, () => txt('RATES ↑', 0, 0, 80 * U, RED)));
    P(t, Wd('l07', 12), p => at(800 * U, Y + 40 * U, p, () => txt('PRICES ↓', 0, 0, 80 * U, BLUE)));
    penny(540 * U, Y + 520 * U, .75, {blink: blinkAt(t, .3), mood: 'worried'});
  }],
  ['l08', t => {
    P(t, T('l08'), p => tag(300 * U, Y - 640 * U, 1.1 * p, 'NEW 6%', '#e9f7ec', 56));
    tag(780 * U, Y - 640 * U, 1.1, 'OLD 4%', '#fff8e1', 56);
    txt("Penny's bond", 780 * U, Y - 500 * U, 48 * U, '#777', 400);
    const k = seg(t, Wd('l08', 6), Wd('l08', 8) + .4), pr = lerp(1000, 853, eio(k));
    txt(fmt(pr), 780 * U, Y - 330 * U, 110 * U, k > .5 ? RED : INK);
    max(300 * U, Y + 380 * U, .85, {blink: blinkAt(t, .4), mood: 'happy', lookX: -.5});
    penny(780 * U, Y + 380 * U, .85, {blink: blinkAt(t, .8), mood: k > .5 ? 'sad' : 'worried', tearT: t * .8});
    foot('Example: 10-year bond, 4% coupon, new bonds pay 6% → price ≈ $853', 1);
  }],
  ['l09', t => {
    calendar(250 * U, Y - 560 * U, .55, 'END', '✓', '');
    P(t, Wd('l09', 12), p => money(700 * U, Y - 560 * U, 1.0 * p, '$1,000'));
    P(t, Wd('l09', 13), p => check(700 * U, Y - 380 * U, 2.0 * p));
    P(t, Wd('l09', 14), p => at(540 * U, Y - 160 * U, p, () => { txt('unless the borrower', 0, 0, 60 * U, RED); txt("can't pay (default)", 0, 80 * U, 60 * U, RED); }));
    penny(540 * U, Y + 500 * U, .85, {blink: blinkAt(t, .6), mood: t > Wd('l09', 14) ? 'worried' : 'proud'});
  }],
  ['l10', t => {
    const k = seg(t, Wd('l10', 4), Wd('l10', 7) + .3);
    pie(540 * U, Y - 480 * U, 260 * U, [[.6, GREEN, 'stocks', eo(k)], [.4, BLUE, 'bonds', eo(k)]]);
    P(t, Wd('l10', 4), p => at(540 * U, Y - 120 * U, p, () => txt('MIX', 0, 0, 110 * U, INK)));
    penny(300 * U, Y + 420 * U, .85, {mood: 'happy', wing: .5}); max(780 * U, Y + 420 * U, .85, {mood: 'happy', blink: blinkAt(t, .5)});
    foot('Example mix only. The right mix depends on you. Not financial advice.', 1);
  }],
];
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));
const EV = [];
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.push({t: Wd('l01', 1), type: 'pop'}, {t: Wd('l01', 6), type: 'roll', dur: .8}, {t: Wd('l01', 10), type: 'shine'});
EV.push({t: Wd('l02', 1), type: 'stamp'}, {t: Wd('l02', 7), type: 'swoosh'}, {t: Wd('l02', 11), type: 'pop'}, {t: Wd('l02', 14), type: 'pop'});
EV.push({t: Wd('l03', 2), type: 'paper'}, {t: Wd('l03', 6), type: 'pop'});
EV.push({t: Wd('l04', 6), type: 'ding'}); for (let i = 0; i < 10; i++) EV.push({t: Wd('l04', 4) + i * .25, type: 'clink'});
EV.push({t: Wd('l05', 6), type: 'swoosh'}, {t: Wd('l05', 8), type: 'coins', dur: .6});
EV.push({t: Wd('l06', 1), type: 'swoosh'}, {t: Wd('l06', 6), type: 'swoosh'});
EV.push({t: T('l07'), type: 'hmm'}, {t: Wd('l07', 7), type: 'pop'}, {t: Wd('l07', 12), type: 'sad'});
EV.push({t: T('l08'), type: 'pop'}, {t: Wd('l08', 6), type: 'ticks', dur: Wd('l08', 8) + .4 - Wd('l08', 6)});
EV.push({t: Wd('l09', 12), type: 'paper'}, {t: Wd('l09', 13), type: 'ding'}, {t: Wd('l09', 14), type: 'hmm'});
EV.push({t: Wd('l10', 4), type: 'roll', dur: .8}, {t: Wd('l10', 7), type: 'shine'});
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
