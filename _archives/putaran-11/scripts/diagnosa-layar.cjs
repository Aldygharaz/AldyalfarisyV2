const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 360, height: 780, isMobile: true, hasTouch: true });
  await page.goto('http://localhost:4173/', { waitUntil: 'domcontentloaded' });
  await new Promise((r) => setTimeout(r, 1000));
  const res = await page.evaluate(() => {
    const list = [];
    for (const btn of document.querySelectorAll('main button, main a, main [role="tab"]')) {
      const text = (btn.innerText || '').trim();
      if (!text.includes('Lihat contoh ini') && !text.includes('aldyalfarisy24')) continue;
      const r = btn.getBoundingClientRect();
      for (let p = btn.parentElement; p && p !== document.body; p = p.parentElement) {
        const s = getComputedStyle(p);
        if (s.overflowX === 'visible') continue;
        const pr = p.getBoundingClientRect();
        list.push({
          text,
          btnRect: { left: r.left, right: r.right, width: r.width },
          parent: p.tagName + '.' + p.className,
          pRect: { left: pr.left, right: pr.right, width: pr.width, overflowX: s.overflowX },
          isCut: r.right > pr.right + 2 || r.left < pr.left - 2,
        });
        break;
      }
    }
    return list;
  });
  console.log(JSON.stringify(res, null, 2));
  await browser.close();
})();
