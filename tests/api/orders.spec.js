
import { test, expect } from '@playwright/test';

import { AuthService } from '../../api/AuthService.js';

import { OrderService } from '../../api/OrderService.js';

import { apiData } from '../../test-data/apiData.js';


test.describe('Simple Books API - Order Management', () => {


    test('API09 - Complete order lifecycle', async ({ request }) => {

        const authService = new AuthService(request);

        let orderService;

        let orderId;


        try {

            await test.step('Generate authentication token', async () => {

                const response = await authService.registerClient();

                expect(response.status()).toBe(201);

                const body = await response.json();

                expect(body.accessToken).toBeTruthy();

                orderService = new OrderService(
                    request,
                    body.accessToken
                );

            });


            await test.step('Create a book order', async () => {

                const response = await orderService.createOrder(
                    apiData.bookId,
                    apiData.customerName
                );

                expect(response.status()).toBe(201);

                const body = await response.json();

                orderId = body.orderId;

                expect(body.created).toBe(true);

                expect(orderId).toBeTruthy();

            });


            await test.step('Get all orders', async () => {

                const response = await orderService.getAllOrders();

                expect(response.status()).toBe(200);

                const body = await response.json();

                expect(Array.isArray(body)).toBeTruthy();

                expect(body).toEqual(
                    expect.arrayContaining([
                        expect.objectContaining({
                            id: orderId
                        })
                    ])
                );

            });


            await test.step('Get and validate created order', async () => {

                const response = await orderService.getOrderById(
                    orderId
                );

                expect(response.status()).toBe(200);

                const body = await response.json();

                expect(body.id).toBe(orderId);

                expect(body.bookId).toBe(apiData.bookId);

                expect(body.customerName)
                    .toBe(apiData.customerName);

            });


            await test.step('Update customer name', async () => {

                const response = await orderService.updateOrder(
                    orderId,
                    apiData.updatedCustomerName
                );

                expect(response.status()).toBe(204);

            });


            await test.step('Verify updated order', async () => {

                const response = await orderService.getOrderById(
                    orderId
                );

                expect(response.status()).toBe(200);

                const body = await response.json();

                expect(body.customerName)
                    .toBe(apiData.updatedCustomerName);

                expect(body.bookId).toBe(apiData.bookId);

            });


            await test.step('Delete the order', async () => {

                const response = await orderService.deleteOrder(
                    orderId
                );

                expect(response.status()).toBe(204);

            });


            await test.step('Verify deleted order', async () => {

                const response = await orderService.getOrderById(
                    orderId
                );

                expect(response.status()).toBe(404);

                orderId = undefined;

            });

        } finally {

            // Clean up if an earlier step fails
            if (orderId && orderService) {

                const response = await orderService.deleteOrder(orderId);

                if (![204, 404].includes(response.status())) {

                    console.warn(
                        `Order cleanup failed: ${response.status()}`
                    );

                }

            }

        }

    });


    test('API10 - Create order without token', async ({ request }) => {

        const response = await request.post('/orders', {

            data: {
                bookId: apiData.bookId,
                customerName: apiData.customerName
            }

        });

        expect(response.status()).toBe(401);

    });


    test('API11 - Get orders with invalid token', async ({ request }) => {

        const orderService = new OrderService(
            request,
            'invalid_token'
        );

        const response = await orderService.getAllOrders();

        expect(response.status()).toBe(401);

    });

});
