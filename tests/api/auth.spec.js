
import { test, expect } from '@playwright/test';

import { AuthService } from '../../api/AuthService.js';


test('API08 - Generate authentication token', async ({ request }) => {

    const authService = new AuthService(request);

    const response = await authService.registerClient();

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body).toHaveProperty('accessToken');

    expect(typeof body.accessToken).toBe('string');

    expect(body.accessToken.length).toBeGreaterThan(0);

});
