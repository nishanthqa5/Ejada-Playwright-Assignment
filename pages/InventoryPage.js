
export class InventoryPage {

    constructor(page) {

        this.page = page;

        this.pageTitle = page.locator('.title');

        this.products = page.locator('.inventory_item');

        this.cartButton = page.locator('.shopping_cart_link');

        this.cartBadge = page.locator('.shopping_cart_badge');

    }

    getProduct(productName) {

        return this.products.filter({
            has: this.page.locator('.inventory_item_name')
                .getByText(productName, { exact: true })
        });

    }

    async getProductPrice(productName) {

        return await this.getProduct(productName)
            .locator('.inventory_item_price')
            .innerText();

    }

    async addProductToCart(productName) {

        await this.getProduct(productName)
            .getByRole('button', { name: 'Add to cart' })
            .click();

    }

    async openCart() {

        await this.cartButton.click();

    }

}
