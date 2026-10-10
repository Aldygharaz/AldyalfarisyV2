const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });

  await page.goto('http://127.0.0.1:4173/contoh/kasir', { waitUntil: 'networkidle0' });

  const heights = await page.evaluate(() => ({
    innerHeight: window.innerHeight,
    outerHeight: window.outerHeight,
    clientHeight: document.documentElement.clientHeight,
    bodyClientHeight: document.body.clientHeight,
    scrollHeight: document.documentElement.scrollHeight,
    bodyScrollHeight: document.body.scrollHeight
  }));
  console.log('Heights:', heights);

  await browser.close();
})();
