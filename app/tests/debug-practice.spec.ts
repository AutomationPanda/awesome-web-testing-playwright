import { expect, test } from '@playwright/test';

test('shows the Trello logo', async ({ page }) => {
    await page.goto('http://localhost:3000/');

    const trelloLogo = page.getByTestId('trello-logo');

    await expect(trelloLogo).toBeVisible();
});
