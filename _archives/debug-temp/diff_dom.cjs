const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  page.on('console', msg => console.log('PAGE LOG:', msg.type(), msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.message));

  // Disable JS to get raw SSR DOM
  await page.setJavaScriptEnabled(false);
  await page.goto('http://127.0.0.1:4173/contoh/kasir', { waitUntil: 'networkidle0' });
  const ssrRoot = await page.$eval('#root', el => el.innerHTML);

  // Enable JS to get client DOM
  await page.setJavaScriptEnabled(true);
  await page.goto('http://127.0.0.1:4173/contoh/kasir', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1000));
  const clientRoot = await page.$eval('#root', el => el.innerHTML);

  console.log('SSR length:', ssrRoot.length, 'Client length:', clientRoot.length);
  fs.writeFileSync('scripts/ssr_root.html', ssrRoot, 'utf-8');
  fs.writeFileSync('scripts/client_root.html', clientRoot, 'utf-8');

  await browser.close();
})();
