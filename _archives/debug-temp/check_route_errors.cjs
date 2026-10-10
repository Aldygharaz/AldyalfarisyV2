const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  
  async function testPage(url) {
    const page = await browser.newPage();
    const errors = [];
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    page.on('pageerror', err => errors.push(err.message));
    await page.goto(url, { waitUntil: 'networkidle0' });
    console.log(url, 'Errors count:', errors.length, errors);
    await page.close();
  }

  await testPage('http://127.0.0.1:4173/contoh/tidak-ada');
  await testPage('http://127.0.0.1:4173/');
  await testPage('http://127.0.0.1:4173/contoh/kasir');
  await testPage('http://127.0.0.1:4173/en');
  
  await browser.close();
})();
