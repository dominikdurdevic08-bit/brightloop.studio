<!doctype html>
<html><head><meta charset="utf-8">
<style>
@font-face{font-family:Comic;src:url(fonts/ComicNeue-Bold.ttf);font-weight:700}
@font-face{font-family:Comic;src:url(fonts/ComicNeue-Regular.ttf);font-weight:400}
html,body{margin:0;background:#fff;overflow:hidden}
canvas{position:absolute;left:0;top:0}
</style></head><body>
<script type="module">
const TL = await (await fetch('timeline.json')).json();
const W = innerWidth, H = innerHeight, U = W / 1080;
const LN = Object.fromEntries(TL.lines.map(l => [l.id, l]));
const T = id => LN[id].t0, E = id => LN[id].t0 + LN[id].dur, Wd = (id, k) => LN[id].words[Math.min(k, LN[id].words.length - 1)].t;
const cv = document.createElement('canvas'); cv.width = W; cv.height = H; document.body.appendChild(cv);
const c = cv.getContext('2d');
await document.fonts.load('700 40px Comic'); await document.fonts.load('400 40px Comic');

// ---------- helpers ----------
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, eo = x => 1 - Math.pow(1 - x, 3);
const back = x => { const k = 2.2; return x >= 1 ? 1 : 1 + (k + 1) * Math.pow(x - 1, 3) + k * Math.pow(x - 1, 2); };
const lerp = (a, b, e) => a + (b - a) * e;
const hash = (a, b = 0) => { let h = Math.imul(a * 374761393 + b * 668265263, 1274126177) ^ 0x9e3779b9; h = Math.imul(h ^ h >>> 13, 1103515245); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const pop = (t, t0, d = .28) => back(seg(t, t0, t0 + d));
const INK = '#1b1b1b', LW = 5;
let SEED = 1;
// wobbly closed/open path through points (static jitter, hand-drawn look)
function wob(pts, closed = true, amp = 1.6) {
  c.beginPath(); const s = SEED++;
  pts.forEach(([x, y], i) => { const dx = (hash(s, i) - .5) * amp, dy = (hash(s, i + 999) - .5) * amp; i ? c.lineTo(x + dx, y + dy) : c.moveTo(x + dx, y + dy); });
  if (closed) c.closePath();
}
function shape(pts, fill, lw = LW, closed = true) { wob(pts, closed); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.lineWidth = lw; c.strokeStyle = INK; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); } }
function ell(x, y, rx, ry, fill, lw = LW, rot = 0, a0 = 0, a1 = Math.PI * 2) {
  const n = Math.max(18, Math.round((rx + ry) / 4)), p = [];
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, cx = Math.cos(a) * rx, cy = Math.sin(a) * ry; p.push([x + cx * Math.cos(rot) - cy * Math.sin(rot), y + cx * Math.sin(rot) + cy * Math.cos(rot)]); }
  shape(p, fill, lw, a1 - a0 >= Math.PI * 2 - .01);
}
function rect(x, y, w, h, fill, lw = LW) { shape([[x, y], [x + w / 2, y], [x + w, y], [x + w, y + h / 2], [x + w, y + h], [x + w / 2, y + h], [x, y + h], [x, y + h / 2]], fill, lw); }
function line(x0, y0, x1, y1, lw = LW, col = INK) { wob([[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2], [x1, y1]], false); c.lineWidth = lw; c.strokeStyle = col; c.lineCap = 'round'; c.stroke(); }
function txt(s, x, y, px, col = INK, w = 700, align = 'center', rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.font = `${w} ${px}px Comic`; c.fillStyle = col; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, 0, 0); c.restore();
}
function at(x, y, s, f, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); f(); c.restore(); }
// red hand-drawn arrow with label (like the reference's "interest" note)
function note(label, tx, ty, ax, ay, a = 1, col = '#d8263a', px = 54) {
  if (a <= 0) return; c.save(); c.globalAlpha = a;
  txt(label, tx, ty, px * U, col);
  const mx = (tx + ax) / 2 + 30 * U, my = (ty + ay) / 2;
  c.beginPath(); c.moveTo(tx + (ax - tx) * .18, ty + (ay > ty ? 34 : -34) * U); c.quadraticCurveTo(mx, my, ax, ay); c.lineWidth = 5 * U; c.strokeStyle = col; c.lineCap = 'round'; c.stroke();
  const ang = Math.atan2(ay - my, ax - mx); c.beginPath(); c.moveTo(ax, ay);
  c.lineTo(ax - Math.cos(ang - .5) * 26 * U, ay - Math.sin(ang - .5) * 26 * U); c.moveTo(ax, ay); c.lineTo(ax - Math.cos(ang + .5) * 26 * U, ay - Math.sin(ang + .5) * 26 * U); c.stroke();
  c.restore();
}
function foot(s, a = 1) { c.save(); c.globalAlpha = a * .8; txt(s, W / 2, H * .86, 27 * U, '#8a8a8a', 400); c.restore(); }

