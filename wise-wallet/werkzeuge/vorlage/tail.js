
function render(t) {
  c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H);
  let i = 0; for (let k = 0; k < SC.length; k++) if (t >= STARTS[k]) i = k;
  SEED = 1 + i * 1000;
  SC[i][1](t);
}
window.render = render;
render(0); window.READY = true;
</script></body></html>
