const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  page.on('console', msg => { if (msg.type() === 'error') console.log('ERROR AT ' + page.url() + ':', msg.text()); });
  page.on('pageerror', err => console.log('PAGEERROR AT ' + page.url() + ':', err.message));

  console.log('Step A: goto /contoh/tidak-ada');
  await page.goto('http://127.0.0.1:4173/contoh/tidak-ada', { waitUntil: 'networkidle0' });

  // Unregister service workers to test hypothesis
  await page.evaluate(async () => {
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      for (const r of regs) await r.unregister();
    }
    if ('caches' in window) {
      const keys = await caches.keys();
      for (const k of keys) await caches.delete(k);
    }
  });

  console.log('Step B: goto /');
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0' });

  await browser.close();
})();