// ---------- characters ----------
// owl: origin at the feet, ~300 px tall at s=1
function owl(x, y, s, o = {}) {
  const body = o.old ? '#9b9b9b' : o.grey ? '#8e9198' : '#9b6a3c', dark = o.old ? '#7a7a7a' : o.grey ? '#6d7078' : '#7a4f28';
  at(x, y, s * U, () => {
    c.rotate(o.tilt || 0);
    // feet
    for (const fx of [-32, 32]) for (const d of [-10, 0, 10]) line(fx, -6, fx + d * 1.3, 4, 6, '#e8962a');
    // wings (behind)
    const wr = o.wing || 0;
    at(-84, -150, 1, () => ell(0, 45, 30, 72, dark, LW, .22 + (o.wingL || 0) * 1.2), (o.wingL || 0) * -1.4);
    at(84, -150, 1, () => ell(0, 45, 30, 72, dark, LW, -.22 - wr * 1.2), wr * 1.4);
    // ear tufts + body
    shape([[-62, -228], [-88, -292], [-24, -246]], body); shape([[62, -228], [88, -292], [24, -246]], body);
    ell(0, -132, 96, 128, body);
    // clothes or belly
    c.save(); wob(Array.from({length: 40}, (_, i) => [Math.cos(i / 40 * 6.283) * 94, -132 + Math.sin(i / 40 * 6.283) * 126])); c.clip();
    if (o.suit) {
      c.fillStyle = '#3a3f48'; c.fillRect(-100, -120, 200, 140);
      shape([[-34, -122], [34, -122], [0, -40]], '#ffffff', 4);
      shape([[-9, -116], [9, -116], [12, -60], [0, -44], [-12, -60]], '#2f6fd6', 3);
      line(-34, -122, -12, -40, 4); line(34, -122, 12, -40, 4);
    } else if (o.apron) {
      ell(0, -95, 62, 80, '#ecd3a3', 0);
      c.fillStyle = '#4caf50'; c.fillRect(-70, -110, 140, 130); rect(-28, -80, 56, 36, '#3d9142', 3);
    } else {
      ell(0, -95, 62, 82, o.old ? '#d9d9d9' : '#ecd3a3', 0);
      for (let r = 0; r < 3; r++) for (let k = -1; k <= 1; k++) { const vx = k * 30 + (r % 2) * 15, vy = -130 + r * 32; c.beginPath(); c.moveTo(vx - 9, vy); c.lineTo(vx, vy + 8); c.lineTo(vx + 9, vy); c.lineWidth = 3; c.strokeStyle = '#b38b55'; c.stroke(); }
    }
    c.restore(); ell(0, -132, 96, 128, null);
    // face discs + eyes
    for (const sx of [-1, 1]) ell(sx * 38, -188, 42, 40, o.old ? '#e7e7e7' : '#f4e6c6', 4);
    const blink = o.blink || 0, lx = o.lookX || 0, ly = o.lookY || 0;
    for (const sx of [-1, 1]) {
      const ex = sx * 38, ey = -188;
      if (o.mood === 'happy' && !o.openEyes) { c.beginPath(); c.arc(ex, ey + 8, 18, Math.PI * 1.1, Math.PI * 1.9); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); continue; }
      if (o.wink && sx === 1) { line(ex - 16, ey, ex + 16, ey, 6); continue; }
      ell(ex, ey, 27, 27, '#ffffff', 4);
      if (blink < .95) { c.beginPath(); c.arc(ex + lx * 8, ey + ly * 8, 13, 0, 7); c.fillStyle = INK; c.fill(); c.beginPath(); c.arc(ex + lx * 8 + 4, ey + ly * 8 - 5, 4, 0, 7); c.fillStyle = '#fff'; c.fill(); }
      if (blink > 0) { c.save(); c.beginPath(); c.arc(ex, ey, 27, 0, 7); c.clip(); c.fillStyle = body; c.fillRect(ex - 30, ey - 30, 60, 60 * blink); c.restore(); }
    }
    // brows
    if (o.mood === 'sad' || o.mood === 'worried') { line(-64, -230, -22, -218, 6); line(64, -230, 22, -218, 6); }
    if (o.mood === 'angry') { line(-64, -222, -20, -210, 6); line(64, -222, 20, -210, 6); }
    // beak
    shape([[-14, -166], [14, -166], [0, -138]], '#f0a020', 4);
    if (o.mood === 'happy' || o.mood === 'proud') { ell(-66, -150, 14, 8, 'rgba(255,120,140,.55)', 0); ell(66, -150, 14, 8, 'rgba(255,120,140,.55)', 0); }
    if (o.mood === 'sad') { const ty = -160 + ((o.tearT || 0) % 1) * 60; ell(-56, ty, 7, 11, '#6ec3ff', 3); }
    // glasses
    if (o.glasses) {
      at(0, -188, 1, () => { ell(-38, 0, 33, 31, 'rgba(200,230,255,.18)', 5); ell(38, 0, 33, 31, 'rgba(200,230,255,.18)', 5); line(-6, -2, 6, -2, 5); }, o.crooked || 0);
    }
    if (o.old) { line(120, -10, 120, -150, 7, '#6b4a2a'); c.beginPath(); c.arc(100, -150, 20, Math.PI, 0); c.lineWidth = 7; c.strokeStyle = '#6b4a2a'; c.stroke(); }
    if (o.bow) { shape([[0, -262], [-46, -290], [-46, -236]], '#ff6fa5', 4); shape([[0, -262], [46, -290], [46, -236]], '#ff6fa5', 4); ell(0, -262, 12, 12, '#ff3d86', 4); }
    if (o.cap) { shape([[20, -224], [138, -222], [132, -205], [20, -210]], '#2659b0', 4); ell(0, -222, 80, 54, '#2f6fd6', LW, 0, Math.PI, Math.PI * 2); line(-80, -222, 80, -222, 5); ell(0, -276, 8, 5, '#2659b0', 3); }
    if (o.shades) { at(0, -188, 1, () => { ell(-38, 0, 34, 26, '#111', 4); ell(38, 0, 34, 26, '#111', 4); line(-6, -4, 6, -4, 5); }); }
    if (o.zzz) { txt('z', 110, -250, 46, '#555'); txt('z', 140, -300, 36, '#555'); txt('z', 162, -340, 28, '#555'); }
    if (o.hold) o.hold();
  });
}
// ---------- props ----------
function card(x, y, s, rot = 0, glow = 0) {
  at(x, y, s * U, () => {
    if (glow > 0) { c.save(); c.globalAlpha = glow * .5; ell(0, 0, 150, 105, '#fff3a6', 0); c.restore(); }
    shape([[-110, -68], [110, -68], [110, 68], [-110, 68]], '#2f6fd6');
    rect(-80, -30, 44, 34, '#f2c94c', 3); line(-80, -13, -36, -13, 2);
    line(-90, 34, -10, 34, 5, '#cfe0ff'); line(10, 34, 50, 34, 5, '#cfe0ff');
    ell(70, -40, 16, 16, '#e74c3c', 3); ell(88, -40, 16, 16, 'rgba(242,201,76,.9)', 3);
  }, rot);
}
function sparkle(x, y, r, t, ph = 0) {
  const k = (Math.sin(t * 7 + ph) + 1) / 2; if (k < .15) return; at(x, y, U * (.5 + .5 * k), () => {
    c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * .3 : r; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.fillStyle = '#ffd43b'; c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); });
}
function coin(x, y, r, label = '$', col = '#f5c542') { at(x, y, U, () => { ell(0, 0, r, r, col, 4); ell(0, 0, r * .72, r * .72, null, 2); txt(label, 0, 2, r * .9, '#8a5a00'); }); }
function stack(x, y, n, r = 46) { for (let i = 0; i < n; i++) at(x, y - i * 14 * U, U, () => { ell(0, 0, r, r * .38, '#f5c542', 4); }); at(x, y - (n - 1) * 14 * U, U, () => txt('$', 0, 0, r * .55, '#8a5a00')); }
function pile(x, y, w, h, fillCol = '#f5c542') {   // coin mountain
  at(x, y, U, () => { shape([[-w / 2, 0], [-w * .3, -h * .55], [-w * .1, -h * .9], [0, -h], [w * .12, -h * .88], [w * .32, -h * .5], [w / 2, 0]], fillCol);
    const r = Math.min(26, w / 10); for (let i = 0; i < 14; i++) { const u = hash(i, 7), v = hash(i, 9); const px = (u - .5) * w * .75, py = -v * h * .8 * (1 - Math.abs(px) / (w * .5)); ell(px, py - 6, r, r * .45, '#ffd96a', 3); } });
}
function bag(x, y, s, label) { at(x, y, s * U, () => { shape([[-70, 0], [-80, -70], [-40, -120], [-22, -132], [22, -132], [40, -120], [80, -70], [70, 0]], '#d9b37a'); line(-26, -128, 26, -128, 7, '#8a5a2a'); txt(label, 0, -58, 52); }); }
function lamp(x, y, s, on = 0) {
  at(x, y, s * U, () => { if (on) { c.save(); c.globalAlpha = .35 * on; ell(0, -150, 120, 100, '#fff3a6', 0); c.restore(); }
    ell(0, -4, 60, 14, '#7a7f88'); line(0, -10, 0, -120, 8); shape([[-70, -110], [70, -110], [42, -200], [-42, -200]], '#ffd43b'); });
}
function shop(x, y, s) {
  at(x, y, s * U, () => {
    shape([[-200, 0], [-190, -330], [190, -330], [200, 0]], '#b0784a');
    for (let i = 0; i < 4; i++) line(-150 + i * 100, -300, -160 + i * 100, -40, 3, '#8a5a32');
    for (let i = 0; i < 6; i++) shape([[-230 + i * 76.6, -330], [-230 + (i + 1) * 76.6, -330], [-230 + (i + 1) * 76.6 + 8, -270], [-230 + i * 76.6 + 8, -270]], i % 2 ? '#ffffff' : '#e74c3c', 4);
    rect(-120, -420, 240, 80, '#fff8e1'); txt('SHOP', 0, -380, 58);
    rect(-215, -150, 430, 40, '#d9a066');   // counter
  });
}
function reader(x, y, s, beep = 0) { at(x, y, s * U, () => { rect(-40, -90, 80, 90, '#5b6270'); rect(-28, -78, 56, 30, beep ? '#7CFC00' : '#a8e6ff', 3); }); }
function bankTree(x, y, s, open = 0) {
  at(x, y, s * U, () => {
    for (const [cx, cy, r] of [[-150, -560, 150], [120, -580, 160], [-20, -690, 170], [0, -520, 150]]) ell(cx, cy, r, r * .85, '#5cb85c');
    shape([[-140, 0], [-110, -420], [-70, -470], [70, -470], [110, -420], [140, 0]], '#8b5a2b');
    ell(0, -210, 78, 78, '#9aa1aa'); ell(0, -210, 56, 56, '#b8bec6', 4); for (let i = 0; i < 6; i++) line(0, -210, Math.cos(i) * 44, -210 + Math.sin(i) * 44, 3);
    rect(-110, -400, 220, 80, '#fff8e1'); txt('BANK', 0, -360, 60);
  });
}
function bill(x, y, s, o = {}) {
  at(x, y, s * U, () => {
    shape([[-240, -330], [240, -330], [240, 330], [-240, 330]], '#ffffff');
    txt('CREDIT CARD BILL', 0, -270, 44); line(-200, -230, 200, -230, 3);
    txt('Balance', -200, -150, 40, INK, 700, 'left'); txt('$5,000', 200, -150, 44, INK, 700, 'right');
    txt('Due date', -200, -70, 36, '#555', 400, 'left'); txt('in 25 days', 200, -70, 36, '#555', 400, 'right');
    txt('Minimum', -200, 20, 40, INK, 700, 'left'); txt('payment', -200, 66, 40, INK, 700, 'left'); txt('$142', 200, 40, 54, INK, 700, 'right');
    for (let i = 0; i < 3; i++) line(-200, 150 + i * 40, 120 - i * 60, 150 + i * 40, 4, '#c8c8c8');
    if (o.circle) { c.save(); c.globalAlpha = o.circle; ell(140, 40, 110, 60, null, 6, -.08); c.strokeStyle = '#d8263a'; c.lineWidth = 6; c.stroke(); c.restore(); }
    if (o.paid) { c.save(); c.globalAlpha = o.paid; at(0, 120, 1 + (1 - o.paid) * .5, () => { rect(-200, -60, 400, 120, 'rgba(76,175,80,.15)', 0); c.strokeStyle = '#2e9e44'; c.lineWidth = 9; c.strokeRect(-200, -60, 400, 120); txt('PAID IN FULL', 0, 4, 54, '#2e9e44'); }, -.12); c.restore(); }
  });
}
function calendar(x, y, s, top, big, sub) {
  at(x, y, s * U, () => { shape([[-170, -200], [170, -200], [170, 200], [-170, 200]], '#ffffff'); rect(-170, -200, 340, 90, '#e74c3c'); txt(top, 0, -155, 44, '#fff');
    for (const rx of [-90, 90]) ell(rx, -205, 14, 22, '#ddd', 4); txt(big, 0, 20, 150); if (sub) txt(sub, 0, 140, 36, '#555', 400); });
}
function envelope(x, y, s, rot = 0) { at(x, y, s * U, () => { shape([[-120, -75], [120, -75], [120, 75], [-120, 75]], '#fff8e1'); line(-120, -75, 0, 15, 4); line(120, -75, 0, 15, 4); ell(0, 15, 16, 16, '#e74c3c', 3); }, rot); }
function bubble(x, y, w, h, tailX, tailY, think = true) {
  at(0, 0, 1, () => { if (think) { ell(tailX, tailY, 12 * U, 10 * U, '#fff', 4); ell(lerp(tailX, x, .35), lerp(tailY, y + h / 2, .35), 20 * U, 16 * U, '#fff', 4); }
    const p = []; const n = 22; for (let i = 0; i < n; i++) { const a = i / n * 6.283, r = 1 + (i % 2) * .07; p.push([x + Math.cos(a) * w / 2 * r, y + Math.sin(a) * h / 2 * r]); } shape(p, '#ffffff'); });
}
function star(x, y, r, col = '#ffd43b') { at(x, y, U, () => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; p.push([Math.cos(a) * rr, Math.sin(a) * rr]); } shape(p, col, 4); }); }

