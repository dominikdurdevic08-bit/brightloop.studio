
// ---------- scenes: the credit score ----------
const Y = H * .62;
const blinkAt = (t, ph) => { const x = (t + ph) % 3.7; return x < .12 ? Math.sin(x / .12 * Math.PI) : 0; };
const penny = (x, y, s, o = {}) => owl(x, y, s, Object.assign({glasses: true, bow: true}, o));
const max = (x, y, s, o = {}) => owl(x, y, s, Object.assign({cap: true}, o));
const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
const GREEN = '#2e9e44', RED = '#d8263a', BLUE = '#2f6fd6';
const sc2v = s => (s - 300) / 550;
const PART = [[.35, '#2f6fd6', '35%', 'l04', 'on-time payments'], [.30, '#f39c12', '30%', 'l05', 'how much you owe'], [.15, '#2e9e44', '15%', 'l06', 'credit history length'], [.10, '#8e5bd6', '10%', 'l07', 'new credit'], [.10, '#e74c8c', '10%', 'l07', 'credit mix']];
const pieAt = (t, upto) => { const cur = PART[upto][3];
  pie(540 * U, Y - 470 * U, 270 * U, PART.map(([f, col, lab, id], i) => [f, col, lab, i > upto ? 0 : id === cur ? seg(t, T(id), Wd(id, 2) + .2) : 1])); };
