
// ---------- more props (shared by the Wise Wallet owl shorts) ----------
function burger(x, y, s, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha = a; at(x, y, s * U, () => {
  ell(0, -50, 60, 36, '#e0a050', 4, 0, Math.PI, Math.PI * 2); line(-60, -50, 60, -50, 4); rect(-64, -52, 128, 14, '#5cb85c', 3); rect(-58, -38, 116, 22, '#7a4520', 3); rect(-60, -16, 120, 16, '#e0a050', 3);
  for (let i = 0; i < 4; i++) ell(-30 + i * 20, -66, 4, 2.5, '#fff3c4', 0); }); c.restore(); }
function money(x, y, s, label = '$100', rot = 0) { at(x, y, s * U, () => {
  shape([[-170, -80], [170, -80], [170, 80], [-170, 80]], '#a8d5a2'); rect(-150, -62, 300, 124, null, 3); ell(0, 0, 46, 54, '#cfe8c9', 3); txt('$', 0, 4, 60, '#2e6b2e');
  txt(label, -105, -40, 30, '#2e6b2e'); txt(label, 105, 40, 30, '#2e6b2e'); }, rot); }
function tag(x, y, s, label, col = '#fff8e1', px = 52) { at(x, y, s * U, () => { shape([[-130, -52], [95, -52], [140, 0], [95, 52], [-130, 52]], col); ell(92, 0, 9, 9, '#fff', 3); txt(label, -18, 2, px); }); }
function car(x, y, s, broken = 0, t = 0) { at(x, y, s * U, () => {
  shape([[-200, -40], [-190, -110], [-110, -120], [-60, -190], [80, -190], [130, -120], [200, -110], [205, -40]], '#e74c3c');
  shape([[-45, -176], [10, -176], [10, -124], [-90, -124]], '#bfe6ff', 3); shape([[25, -176], [72, -176], [110, -124], [25, -124]], '#bfe6ff', 3);
  for (const wx of [-120, 120]) { ell(wx, -35, 42, 42, '#333'); ell(wx, -35, 16, 16, '#bbb', 3); }
  if (broken > 0) for (let i = 0; i < 3; i++) { const ph = (t * .8 + i / 3) % 1; c.save(); c.globalAlpha = (1 - ph) * .8 * broken; ell(170 + ph * 40, -140 - ph * 220, 30 + ph * 40, 26 + ph * 34, '#9a9a9a', 3); c.restore(); } }); }
function pie(x, y, r, parts) {   // parts: [frac, colour, label, grow 0..1]
  let a = -Math.PI / 2;
  for (const [f, col, lab, k] of parts) {
    if (k > 0) { const a1 = a + f * Math.PI * 2 * Math.min(1, k), p = [[x, y]], n = Math.max(4, Math.round(40 * f));
      for (let i = 0; i <= n; i++) { const aa = a + (a1 - a) * i / n; p.push([x + Math.cos(aa) * r, y + Math.sin(aa) * r]); }
      shape(p, col, 5); if (lab && k > .6) { const m = (a + a1) / 2; txt(lab, x + Math.cos(m) * r * .62, y + Math.sin(m) * r * .62, 50 * U, '#fff'); } }
    a += f * Math.PI * 2;
  }
}
function gauge(x, y, s, v, label) { at(x, y, s * U, () => {
  const cols = ['#e74c3c', '#f39c12', '#f1c40f', '#7ccf5b', '#2e9e44'];
  for (let i = 0; i < 5; i++) { const a0 = Math.PI + i * Math.PI / 5, a1 = a0 + Math.PI / 5, p = [];
    for (let j = 0; j <= 8; j++) { const a = a0 + (a1 - a0) * j / 8; p.push([Math.cos(a) * 260, Math.sin(a) * 260]); }
    for (let j = 8; j >= 0; j--) { const a = a0 + (a1 - a0) * j / 8; p.push([Math.cos(a) * 170, Math.sin(a) * 170]); } shape(p, cols[i], 4); }
  const a = Math.PI + clamp(v, 0, 1) * Math.PI; line(0, 0, Math.cos(a) * 230, Math.sin(a) * 230, 10); ell(0, 0, 22, 22, INK, 0);
  if (label) txt(label, 0, 70, 80); }); }
