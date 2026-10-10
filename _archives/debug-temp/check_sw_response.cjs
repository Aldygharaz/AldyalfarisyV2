const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  page.on('response', async res => {
    if (res.url() === 'http://127.0.0.1:4173/' && res.request().mode() === 'navigate') {
      const fromSW = res.fromServiceWorker();
      console.log('Response for /: fromServiceWorker =', fromSW, 'status =', res.status());
    }
  });

  console.log('Step A: goto /contoh/tidak-ada');
  await page.goto('http://127.0.0.1:4173/contoh/tidak-ada', { waitUntil: 'networkidle0' });

  console.log('Step B: goto /');
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0' });

  await browser.close();
})();
