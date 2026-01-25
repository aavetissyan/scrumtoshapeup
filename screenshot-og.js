const puppeteer = require('puppeteer');
const path = require('path');

async function screenshot() {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  // Set viewport larger to ensure full element is visible
  await page.setViewport({ width: 1400, height: 800, deviceScaleFactor: 1 });

  // Load the HTML file
  const htmlPath = path.join(__dirname, 'og-image-light.html');
  await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });

  // Wait for fonts to load
  await page.evaluateHandle('document.fonts.ready');

  // Get the .og-image element and screenshot just that
  const element = await page.$('.og-image');

  // Screenshot to public folder
  await element.screenshot({
    path: path.join(__dirname, 'public', 'og-image.png'),
    type: 'png'
  });

  console.log('Screenshot saved to public/og-image.png');

  await browser.close();
}

screenshot().catch(console.error);
