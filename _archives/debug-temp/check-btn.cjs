const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-gpu'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0' });

  const info = await page.evaluate(() => {
    const els = [...document.querySelectorAll('a, button')].filter(
      (el) => /Tanya di WhatsApp|Ask on WhatsApp/.test(el.innerText)
    );
    return els.map((b) => {
      const s = getComputedStyle(b);
      const fs = parseFloat(s.fontSize);
      const lh = parseFloat(s.lineHeight) || fs * 1.3;
      const r = b.getBoundingClientRect();
      const pt = parseFloat(s.paddingTop);
      const pb = parseFloat(s.paddingBottom);
      const textH = r.height - pt - pb;
      return {
        tag: b.tagName,
        cls: b.className,
        text: b.innerText,
        height: r.height,
        pt,
        pb,
        textH,
        fs,
        lh,
        ratio: textH / lh,
        parent: b.parentElement ? b.parentElement.className : null,
      };
    });
  });

  console.log(JSON.stringify(info, null, 2));
  await browser.close();
})();
