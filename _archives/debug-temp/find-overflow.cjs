const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });

  await page.goto('http://127.0.0.1:4173/contoh/kasir', { waitUntil: 'networkidle0' });

  const overflowInfo = await page.evaluate(() => {
    const docWidth = document.documentElement.scrollWidth;
    const bodyWidth = document.body.scrollWidth;
    const overflowing = [];

    document.querySelectorAll('*').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.right > 390.5 || r.width > 390.5) {
        // ignore html/body/main
        if (['HTML', 'BODY', 'MAIN', '#document'].includes(el.tagName)) return;
        overflowing.push({
          tag: el.tagName,
          class: el.className,
          id: el.id,
          width: Math.round(r.width),
          right: Math.round(r.right),
          text: (el.innerText || '').slice(0, 40)
        });
      }
    });

    return { docWidth, bodyWidth, count: overflowing.length, items: overflowing.slice(0, 15) };
  });

  console.log('Overflow info:', JSON.stringify(overflowInfo, null, 2));

  await browser.close();
})();
