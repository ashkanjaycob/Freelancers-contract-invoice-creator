const puppeteer = require('puppeteer');

async function test() {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setContent('<h1>Test</h1>');
  const pdfOutput = await page.pdf();
  console.log('Is Buffer?', Buffer.isBuffer(pdfOutput));
  console.log('Is Uint8Array?', pdfOutput instanceof Uint8Array);
  await browser.close();
}

test();
