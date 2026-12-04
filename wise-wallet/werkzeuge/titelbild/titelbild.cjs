// Titelkarte als PNG (1080×1920, transparent): node titelbild.cjs out.png "ZEILE 1" "Zeile 2" "#d8263a"
const path = require('path'); const { createRequire } = require('module');
const r = createRequire(path.join(__dirname, '../lib/package.json'));
const { chromium } = r('playwright-core');
const [out, l1, l2, col = '#d8263a'] = process.argv.slice(2);
(async () => { const b = await chromium.launch(process.env.PLAYWRIGHT_CHROME ? {executablePath: process.env.PLAYWRIGHT_CHROME} : {});
  const p = await b.newPage({viewport: {width: 1080, height: 1920}});
  await p.goto('file://' + path.join(__dirname, 'title.html'));
  await p.evaluate(([a, b2, c]) => window.draw(a, b2, c), [l1, l2, col]);
  await p.screenshot({path: path.resolve(out), omitBackground: true}); await b.close(); })();
