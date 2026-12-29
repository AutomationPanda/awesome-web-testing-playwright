
import { expect, test } from '@playwright/test';

test('creates a board', async ({ page }) => {
    await page.goto('http://localhost:3000/');

    const boardName = page.getByPlaceholder('Name of your first board');
    await boardName.fill('Practice board');
    await boardName.press('Enter');

    await expect(page.locator('[name="board-title"]'))
        .toHaveValue('Practice board');
    await expect(page.getByPlaceholder('Enter list title...'))
        .toBeVisible();
});
/*sample2*/