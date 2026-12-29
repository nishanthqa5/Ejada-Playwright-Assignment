
export class OrderService {

    constructor(request, token) {

        this.request = request;

        this.headers = {
            Authorization: `Bearer ${token}`
        };

    }

    async createOrder(bookId, customerName) {

        return await this.request.post('/orders', {

            headers: this.headers,

            data: {
                bookId: bookId,
                customerName: customerName
            }

        });

    }

    async getAllOrders() {

        return await this.request.get('/orders', {

            headers: this.headers

        });

    }

    async getOrderById(orderId) {

        return await this.request.get(`/orders/${orderId}`, {

            headers: this.headers

        });

    }

    async updateOrder(orderId, customerName) {

        return await this.request.patch(`/orders/${orderId}`, {

            headers: this.headers,

            data: {
                customerName: customerName
            }

        });

    }

    async deleteOrder(orderId) {

        return await this.request.delete(`/orders/${orderId}`, {

            headers: this.headers

        });

    }

}
