const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.goto('https://spa.aldyalfarisy.my.id/', { waitUntil: 'networkidle2' });
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button, a, [role="button"]')].find((el) => /RESERVE YOUR SANCTUARY/i.test(el.innerText || ''));
    if (b) b.click();
  });
  await new Promise((r) => setTimeout(r, 2000));
  // Click on a ritual or next button
  const btns = await page.evaluate(() => {
    const cards = [...document.querySelectorAll('button, a, div')].filter((el) => /Deep Tissue Renewal|Hydrafacial/i.test(el.innerText || ''));
    const clickable = cards.map((c) => ({ text: c.innerText.slice(0, 50), tag: c.tagName }));
    // Try clicking first card
    const firstCard = [...document.querySelectorAll('button, div')].find((el) => /Deep Tissue Renewal/i.test(el.innerText || ''));
    if (firstCard) firstCard.click();
    return clickable;
  });
  console.log('CARDS:', btns.slice(0, 5));
  await new Promise((r) => setTimeout(r, 2000));
  const textAfter = await page.evaluate(() => document.body.innerText.slice(0, 300));
  console.log('AFTER CLICK CARD:', textAfter.replace(/\n+/g, ' '));
  await page.close();
  await browser.close();
})();
