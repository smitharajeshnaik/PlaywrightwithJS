import { test } from '@playwright/test';

test('Open Amazon homepage', async ({ page }) => {
  // Launch browser in headed mode
  await page.goto('https://www.amazon.com', { waitUntil: 'domcontentloaded' });
  console.log('Opened Amazon in headed mode.');

  // Keep the page open for 10 seconds
  await page.waitForTimeout(10000);
});
