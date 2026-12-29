
import { test, expect } from '@playwright/test';

test('Verify SauceDemo login page', async ({ page }) => {

    await page.goto('/');

    await expect(page).toHaveTitle('Swag Labs');

    await expect(page.locator('#user-name')).toBeVisible();

    await expect(page.locator('#password')).toBeVisible();

    await expect(page.locator('#login-button')).toBeVisible();

});
