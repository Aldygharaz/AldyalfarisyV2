const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.goto('https://hrms.aldyalfarisy.my.id/', { waitUntil: 'networkidle2' });
  const list = await page.evaluate(() => {
    return [...document.querySelectorAll('*')]
      .filter((e) => (e.innerText || '').includes('Selamat Datang'))
      .map((e) => ({ tag: e.tagName, class: e.className, text: e.innerText.slice(0, 80) }));
  });
  console.log('FOUND:', list);
  await page.close();
  await browser.close();
})();
