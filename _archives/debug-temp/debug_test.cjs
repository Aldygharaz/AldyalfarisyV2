const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  page.on('console', msg => console.log('PAGE LOG:', msg.type(), msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
  
  console.log('Navigating to http://127.0.0.1:4173/ ...');
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1000));
  
  console.log('Clicking case study link in Etalase...');
  const caseStudyLink = await page.$('#work .btn-read-case-study');
  console.log('caseStudyLink found:', !!caseStudyLink);
  if (caseStudyLink) {
    await caseStudyLink.click();
    await new Promise(r => setTimeout(r, 1500));
    console.log('URL after click:', page.url());
    const h1 = await page.$eval('h1', el => el.innerText).catch(e => 'ERR: ' + e.message);
    console.log('Case study H1:', h1);
  }

  console.log('\n--- Test Breadcrumb directly from /contoh/kasir ---');
  await page.goto('http://127.0.0.1:4173/contoh/kasir', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1000));
  const h1OnDirectLoad = await page.$eval('h1', el => el.innerText).catch(e => 'ERR: ' + e.message);
  console.log('Direct load H1 on /contoh/kasir:', h1OnDirectLoad);

  const breadcrumbLinks = await page.$$('nav[aria-label="Breadcrumb"] a');
  console.log('Breadcrumb links count:', breadcrumbLinks.length);
  for (const bLink of breadcrumbLinks) {
    const text = await page.evaluate((el) => el.textContent.trim(), bLink);
    console.log('bLink text:', text);
    if (/Contoh sistem|Live Systems/i.test(text)) {
      console.log('Clicking bLink...');
      await bLink.click();
      await new Promise(r => setTimeout(r, 1500));
      console.log('URL after breadcrumb click:', page.url());
      const landingH1 = await page.$eval('h1', (el) => el.innerText).catch(e => 'ERR: ' + e.message);
      console.log('Landing H1:', landingH1);
      break;
    }
  }

  await browser.close();
})();
