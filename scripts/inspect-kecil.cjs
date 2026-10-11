const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0' });
  const kecil = await page.evaluate(() => {
    const res = [];
    for (const el of document.querySelectorAll('main p, main li, main dd, main blockquote')) {
      const s = getComputedStyle(el);
      const fs = parseFloat(s.fontSize);
      if (fs < 14.5 && (el.innerText || '').trim().length >= 25) {
        res.push({ tag: el.tagName, class: el.className, fs, text: el.innerText.trim().slice(0, 60) });
      }
    }
    return res;
  });
  console.log(JSON.stringify(kecil, null, 2));
  await browser.close();
})();
