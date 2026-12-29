
export class CheckoutPage {

    constructor(page) {

        this.page = page;

        this.pageTitle = page.locator('.title');

        this.firstName = page.locator('#first-name');

        this.lastName = page.locator('#last-name');

        this.postalCode = page.locator('#postal-code');

        this.continueButton = page.locator('#continue');

        this.productName = page.locator('.inventory_item_name');

        this.productPrice = page.locator('.inventory_item_price');

        this.productQuantity = page.locator('.cart_quantity');

        this.itemTotal = page.locator('.summary_subtotal_label');

        this.tax = page.locator('.summary_tax_label');

        this.total = page.locator('.summary_total_label');

        this.finishButton = page.locator('#finish');

        this.successMessage = page.locator('.complete-header');

        this.backHomeButton = page.locator('#back-to-products');

    }

    async enterCustomerDetails(firstName, lastName, postalCode) {

        await this.firstName.fill(firstName);

        await this.lastName.fill(lastName);

        await this.postalCode.fill(postalCode);

    }

    async continueCheckout() {

        await this.continueButton.click();

    }

    async finishOrder() {

        await this.finishButton.click();

    }

    async backToHome() {

        await this.backHomeButton.click();

    }

}
