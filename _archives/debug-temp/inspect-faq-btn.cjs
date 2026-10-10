const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-gpu'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0' });

  const detail = await page.evaluate(() => {
    const btn = document.querySelector('.faq-wa-btn');
    if (!btn) return 'not found';
    return {
      innerHTML: btn.innerHTML,
      rect: btn.getBoundingClientRect(),
      style: {
        display: getComputedStyle(btn).display,
        height: getComputedStyle(btn).height,
        lineHeight: getComputedStyle(btn).lineHeight,
        flexDirection: getComputedStyle(btn).flexDirection,
        alignItems: getComputedStyle(btn).alignItems,
        boxSizing: getComputedStyle(btn).boxSizing,
      },
      children: [...btn.children].map((c) => ({
        tag: c.tagName,
        rect: c.getBoundingClientRect(),
      })),
    };
  });

  console.log(JSON.stringify(detail, null, 2));
  await browser.close();
})();
