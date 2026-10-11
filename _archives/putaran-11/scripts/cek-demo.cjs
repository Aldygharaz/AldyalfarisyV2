const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const check = async (url) => {
    const page = await browser.newPage();
    try {
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
      const title = await page.title();
      const text = await page.evaluate(() => document.body.innerText.slice(0, 300));
      const buttons = await page.evaluate(() =>
        [...document.querySelectorAll('button, a, [role="button"]')].map((b) => (b.innerText || '').trim().replace(/\n/g, ' ')).filter(Boolean)
      );
      console.log('===', url, '===');
      console.log('TITLE:', title);
      console.log('TEXT:', text.replace(/\n+/g, ' '));
      console.log('BUTTONS:', buttons.slice(0, 15));
    } catch (e) {
      console.log(url, 'ERR:', e.message);
    }
    await page.close();
  };

  await check('https://crm.aldyalfarisy.my.id/');
  await check('https://lms.aldyalfarisy.my.id/');
  await check('https://spa.aldyalfarisy.my.id/');
  await check('https://hrms.aldyalfarisy.my.id/');
  await browser.close();
})();
