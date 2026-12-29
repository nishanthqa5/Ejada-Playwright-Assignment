
# Ejada - Playwright Automation Assignment

## 1. Project Overview

This project is an end-to-end automation testing framework
developed using Playwright with JavaScript.

The framework covers UI and API automation with reusable
components, data-driven testing, cross-browser execution,
parallel execution and detailed test reporting.

## 2. Applications Under Test

- UI: https://www.saucedemo.com/
- API: https://simple-books-api.click

## 3. Technologies Used

- JavaScript
- Node.js
- Playwright Test
- Page Object Model (POM)
- Data-Driven Testing (DDT)
- REST API Testing
- Allure Reporting
- Playwright HTML Reporting
- Git and GitHub

## 4. Framework Features

- Reusable Page Object Model classes
- Reusable API service classes
- Externalized test data
- Chrome and Firefox browser support
- Parallel execution using four workers
- Positive and negative test scenarios
- Dynamic API token generation
- API request chaining
- Automated test data cleanup
- Screenshots, videos and traces on failure
- HTML and Allure reporting
- Independent UI and API execution

## 5. Project Structure

    Ejada-Playwright-Assignment/
    |
    |-- api/
    |   |-- AuthService.js
    |   |-- BookService.js
    |   |-- OrderService.js
    |
    |-- pages/
    |   |-- LoginPage.js
    |   |-- InventoryPage.js
    |   |-- CartPage.js
    |   |-- CheckoutPage.js
    |
    |-- test-data/
    |   |-- loginData.js
    |   |-- checkoutData.js
    |   |-- apiData.js
    |
    |-- tests/
    |   |-- api/
    |   |   |-- auth.spec.js
    |   |   |-- books.spec.js
    |   |   |-- orders.spec.js
    |   |
    |   |-- ui/
    |       |-- smoke.spec.js
    |       |-- login.spec.js
    |       |-- checkout.spec.js
    |
    |-- .github/
    |-- .gitignore
    |-- package.json
    |-- package-lock.json
    |-- playwright.config.js
    |-- README.md

## 6. Prerequisites

- Node.js
- npm
- Git
- Java (for Allure Commandline 2)
- Visual Studio Code (optional)

## 7. Installation

Clone the repository and navigate to the project directory.

Install project dependencies:

    npm ci

Install required browsers:

    npx playwright install chrome firefox

Verify Playwright installation:

    npx playwright --version

Verify Allure installation:

    npx allure --version

## 8. Test Execution

Execute the entire automation suite:

    npm test

Execute UI tests:

    npm run test:ui

Execute API tests:

    npm run test:api

Execute Chrome tests:

    npm run test:chrome

Execute Firefox tests:

    npm run test:firefox

Execute UI tests in headed mode:

    npm run test:headed

## 9. UI Test Coverage

### Smoke Testing

- Verify application availability
- Verify page title
- Verify login page elements

### Data-Driven Login Testing

- Valid standard user
- Invalid username
- Invalid password
- Invalid username and password
- Locked-out user
- Empty username
- Empty password
- Empty credentials
- Problem user
- Performance glitch user
- Error user
- Visual user

### End-to-End Checkout Testing

- Login with valid credentials
- Select a product
- Capture product price dynamically
- Add product to cart
- Validate product name, price and quantity
- Enter customer information
- Validate order summary
- Validate subtotal, tax and total
- Complete checkout
- Verify order confirmation

## 10. API Test Coverage

### GET Operations

- Verify API status
- Retrieve all books
- Retrieve a specific book
- Filter books by type
- Limit book results
- Validate nonexistent book
- Validate invalid book type

### Authentication

- Register API client
- Generate dynamic access token
- Validate authentication response

### Order Management

- Create an order using POST
- Retrieve all orders using GET
- Retrieve a specific order
- Update customer information using PATCH
- Verify updated order details
- Delete order using DELETE
- Verify deleted order
- Validate missing authentication token
- Validate invalid authentication token

## 11. Framework Design

### Page Object Model

Page classes maintain reusable locators and application
actions separately from test scripts.

This improves code reusability, readability and maintenance.

### Data-Driven Testing

Test data is maintained separately in JavaScript files.

Multiple login scenarios are executed using a common
test implementation.

### API Service Layer

Reusable service classes handle authentication, book
operations and order management.

### Parallel Execution

The framework supports four parallel workers.

UI tests execute across Chrome and Firefox, while API
tests execute independently without launching browsers.

Dependent API operations are grouped within a single
test to maintain execution order.

### Test Data Management

Unique API client emails are generated dynamically.
Authentication tokens and order IDs are captured from
API responses.

Created orders are cleaned up after execution, with
additional cleanup attempted if a test fails.

## 12. Reporting

### Playwright HTML Report

    npm run report:html

### Allure Report

Clear previous Allure results:

    npm run allure:clean

Execute tests:

    npm test

Generate Allure report:

    npm run allure:generate

Open Allure report:

    npm run allure:open

Execute tests and generate Allure report:

    npm run test:allure

## 13. Test Execution Summary

Latest successful execution: December 30, 2026

| Test Suite | Executions | Passed |
|------------|------------|--------|
| Chrome UI | 14 | 14 |
| Firefox UI | 14 | 14 |
| API | 11 | 11 |
| Total | 39 | 39 |

- Pass Rate: 100%
- Failed Tests: 0
- Execution Duration: 38.603 seconds

## 14. Test Execution Evidence

![Allure Execution Report](docs/allure-report.png)

## 15. Best Practices Implemented

- Separation of test logic and reusable actions
- Independent test execution
- Dynamic test data generation
- Meaningful assertions
- Automatic waiting mechanisms
- No hardcoded API authentication tokens
- Test data cleanup
- Cross-browser validation
- Failure evidence collection
- Maintainable framework structure

## 16. Author

Nishanth A

QA Automation Engineer

Developed as part of the Ejada Automation Assignment.
