import { chromium } from 'playwright';

const baseUrl = (process.env.SUNSHADE_AUDIT_URL || 'http://127.0.0.1:3000').replace(/\/$/, '');
const routes = ['/', '/u/demo', '/privacy', '/eula'];
const failures = [];
const browser = await chromium.launch({ headless: true });

for (const route of routes) {
  const page = await browser.newPage();
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(String(error?.stack || error)));

  try {
    const failureCount = failures.length;
    const response = await page.goto(`${baseUrl}${route}`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    if (!response || !response.ok()) {
      failures.push(`${route}: expected a successful HTML response, received ${response?.status() || 'no response'}`);
    }

    const expectedText = route === '/'
      ? ['Automation should buy your time back—not feed a monopoly.']
      : route === '/privacy'
        ? ['Privacy Policy']
        : route === '/eula'
          ? ['EULA & Terms of Use']
          : ['Profile is Private or Not Found', 'Public profile is temporarily unavailable', 'Public contributor profile'];

    await page.waitForFunction(
      (expected) => {
        // This callback is serialized and executed inside the headless browser
        // by waitForFunction; document is a browser global there, not Node.
        // eslint-disable-next-line no-undef
        const text = document.getElementById('root')?.innerText || '';
        return expected.some((value) => text.includes(value));
      },
      expectedText,
      { timeout: 15000 }
    );

    if (pageErrors.length > 0) {
      failures.push(`${route}: browser runtime errors:\n${pageErrors.join('\n')}`);
    }

    if (failures.length === failureCount) {
      console.log(`render smoke passed for ${route}`);
    }
  } catch (error) {
    failures.push(`${route}: ${error?.message || error}`);
  } finally {
    await page.close();
  }
}

await browser.close();

if (failures.length > 0) {
  console.error(failures.join('\n\n'));
  process.exit(1);
}
