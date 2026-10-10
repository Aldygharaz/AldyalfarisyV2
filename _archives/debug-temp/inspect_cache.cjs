const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  await page.goto('http://127.0.0.1:4173/contoh/tidak-ada', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1000));

  const cacheInfo = await page.evaluate(async () => {
    if (!('caches' in window)) return 'no caches';
    const keys = await caches.keys();
    const result = {};
    for (const k of keys) {
      const cache = await caches.open(k);
      const reqs = await cache.keys();
      result[k] = reqs.map(r => r.url);
    }
    return result;
  });

  console.log('Caches after Step A:', JSON.stringify(cacheInfo, null, 2));
  await browser.close();
})();
