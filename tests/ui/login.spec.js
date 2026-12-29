
import { test, expect } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage.js';

import { InventoryPage } from '../../pages/InventoryPage.js';

import { loginData } from '../../test-data/loginData.js';


test.describe('SauceDemo Login Scenarios', () => {

    let loginPage;
    let inventoryPage;

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);

        inventoryPage = new InventoryPage(page);

        await loginPage.navigate();

    });


    for (const data of loginData) {

        test(data.testName, async ({ page }) => {

            await loginPage.login(
                data.username,
                data.password
            );

            if (data.expectedResult === 'success') {

                await expect(page).toHaveURL(/inventory\.html/);

                await expect(inventoryPage.pageTitle)
                    .toHaveText('Products');

            } else {

                await expect(loginPage.errorMessage)
                    .toBeVisible();

                await expect(loginPage.errorMessage)
                    .toContainText(data.errorMessage);

                await expect(page)
                    .not.toHaveURL(/inventory\.html/);

            }

        });

    }

});
