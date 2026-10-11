const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 800));

  // 1. Hero dengan wajah utuh
  await page.screenshot({
    path: 'docs/audit-fase-1/hero-wajah-utuh.png',
    clip: { x: 0, y: 0, width: 1440, height: 750 }
  });
  console.log('Saved hero-wajah-utuh.png');

  // 2. Scroll ke Etalase dan ambil screenshot navbar gelap
  await page.evaluate(() => {
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 500));

  await page.screenshot({
    path: 'docs/audit-fase-1/navbar-gelap-di-etalase.png',
    clip: { x: 0, y: 0, width: 1440, height: 200 }
  });
  console.log('Saved navbar-gelap-di-etalase.png');

  // 3. Klik jenis usaha "Klinik, spa & salon" dan rekam Etalase
  const clicked = await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('.usaha-chip'));
    const klinik = buttons.find(b => b.textContent.includes('Klinik') || b.textContent.includes('spa'));
    if (klinik) {
      klinik.click();
      return true;
    }
    return false;
  });
  await new Promise(r => setTimeout(r, 600));

  const etalaseRect = await page.evaluate(() => {
    const el = document.getElementById('work');
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: 0, y: window.scrollY + r.top, width: 1440, height: Math.min(r.height, 950) };
  });

  if (etalaseRect) {
    await page.screenshot({
      path: 'docs/audit-fase-1/etalase-pilih-usaha-sinkron.png',
      clip: etalaseRect
    });
    console.log('Saved etalase-pilih-usaha-sinkron.png');
  }

  // 4. Tentang saya dengan wajah utuh
  await page.evaluate(() => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 500));

  const aboutRect = await page.evaluate(() => {
    const el = document.getElementById('about');
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: 0, y: window.scrollY + r.top, width: 1440, height: Math.min(r.height, 800) };
  });

  if (aboutRect) {
    await page.screenshot({
      path: 'docs/audit-fase-1/about-wajah-utuh.png',
      clip: aboutRect
    });
    console.log('Saved about-wajah-utuh.png');
  }

  // 5. Section Mulai selebar layar penuh
  await page.evaluate(() => {
    const el = document.getElementById('pesan');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 500));

  const pesanRect = await page.evaluate(() => {
    const el = document.getElementById('pesan');
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: 0, y: window.scrollY + r.top, width: 1440, height: Math.min(r.height, 800) };
  });

  if (pesanRect) {
    await page.screenshot({
      path: 'docs/audit-fase-1/mulai-penuh-lebar.png',
      clip: pesanRect
    });
    console.log('Saved mulai-penuh-lebar.png');
  }

  await browser.close();
  console.log('All Fase 1 audit screenshots captured!');
})();
