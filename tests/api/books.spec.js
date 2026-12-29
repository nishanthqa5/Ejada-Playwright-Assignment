
import { test, expect } from '@playwright/test';

import { BookService } from '../../api/BookService.js';


test.describe('Simple Books API - GET Operations', () => {

    let bookService;

    test.beforeEach(async ({ request }) => {

        bookService = new BookService(request);

    });


    test('API01 - Verify API status', async () => {

        const response = await bookService.getStatus();

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.status).toBe('OK');

    });


    test('API02 - Get all books', async () => {

        const response = await bookService.getAllBooks();

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(Array.isArray(body)).toBeTruthy();

        expect(body.length).toBeGreaterThan(0);

        for (const book of body) {

            expect(book).toHaveProperty('id');

            expect(book).toHaveProperty('name');

            expect(book).toHaveProperty('type');

            expect(book).toHaveProperty('available');

        }

    });


    test('API03 - Get a specific book', async () => {

        const response = await bookService.getBookById(1);

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.id).toBe(1);

        expect(body).toHaveProperty('name');

    });


    test('API04 - Filter fiction books', async () => {

        const response = await bookService
            .getBooksByType('fiction');

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.length).toBeGreaterThan(0);

        for (const book of body) {

            expect(book.type).toBe('fiction');

        }

    });


    test('API05 - Limit number of books', async () => {

        const response = await bookService
            .getBooksByLimit(2);

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.length).toBe(2);

    });


    test('API06 - Get nonexistent book', async () => {

        const response = await bookService
            .getBookById(99999);

        expect(response.status()).toBe(404);

        const body = await response.json();

        expect(body).toHaveProperty('error');

    });


    test('API07 - Filter invalid book type', async () => {

        const response = await bookService
            .getBooksByType('invalid');

        expect(response.status()).toBe(400);

        const body = await response.json();

        expect(body).toHaveProperty('error');

    });

});