// ---------- extra props ----------
function jar(x, y, s, fill, label) {
  at(x, y, s * U, () => {
    const h = 300, w = 200, f = clamp(fill, 0, 1);
    if (f > 0) { c.save(); c.beginPath(); c.rect(-w / 2 + 8, -f * (h - 20) - 6, w - 16, f * (h - 20)); c.clip();
      for (let r = 0; r < 14; r++) for (let k = 0; k < 4; k++) ell(-72 + k * 48 + (r % 2) * 22, -20 - r * 20, 26, 11, '#f5c542', 3); c.restore(); }
    shape([[-w / 2, -h], [-w / 2 + 10, -10], [-w / 2 + 25, 0], [w / 2 - 25, 0], [w / 2 - 10, -10], [w / 2, -h]], 'rgba(190,225,255,.25)', LW, false);
    rect(-w / 2 - 12, -h - 40, w + 24, 40, '#c8a06a');
    if (label) txt(label, 0, 50, 46);
  });
}
function hill(x0, y0, x1, y1) { shape([[x0, y0], [lerp(x0, x1, .5), lerp(y0, y1, .45)], [x1, y1], [x1, y1 + 40 * U], [x0, y1 + 40 * U]], '#e9f4ff', 0); line(x0, y0, x1, y1, 6, '#6aa9d8'); }
function snowball(x, y, r, rot = 0) { at(x, y, U, () => { ell(0, 0, r, r, '#ffffff', 5); for (let i = 0; i < 5; i++) { const a = rot + i * 1.25, d = r * (.35 + .1 * (i % 2)); ell(Math.cos(a) * d, Math.sin(a) * d, r * .16, r * .16, '#f5c542', 3); } }); }
function sign(x, y, s, word, col) { at(x, y, s * U, () => { line(0, 0, 0, -220, 10, '#7a5a3a'); const p = []; for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; p.push([Math.cos(a) * 90, -300 + Math.sin(a) * 90]); } shape(p, col); txt(word, 0, -298, 50, '#fff'); }); }

