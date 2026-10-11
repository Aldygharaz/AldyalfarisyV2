const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });

  // 1. CRM
  const pageCrm = await browser.newPage();
  await pageCrm.goto('https://crm.aldyalfarisy.my.id/', { waitUntil: 'networkidle2' });
  await pageCrm.evaluate(() => {
    const b = [...document.querySelectorAll('button, a, [role="button"]')].find((el) => /Alex Mercer/i.test(el.innerText || ''));
    if (b) b.click();
  });
  await new Promise((r) => setTimeout(r, 2000));
  const crmText = await pageCrm.evaluate(() => document.body.innerText.slice(0, 300));
  console.log('CRM AFTER CLICK:', crmText.replace(/\n+/g, ' '));
  await pageCrm.close();

  // 2. LMS
  const pageLms = await browser.newPage();
  await pageLms.goto('https://lms.aldyalfarisy.my.id/', { waitUntil: 'networkidle2' });
  await pageLms.evaluate(() => {
    const b = [...document.querySelectorAll('button, a, [role="button"]')].find((el) => /Buka Dashboard Admin/i.test(el.innerText || ''));
    if (b) b.click();
  });
  await new Promise((r) => setTimeout(r, 2000));
  const lmsText = await pageLms.evaluate(() => document.body.innerText.slice(0, 300));
  console.log('LMS AFTER CLICK:', lmsText.replace(/\n+/g, ' '));
  await pageLms.close();

  // 3. SPA
  const pageSpa = await browser.newPage();
  await pageSpa.goto('https://spa.aldyalfarisy.my.id/', { waitUntil: 'networkidle2' });
  await pageSpa.evaluate(() => {
    const b = [...document.querySelectorAll('button, a, [role="button"]')].find((el) => /RESERVE YOUR SANCTUARY/i.test(el.innerText || ''));
    if (b) b.click();
  });
  await new Promise((r) => setTimeout(r, 2000));
  const spaText = await pageSpa.evaluate(() => document.body.innerText.slice(0, 300));
  console.log('SPA AFTER CLICK:', spaText.replace(/\n+/g, ' '));
  await pageSpa.close();

  // 4. HRMS - check notification
  const pageHrms = await browser.newPage();
  await pageHrms.goto('https://hrms.aldyalfarisy.my.id/', { waitUntil: 'networkidle2' });
  const banners = await pageHrms.evaluate(() => {
    const els = [...document.querySelectorAll('div, section, aside')].filter((el) => /Selamat Datang di Demo|Demo Mode|Enterprise Edition/i.test(el.innerText || ''));
    return els.map((el) => ({ text: el.innerText.slice(0, 100), hasClose: !!el.querySelector('button, [aria-label*="close" i], [aria-label*="tutup" i]') }));
  });
  console.log('HRMS BANNERS:', banners.slice(0, 3));
  await pageHrms.close();

  await browser.close();
})();
