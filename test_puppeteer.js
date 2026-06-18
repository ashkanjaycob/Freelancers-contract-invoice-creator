const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  page.on('requestfailed', request => {
    console.log('Failed request:', request.url(), request.failure().errorText);
  });
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  await page.goto('https://fast-e.vercel.app/editor?telegram_id=662513039', { waitUntil: 'networkidle2' });
  await browser.close();
})();
