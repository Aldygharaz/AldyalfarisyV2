const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  await page.setJavaScriptEnabled(false);
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0' });
  const ssr = await page.$eval('#root', el => el.innerHTML);

  await page.setJavaScriptEnabled(true);
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1000));
  const client = await page.$eval('#root', el => el.innerHTML);

  fs.writeFileSync('scripts/ssr_home.html', ssr, 'utf-8');
  fs.writeFileSync('scripts/client_home.html', client, 'utf-8');

  console.log('SSR length:', ssr.length, 'Client length:', client.length);
  await browser.close();
})();
