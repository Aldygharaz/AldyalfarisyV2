const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  console.log('Step A: goto /contoh/tidak-ada');
  await page.goto('http://127.0.0.1:4173/contoh/tidak-ada', { waitUntil: 'networkidle0' });
  const rootA = await page.$eval('#root', el => ({ tag: el.firstElementChild?.tagName, class: el.firstElementChild?.className }));
  console.log('Root A child:', rootA);

  console.log('Step B: goto /');
  await page.setJavaScriptEnabled(false);
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0' });
  const rootB_noJS = await page.$eval('#root', el => ({ tag: el.firstElementChild?.tagName, class: el.firstElementChild?.className }));
  console.log('Root B (no JS) child:', rootB_noJS);

  await page.setJavaScriptEnabled(true);
  page.on('pageerror', err => console.log('PAGEERROR on B:', err.message));
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0' });
  const rootB_JS = await page.$eval('#root', el => ({ tag: el.firstElementChild?.tagName, class: el.firstElementChild?.className }));
  console.log('Root B (with JS) child:', rootB_JS);

  await browser.close();
})();
