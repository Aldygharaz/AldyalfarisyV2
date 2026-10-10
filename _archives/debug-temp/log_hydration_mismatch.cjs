const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  page.on('console', msg => {
    console.log('CONSOLE:', msg.type(), msg.text());
  });
  page.on('pageerror', err => {
    console.log('PAGEERROR:', err.message);
  });

  await page.goto('http://127.0.0.1:4173/contoh/kasir', { waitUntil: 'networkidle0' });
  await browser.close();
})();
