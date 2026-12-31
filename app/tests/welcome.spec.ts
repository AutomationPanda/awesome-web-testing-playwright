import { expect, test } from '@playwright/test';

test('shows the first-board input', async ({ page }) => {
    await page.goto('http://localhost:3000/');
    await expect(
        page.getByPlaceholder('Name of your first board')
    ).toBeVisible();
});
/* just for example*/
/*Example 2 */