function house(x, y, s) { at(x, y, s * U, () => { shape([[-90, 0], [-90, -110], [90, -110], [90, 0]], '#ffe0b2'); shape([[-115, -105], [0, -200], [115, -105]], '#e74c3c'); rect(-25, -70, 50, 70, '#8b5a2b', 3); }); }
function pizza(x, y, s) { at(x, y, s * U, () => { shape([[-70, -60], [70, -60], [0, 80]], '#f6c453'); line(-74, -64, 74, -64, 14, '#d08a3a'); for (const [px, py] of [[-25, -32], [22, -27], [0, 12]]) ell(px, py, 12, 12, '#d8263a', 3); }); }
function gamepad(x, y, s) { at(x, y, s * U, () => { shape([[-90, -35], [90, -35], [110, 30], [70, 45], [40, 15], [-40, 15], [-70, 45], [-110, 30]], '#7d5bd6'); line(-62, -12, -32, -12, 6, '#fff'); line(-47, -27, -47, 3, 6, '#fff'); ell(40, -15, 9, 9, '#ffd43b', 2); ell(62, -2, 9, 9, '#2ecc71', 2); }); }
function book(x, y, s, l1, l2) { at(x, y, s * U, () => { shape([[-130, -170], [130, -170], [130, 170], [-130, 170]], '#2f6fd6'); line(-105, -170, -105, 170, 4); txt(l1, 12, -40, 44, '#fff'); txt(l2, 12, 20, 44, '#fff'); }, -.06); }
function haystack(x, y, s, needle = 0) { at(x, y, s * U, () => {
  shape([[-200, 0], [-170, -120], [-90, -220], [0, -250], [90, -220], [170, -120], [200, 0]], '#f2c94c');
  for (let i = 0; i < 22; i++) { const u = hash(i, 3) - .5, v = hash(i, 5) * (1 - Math.abs(u) * 1.4); line(u * 300, -v * 200 - 10, u * 300 + (hash(i, 8) - .5) * 50, -v * 200 - 40, 3, '#c9a227'); }
  if (needle) { line(30, -110, 110, -150, 5, '#7f8c8d'); ell(108, -149, 6, 4, null, 3); } }); }
function building(x, y, s, col = '#9aa1aa', fall = 0, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha = a; at(x, y, s * U, () => { rect(-30, -90, 60, 90, col, 4); for (let r = 0; r < 3; r++) for (let k = 0; k < 2; k++) rect(-19 + k * 24, -78 + r * 26, 14, 14, '#fff3a6', 2); }, fall); c.restore(); }
function chartLine(x0, y0, w, h, pts, col, k) { const n = Math.max(2, Math.floor((pts.length - 1) * clamp(k, 0, 1)) + 1); c.beginPath();
  for (let i = 0; i < n; i++) { const px = x0 + w * i / (pts.length - 1), py = y0 - h * pts[i]; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.lineWidth = 9 * U; c.strokeStyle = col; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); }
function axes(x0, y0, w, h) { line(x0, y0, x0 + w, y0, 5); line(x0, y0, x0, y0 - h, 5); }
function mattress(x, y, s) { at(x, y, s * U, () => { shape([[-260, -70], [260, -70], [270, 0], [-270, 0]], '#cfe3ff'); for (let i = -3; i <= 3; i++) ell(i * 70, -35, 6, 6, '#7aa0d6', 0); line(-250, 0, -250, 40, 10, '#7a5a3a'); line(250, 0, 250, 40, 10, '#7a5a3a'); }); }
function check(x, y, s, col = '#2e9e44') { at(x, y, s * U, () => { c.beginPath(); c.moveTo(-30, 0); c.lineTo(-8, 24); c.lineTo(34, -28); c.lineWidth = 12; c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); }); }
function cross(x, y, s, col = '#d8263a') { at(x, y, s * U, () => { line(-30, -30, 30, 30, 12, col); line(30, -30, -30, 30, 12, col); }); }
function mini(x, y, s, col, sad = 0) { at(x, y, s * U, () => { shape([[-26, -70], [-34, -92], [-12, -78]], col, 3); shape([[26, -70], [34, -92], [12, -78]], col, 3); ell(0, -40, 34, 42, col, 4);
  ell(-12, -56, 10, 10, '#fff', 2); ell(12, -56, 10, 10, '#fff', 2); ell(-12, -55, 4, 4, INK, 0); ell(12, -55, 4, 4, INK, 0); shape([[-6, -44], [6, -44], [0, -34]], '#f0a020', 2);
  if (sad) { line(-24, -72, -6, -66, 3); line(24, -72, 6, -66, 3); } }); }
function wrench(x, y, s, rot = 0) { at(x, y, s * U, () => { rect(-12, -10, 24, 150, '#9aa1aa', 4); shape([[-36, -10], [-36, -60], [-14, -40], [14, -40], [36, -60], [36, -10]], '#9aa1aa'); }, rot); }
function bar(x, y, w, h, k, col, mark) { rect(x, y, w, h, '#f2f2f2'); if (k > 0) rect(x, y, w * clamp(k, 0, 1), h, col, 0); rect(x, y, w, h, null); if (mark != null) line(x + w * mark, y - 20 * U, x + w * mark, y + h + 20 * U, 6, '#d8263a'); }
function trophy(x, y, s) { at(x, y, s * U, () => { shape([[-60, -150], [60, -150], [50, -80], [0, -50], [-50, -80]], '#ffd43b'); rect(-10, -50, 20, 40, '#ffd43b', 4); rect(-45, -12, 90, 20, '#c9a227', 4); ell(-62, -120, 22, 26, null, 5, 0, Math.PI / 2, Math.PI * 1.5); ell(62, -120, 22, 26, null, 5, 0, -Math.PI / 2, Math.PI / 2); }); }
const flash = (t, t0) => t > t0 ? pop(t, t0) : 0;
