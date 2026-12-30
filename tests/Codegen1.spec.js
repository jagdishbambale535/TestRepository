import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.cricbuzz.com/live-cricket-scorecard/139489/ind-vs-nz-final-icc-mens-t20-world-cup-2026');
  await page.locator('.mb-2 > .text-xs > div:nth-child(2)').first().click();
  await page.getByText('46').first().click();
  await expect(page.locator('#scard-team-2-innings-1')).toContainText('46');
  await expect(page.getByText('Sanju Samson (wk)', { exact: true })).toBeVisible();
  await expect(page.locator('#scard-team-2-innings-1')).toContainText('Abhishek Sharma');
  await expect(page.getByText('21', { exact: true })).toBeVisible();
  await expect(page.getByText('Ishan Kishan').first()).toBeVisible();
  await expect(page.getByText('54', { exact: true })).toBeVisible();
  await expect(page.locator('#scard-team-2-innings-1')).toMatchAriaSnapshot(`- text: Sanju Samson (wk)`);
  await page.getByText('IND (1st Inn)NZ (2nd Inn)').click();
  await page.locator('div').filter({ hasText: 'India vs New Zealand, Final,' }).nth(3).click();
  await page.getByText('21', { exact: true }).click();
});