
export class CartPage {

    constructor(page) {

        this.page = page;

        this.pageTitle = page.locator('.title');

        this.cartItems = page.locator('.cart_item');

        this.productName = page.locator('.inventory_item_name');

        this.productPrice = page.locator('.inventory_item_price');

        this.productQuantity = page.locator('.cart_quantity');

        this.checkoutButton = page.locator('#checkout');

    }

    async proceedToCheckout() {

        await this.checkoutButton.click();

    }

}