const labelOf = (i, t, t0) => { if (t > t0) { const p = pop(t, t0); at(540 * U, Y - 70 * U, p, () => txt(PART[i][4], 0, 0, 66 * U, PART[i][1])); } };
const SC = [
  ['l01', t => {
    const v = .5 + .35 * Math.sin(t * 1.6);
    gauge(540 * U, Y - 280 * U, 1.0 * pop(t, T('l01') - .2), v, t > Wd('l01', 11) ? '' : '???');
    if (t > Wd('l01', 4)) bankTree(220 * U, Y + 470 * U, .4 * pop(t, Wd('l01', 4)));
    if (t > Wd('l01', 6)) house(540 * U, Y + 400 * U, 1.0 * pop(t, Wd('l01', 6)));
    if (t > Wd('l01', 9)) { const p = pop(t, Wd('l01', 9)); at(860 * U, Y + 320 * U, p, () => txt('%', 0, 0, 170 * U, RED)); }
    if (t > Wd('l01', 11)) { const p = pop(t, Wd('l01', 11)); at(540 * U, Y - 640 * U, p, () => txt('CREDIT SCORE', 0, 0, 104 * U, BLUE), -.03); }
  }],
  ['l02', t => {
    const k = seg(t, Wd('l02', 5), Wd('l02', 11) + .3), s = Math.round(300 + 550 * eio(k));
    gauge(540 * U, Y - 280 * U, 1.0, sc2v(s), String(s));
    txt('300', 230 * U, Y - 220 * U, 52 * U, RED); txt('850', 850 * U, Y - 220 * U, 52 * U, GREEN);
    if (t > Wd('l02', 2)) { const p = pop(t, Wd('l02', 2)); at(540 * U, Y - 660 * U, p, () => txt('FICO score (USA)', 0, 0, 74 * U, INK)); }
    max(300 * U, Y + 420 * U, .8, {blink: blinkAt(t, .3), lookX: .5, lookY: -.5});
    penny(780 * U, Y + 420 * U, .8, {blink: blinkAt(t, .9), lookX: -.5, lookY: -.5});
  }],
  ['l03', t => {
    pie(540 * U, Y - 470 * U, 270 * U, PART.map(([f, col], i) => [f, '#e6e6e6', '', 1]));
    for (let i = 0; i < 5; i++) if (t > T('l03') + i * .12) { const p = pop(t, T('l03') + i * .12); at((180 + i * 180) * U, Y - 50 * U, p, () => { ell(0, 0, 60 * U, 60 * U, PART[i][1], 4); txt(String(i + 1), 0, 4 * U, 64 * U, '#fff'); }); }
    if (t > Wd('l03', 1)) txt('5 things', 540 * U, Y + 120 * U, 90 * U);
    penny(540 * U, Y + 520 * U, .6, {blink: blinkAt(t, .2), mood: 'proud'});
  }],
  ['l04', t => {
    pieAt(t, 0); labelOf(0, t, Wd('l04', 3));
    calendar(330 * U, Y + 260 * U, .6, 'DUE', '15', '');
    if (t > Wd('l04', 5)) check(330 * U, Y + 270 * U, 2.0 * pop(t, Wd('l04', 5)));
    if (t > Wd('l04', 6)) { const p = pop(t, Wd('l04', 6)); at(760 * U, Y + 250 * U, p, () => txt('35%', 0, 0, 140 * U, PART[0][1])); }
    if (t > Wd('l04', 1)) txt('#1', 760 * U, Y + 100 * U, 64 * U, RED);
  }],
  ['l05', t => {
    pieAt(t, 1); labelOf(1, t, Wd('l05', 1));
    card(330 * U, Y + 170 * U, .9, -.08);
    bar(160 * U, Y + 330 * U, 360 * U, 50 * U, .3 + .1 * Math.sin(t * 2), '#f39c12');
    txt('used / limit', 340 * U, Y + 430 * U, 40 * U, '#777', 400);
    if (t > Wd('l05', 8)) { const p = pop(t, Wd('l05', 8)); at(760 * U, Y + 250 * U, p, () => txt('30%', 0, 0, 140 * U, PART[1][1])); }
  }],
  ['l06', t => {
    pieAt(t, 2); labelOf(2, t, Wd('l06', 1));
    owl(260 * U, Y + 420 * U, .8, {old: true, glasses: true, blink: blinkAt(t, .4), mood: 'proud'});
    if (t > Wd('l06', 2)) calendar(520 * U, Y + 220 * U, .45 * pop(t, Wd('l06', 2)), 'SINCE', '2009', '');
    if (t > Wd('l06', 6)) { const p = pop(t, Wd('l06', 6)); at(760 * U, Y + 250 * U, p, () => txt('15%', 0, 0, 140 * U, PART[2][1])); }
  }],
  ['l07', t => {
    pieAt(t, 4);
    if (t > Wd('l07', 0)) { const p = pop(t, Wd('l07', 0)); at(300 * U, Y - 50 * U, p, () => txt('new credit', 0, 0, 58 * U, PART[3][1])); }
    if (t > Wd('l07', 3)) { const p = pop(t, Wd('l07', 3)); at(780 * U, Y - 50 * U, p, () => txt('credit mix', 0, 0, 58 * U, PART[4][1])); }
    if (t > Wd('l07', 1)) card(300 * U, Y + 160 * U, .7 * pop(t, Wd('l07', 1)), .1);
    if (t > Wd('l07', 4)) { card(700 * U, Y + 130 * U, .55, -.1); house(860 * U, Y + 220 * U, .6); }
    if (t > Wd('l07', 7)) { const p = pop(t, Wd('l07', 7)); at(540 * U, Y + 340 * U, p, () => txt('10% each', 0, 0, 100 * U, INK)); }
    foot('Weights for the general population. Source: myFICO, "What\'s in my FICO Scores"', 1);
  }],
  ['l08', t => {
    const k = seg(t, Wd('l08', 3), Wd('l08', 6) + .2);
    gauge(540 * U, Y - 300 * U, 1.0, lerp(sc2v(760), sc2v(650), eio(k)) + (k > 0 && k < 1 ? Math.sin(t * 40) * .01 : 0), String(Math.round(lerp(760, 650, eio(k)))));
    if (t > Wd('l08', 1)) { const p = pop(t, Wd('l08', 1)); at(820 * U, Y + 130 * U, p, () => { envelope(0, 0, .9, .1); txt('LATE', 0, -110 * U, 64 * U, RED); }); }
    max(300 * U, Y + 430 * U, .95, {mood: k > .3 ? 'sad' : 'worried', tearT: t * .8, blink: blinkAt(t, .2)});
    foot('Illustration. How much a late payment costs depends on your credit file.', 1);
  }],
  ['l09', t => {
    card(540 * U, Y - 520 * U, 1.1, -.05);
    const k = seg(t, Wd('l09', 3), Wd('l09', 7) + .2);
    bar(140 * U, Y - 220 * U, 800 * U, 80 * U, .25 * eo(k), GREEN, t > Wd('l09', 6) ? .3 : null);
    if (t > Wd('l09', 6)) { const p = pop(t, Wd('l09', 6)); at(380 * U, Y - 30 * U, p, () => txt('under 30%', 0, 0, 90 * U, GREEN)); }
    txt('$0', 140 * U, Y - 90 * U, 40 * U, '#777', 400); txt('limit', 900 * U, Y - 90 * U, 40 * U, '#777', 400);
    penny(780 * U, Y + 400 * U, .95, {blink: blinkAt(t, .7), mood: 'proud', wing: .6});
    if (t > Wd('l09', 0)) txt('TIP', 300 * U, Y + 300 * U, 110 * U, '#f39c12');
    foot('Example: $1,000 limit → try to owe less than $300 when the statement closes', 1);
  }],
  ['l10', t => {
    const k = seg(t, Wd('l10', 5), E('l10') + .2);
    for (let i = 0; i < 6; i++) { const x = (190 + (i % 3) * 140) * U, y = (Y - 640 + Math.floor(i / 3) * 200) * U; calendar(x, y, .35, 'PAID', '✓', ''); }
    gauge(780 * U, Y - 420 * U, .55, sc2v(lerp(650, 760, eio(k))), String(Math.round(lerp(650, 760, eio(k)))));
    if (t > Wd('l10', 8)) { const p = pop(t, Wd('l10', 8)); at(540 * U, Y - 60 * U, p, () => txt('slowly… but it climbs', 0, 0, 68 * U, GREEN)); }
    max(540 * U, Y + 420 * U, 1.0, {mood: k > .5 ? 'happy' : '', blink: blinkAt(t, .6), wing: k > .5 ? .6 : 0});
  }],
  ['l11', t => {
    penny(280 * U, Y + 250 * U, .95, {mood: 'happy', blink: 0, wing: .5});
    max(800 * U, Y + 250 * U, .95, {mood: t > Wd('l11', 6) ? 'sad' : 'worried', tearT: t * .8, blink: blinkAt(t, .5)});
    if (t > T('l11')) { const p = pop(t, T('l11')); at(280 * U, Y - 520 * U, p, () => { txt('GOOD score', 0, 0, 62 * U, GREEN); txt('lower interest', 0, 90 * U, 50 * U, INK, 400); }); tag(280 * U, Y - 220 * U, .9 * p, '6%', '#e9f7ec', 64); }
    if (t > Wd('l11', 4)) { const p = pop(t, Wd('l11', 4)); at(800 * U, Y - 520 * U, p, () => { txt('BAD score', 0, 0, 62 * U, RED); txt('pay more', 0, 90 * U, 50 * U, INK, 400); }); tag(800 * U, Y - 220 * U, .9 * p, '14%', '#ffe3e3', 64); }
    foot('Example rates only. Real offers depend on the lender and the loan.', 1);
  }],
];
const STARTS = SC.map(([id]) => T(id) - (id === 'l01' ? 1 : .08));

