const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 600));

  await page.evaluate(() => {
    const el = document.getElementById('work');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo(0, top + 150);
    }
  });
  await new Promise(r => setTimeout(r, 600));

  const nav = await page.$('#nav');
  if (nav) {
    await nav.screenshot({ path: 'docs/audit-fase-1/navbar-gelap-di-etalase.png' });
    console.log('Saved element screenshot of #nav');
  }

  const info = await page.evaluate(() => {
    const el = document.getElementById('nav');
    return { className: el ? el.className : null };
  });
  console.log('Navbar info:', info);

  await browser.close();
})();
