
// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

    testDir: './tests',

    fullyParallel: true,

    forbidOnly: !!process.env.CI,

    retries: process.env.CI ? 2 : 0,

    workers: 4,

    timeout: 60000,

    expect: {
        timeout: 10000
    },

    // Test execution reports
    reporter: [
    ['list'],
    ['html', {
        open: 'never'
    }],
    ['allure-playwright', {
        resultsDir: 'allure-results',
        detail: true,
        suiteTitle: true
    }]
],

    // Common configuration
    use: {
        headless: true,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        trace: 'retain-on-failure'
    },

    // Project configuration
    projects: [

        // Google Chrome
        {
            name: 'Chrome',

            testMatch: '**/ui/**/*.spec.js',

            use: {
                ...devices['Desktop Chrome'],
                channel: 'chrome',
                baseURL: 'https://www.saucedemo.com/'
            }
        },

        // Firefox
        {
            name: 'Firefox',

            testMatch: '**/ui/**/*.spec.js',

            use: {
                ...devices['Desktop Firefox'],
                baseURL: 'https://www.saucedemo.com/'
            }
        },

        // API Testing
        {
            name: 'API',

            testMatch: '**/api/**/*.spec.js',

            use: {
                baseURL: 'https://simple-books-api.click'
            }
        }

    ]

});