// ---------- events for sound ----------
const EV = [];
SC.forEach(([id], i) => { if (i) EV.push({t: STARTS[i], type: 'cut'}); });
EV.push({t: T('l01') - .2, type: 'pop'}, {t: Wd('l01', 4), type: 'pop'}, {t: Wd('l01', 6), type: 'pop'}, {t: Wd('l01', 9), type: 'pop'}, {t: Wd('l01', 11), type: 'shine'});
EV.push({t: Wd('l02', 2), type: 'pop'}, {t: Wd('l02', 5), type: 'ticks', dur: Wd('l02', 11) + .3 - Wd('l02', 5)}, {t: Wd('l02', 11) + .3, type: 'ding'});
for (let i = 0; i < 5; i++) EV.push({t: T('l03') + i * .12, type: 'twinkle'});
EV.push({t: T('l04'), type: 'swoosh'}, {t: Wd('l04', 5), type: 'ding'}, {t: Wd('l04', 6), type: 'pop'});
EV.push({t: T('l05'), type: 'swoosh'}, {t: Wd('l05', 8), type: 'pop'});
EV.push({t: T('l06'), type: 'swoosh'}, {t: Wd('l06', 2), type: 'paper'}, {t: Wd('l06', 6), type: 'pop'});
EV.push({t: T('l07'), type: 'swoosh'}, {t: Wd('l07', 1), type: 'pop'}, {t: Wd('l07', 4), type: 'pop'}, {t: Wd('l07', 7), type: 'ding'});
EV.push({t: Wd('l08', 1), type: 'paper'}, {t: Wd('l08', 3), type: 'sad'});
EV.push({t: Wd('l09', 0), type: 'pop'}, {t: Wd('l09', 3), type: 'swoosh'}, {t: Wd('l09', 6), type: 'scribble'});
for (let i = 0; i < 6; i++) EV.push({t: T('l10') + i * .25, type: 'beep_s'}); EV.push({t: Wd('l10', 8), type: 'shine'});
EV.push({t: T('l11'), type: 'ding'}, {t: Wd('l11', 4), type: 'sad'});
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = TL.dur;
