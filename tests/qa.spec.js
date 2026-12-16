const { test, expect } = require('@playwright/test');

const SECTION_IDS = ['work', 'capabilities', 'engineering', 'lab', 'about', 'contact'];

test('homepage renders one main and all section anchors', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('main#main-content')).toHaveCount(1);
  await expect(page.locator('.skip-link')).toHaveCount(1);
  for (const id of SECTION_IDS) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});

test('workflow explorer exposes six workflows with seven stages each', async ({ page }) => {
  await page.goto('/');
  const tabs = page.locator('.workflow-tab');
  await expect(tabs).toHaveCount(6);
  for (let i = 0; i < 6; i++) {
    await tabs.nth(i).click();
    const nodes = page.locator('.workflow-node');
    await expect(nodes).toHaveCount(7);
  }
});

test('all seven project case-study routes render', async ({ page }) => {
  const slugs = ['agencyops', 'ledgerops', 'itsm', 'finsight', 'procureai', 'claimops', 'flowbench'];
  for (const slug of slugs) {
    const response = await page.goto(`/work/${slug}`);
    expect(response.status()).toBe(200);
    await expect(page.locator('.case-study')).toHaveCount(1);
  }
});

test('homepage has no horizontal overflow', async ({ page }) => {
  await page.goto('/');
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  expect(overflow).toBeLessThanOrEqual(0);
});
