const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });

  await page.goto('http://127.0.0.1:4173/contoh/kasir', { waitUntil: 'networkidle0' });

  // Let's test el.click() on footer back-to-top
  const btn = await page.$('.footer-back-to-top');
  console.log('footer-back-to-top found:', !!btn);
  if (btn) {
    await btn.evaluate(e => e.scrollIntoView({ block: 'center' }));
    await new Promise(r => setTimeout(r, 500));
    try {
      console.log('Clicking footer-back-to-top with el.click()...');
      await btn.click({ delay: 15 });
      console.log('el.click() succeeded!');
    } catch (e) {
      console.error('el.click() failed:', e.message);
    }
  }

  // Let's test el.click() on Baca studi kasus
  const caseLink = await page.$('a[href="/contoh/toko-online"]');
  console.log('caseLink found:', !!caseLink);
  if (caseLink) {
    await caseLink.evaluate(e => e.scrollIntoView({ block: 'center' }));
    await new Promise(r => setTimeout(r, 500));
    const point = await caseLink.clickablePoint().catch(e => ({ error: e.message }));
    console.log('caseLink clickablePoint:', point);
    try {
      console.log('Clicking caseLink with el.click()...');
      await caseLink.click({ delay: 15 });
      console.log('caseLink el.click() succeeded! New URL:', page.url());
    } catch (e) {
      console.error('caseLink el.click() failed:', e.message);
    }
  }

  await browser.close();
})();
