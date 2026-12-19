import { test, expect } from 'foundry-test';

test('the public API shows and hides the timer panel', async ({ gmPage, moduleId }) => {
  const panel = gmPage.locator(`#${moduleId}-panel`);
  await gmPage.evaluate((id) => game.modules.get(id).api.show(), moduleId);
  await expect(panel).toBeVisible();
  await gmPage.evaluate((id) => game.modules.get(id).api.hide(), moduleId);
  await expect(panel).toHaveCount(0);
});
