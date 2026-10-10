const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-gpu'],
  });

  const page = await browser.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error') console.log('ERROR AT URL ' + page.url() + ':', msg.text());
  });
  page.on('pageerror', (err) => {
    console.log('PAGEERROR AT URL ' + page.url() + ':', err.message);
  });

  console.log('1. goto /contoh/tidak-ada');
  await page.goto('http://127.0.0.1:4173/contoh/tidak-ada', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 600));

  console.log('2. goto /');
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 1000));

  console.log('3. click case study link');
  const link = await page.$('#work .btn-read-case-study');
  if (link) {
    await link.click();
    await new Promise((r) => setTimeout(r, 800));
    console.log('4. goBack');
    await page.goBack();
    await new Promise((r) => setTimeout(r, 600));
  }

  await browser.close();
})();
