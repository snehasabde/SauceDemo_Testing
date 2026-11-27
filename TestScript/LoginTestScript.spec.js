// import { test, expect } from "@playwright/test";

// import { LoginPageAction } from "../PageAction/LoginPageAction.js";

// test.describe("SauceDemo Login Tests", () => {

//     test("Verify Login with Valid Credentials", async ({ page }) => {

//         const login = new LoginPageAction(page);

//         // Open SauceDemo website
//         await page.goto("https://www.saucedemo.com/");

//         // Enter username
//         await login.enterUsername("standard_user");

//         // Enter password
//         await login.enterPassword("secret_sauce");

//         // Click Login button
//         await login.clickLoginButton();

//         // Verify successful login
//         await expect(page).toHaveURL(
//             "https://www.saucedemo.com/inventory.html"
//         );

//         // Verify Products heading
//         await expect(
//             page.locator("//span[text()='Products']")
//         ).toBeVisible();

//     });


//     test("Verify Login with Locked Out User", async ({ page }) => {

//         const login = new LoginPageAction(page);

//         // Open SauceDemo website
//         await page.goto("https://www.saucedemo.com/");

//         // Enter locked username
//         await login.enterUsername("locked_out_user");

//         // Enter password
//         await login.enterPassword("secret_sauce");

//         // Click Login button
//         await login.clickLoginButton();

//         // Verify error message
//         await expect(
//             page.locator(login.errorMessage)
//         ).toBeVisible();

//         // Verify user remains on login page
//         await expect(page).toHaveURL("https://www.saucedemo.com/");

//     });

// });


import { test, expect } from "@playwright/test";
import { LoginPageAction } from "../PageAction/LoginPageAction.js";

test.describe("SauceDemo Application Tests", () => {

    // Test Case 1: Valid Login
    test("Verify Login with Valid Credentials", async ({ page }) => {

        const login = new LoginPageAction(page);

        await page.goto("https://www.saucedemo.com/");

        await login.enterUsername("standard_user");
        await login.enterPassword("secret_sauce");
        await login.clickLoginButton();

        await expect(page).toHaveURL(
            "https://www.saucedemo.com/inventory.html"
        );
         
        await expect(page.locator(login.productsText)).toBeVisible();

    });


    // Test Case 2: Locked Out User
    test("Verify Login with Locked Out User", async ({ page }) => {

        const login = new LoginPageAction(page);

        await page.goto("https://www.saucedemo.com/");

        await login.enterUsername("locked_out_user");
        await login.enterPassword("secret_sauce");
        await login.clickLoginButton();
        await expect(page.locator(login.errorMessage)).toBeVisible();

    });

    // Test Case 3: Add Product to Cart
    test("Verify Add to Cart Functionality", async ({ page }) => {

        const login = new LoginPageAction(page);

        await page.goto("https://www.saucedemo.com/");

        await login.enterUsername("standard_user");
        await login.enterPassword("secret_sauce");
        await login.clickLoginButton();

        // Adding` product to cart
        await login.clickAddToCart();

        // Verify cart count
        await expect(page.locator(login.cartIcon)).toContainText("1");

        // Open cart
        await login.clickCartIcon();

        // Verify product is present
        await expect(page.locator(login.cartProduct)).toBeVisible();

    });


    // Test Case 4: Checkout Functionality
    test("Verify Checkout Functionality", async ({ page }) => {

        const login = new LoginPageAction(page);

        await page.goto("https://www.saucedemo.com/");
        
        // Login
        await login.enterUsername("standard_user");
        await login.enterPassword("secret_sauce");
        await login.clickLoginButton();

        // Add product to cart
        await login.clickAddToCart();

        // Open cart
        await login.clickCartIcon();

        // Verify product
        await expect(page.locator(login.cartProduct)).toBeVisible();

        // Click checkout
        await login.clickCheckout();

        // Enter customer details
        await login.enterFirstName("Sneha");
        await login.enterLastName("Sabde");
        await login.enterPostalCode("411001");

        // Continue to order overview
        await login.clickContinue();

        // Finish order
        await login.clickFinish();

        // Verify successful order
        await expect(page.locator(login.orderConfirmation)).toBeVisible();

    });

});


// fileName.spec.js	                                  |     fileName.js
// Test script file	                                  |    Normal JavaScript file
// Contains test cases	                              |    Contains reusable code
// Automatically detected by Playwright by default	  |    Not detected by default
// Uses test() and expect()	                          |    Uses classes, methods and functions