// Putaran 20: tes browser memakai satu Chrome bersama kalau dijalankan lewat verify.cjs,
// atau membuka Chrome sendiri kalau dijalankan langsung (node tests/x.cjs).
// Tiap tes mendapat "konteks" sendiri (cookie dan sessionStorage terpisah), jadi tes tidak saling mengganggu.
const fs = require('fs');
const puppeteer = require('puppeteer');

function cariChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const kandidat = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    process.env.LOCALAPPDATA ? process.env.LOCALAPPDATA + '\\Google\\Chrome\\Application\\chrome.exe' : '',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  for (const c of kandidat) {
    if (fs.existsSync(c)) return c;
  }
  if (fs.existsSync('/opt/pw-browsers')) {
    const d = fs.readdirSync('/opt/pw-browsers').find((x) => x.startsWith('chromium-'));
    if (d) return `/opt/pw-browsers/${d}/chrome-linux/chrome`;
  }
  return undefined;
}

async function bukaBrowser(argsTambahan = []) {
  const ws = process.env.PUPPETEER_WS_ENDPOINT;
  if (!ws) {
    return puppeteer.launch({
      headless: 'new',
      executablePath: cariChrome(),
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu', ...argsTambahan],
    });
  }
  const induk = await puppeteer.connect({ browserWSEndpoint: ws, defaultViewport: null });
  const extraCtx = [];
  const ctx = await induk.createBrowserContext();
  return {
    newPage: () => ctx.newPage(),
    pages: () => ctx.pages(),
    createBrowserContext: async () => {
      const c = await induk.createBrowserContext();
      extraCtx.push(c);
      return c;
    },
    close: async () => {
      for (const c of extraCtx) {
        await c.close().catch(() => {});
      }
      await ctx.close().catch(() => {});
      await induk.disconnect();
    },
  };
}

module.exports = { bukaBrowser, cariChrome };
