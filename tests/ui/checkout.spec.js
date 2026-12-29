
import { test, expect } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage.js';

import { InventoryPage } from '../../pages/InventoryPage.js';

import { CartPage } from '../../pages/CartPage.js';

import { CheckoutPage } from '../../pages/CheckoutPage.js';

import { checkoutData } from '../../test-data/checkoutData.js';


test('Verify end-to-end product checkout', async ({ page }) => {

    const loginPage = new LoginPage(page);

    const inventoryPage = new InventoryPage(page);

    const cartPage = new CartPage(page);

    const checkoutPage = new CheckoutPage(page);

    let productPrice;


    await test.step('Login to SauceDemo', async () => {

        await loginPage.navigate();

        await loginPage.login(
            checkoutData.username,
            checkoutData.password
        );

        await expect(inventoryPage.pageTitle)
            .toHaveText('Products');

    });


    await test.step('Add product to cart', async () => {

        productPrice = await inventoryPage.getProductPrice(
            checkoutData.productName
        );

        await inventoryPage.addProductToCart(
            checkoutData.productName
        );

        await expect(inventoryPage.cartBadge)
            .toHaveText(checkoutData.quantity);

        await inventoryPage.openCart();

    });


    await test.step('Validate shopping cart', async () => {

        await expect(cartPage.pageTitle)
            .toHaveText('Your Cart');

        await expect(cartPage.cartItems)
            .toHaveCount(1);

        await expect(cartPage.productName)
            .toHaveText(checkoutData.productName);

        await expect(cartPage.productPrice)
            .toHaveText(productPrice);

        await expect(cartPage.productQuantity)
            .toHaveText(checkoutData.quantity);

        await cartPage.proceedToCheckout();

    });


    await test.step('Enter customer information', async () => {

        await expect(checkoutPage.pageTitle)
            .toHaveText('Checkout: Your Information');

        await checkoutPage.enterCustomerDetails(
            checkoutData.firstName,
            checkoutData.lastName,
            checkoutData.postalCode
        );

        await checkoutPage.continueCheckout();

    });


    await test.step('Validate order summary', async () => {

        await expect(checkoutPage.pageTitle)
            .toHaveText('Checkout: Overview');

        await expect(checkoutPage.productName)
            .toHaveText(checkoutData.productName);

        await expect(checkoutPage.productPrice)
            .toHaveText(productPrice);

        await expect(checkoutPage.productQuantity)
            .toHaveText(checkoutData.quantity);

        await expect(checkoutPage.itemTotal)
            .toHaveText(`Item total: ${productPrice}`);

        const itemTotal = await checkoutPage.itemTotal.innerText();

        const tax = await checkoutPage.tax.innerText();

        const total = await checkoutPage.total.innerText();

        const itemAmount = Number(itemTotal.split('$')[1]);

        const taxAmount = Number(tax.split('$')[1]);

        const totalAmount = Number(total.split('$')[1]);

        expect(itemAmount + taxAmount)
            .toBeCloseTo(totalAmount, 2);

    });


    await test.step('Complete the order', async () => {

        await checkoutPage.finishOrder();

        await expect(checkoutPage.pageTitle)
            .toHaveText('Checkout: Complete!');

        await expect(checkoutPage.successMessage)
            .toHaveText(checkoutData.successMessage);

        await expect(checkoutPage.backHomeButton)
            .toBeVisible();

    });

});
