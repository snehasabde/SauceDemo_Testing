
// export class LoginPageObject {

//     constructor(page) {

//         this.page = page;

//         // Username textbox
//         this.usernameInput = "//input[@id='user-name']";

//         // Password textbox
//         this.passwordInput = "//input[@id='password']";

//         // Login button
//         this.loginButton = "//input[@id='login-button']";

//         // Error message
//         this.errorMessage = "//h3[@data-test='error']";

//         // Products heading
//         this.productsText = "//span[text()='Products']";

//     }

// }


export class LoginPageObject {

    constructor(page) {

        this.page = page;

        // Login locators
        this.usernameInput = "//input[@id='user-name']";
        this.passwordInput = "//input[@id='password']";
        this.loginButton = "//input[@id='login-button']";
        this.errorMessage = "//h3[@data-test='error']";

        // Product locators
        this.productsText = "//span[text()='Products']";
        this.addToCartButton = "//button[@id='add-to-cart-sauce-labs-backpack']";

        // Cart locators
        this.cartIcon = "//a[@class='shopping_cart_link']";
        this.cartProduct = "//div[@class='inventory_item_name' and text()='Sauce Labs Backpack']";

        // Checkout locators
        this.checkoutButton = "//button[@id='checkout']";
        this.firstNameInput = "//input[@id='first-name']";
        this.lastNameInput = "//input[@id='last-name']";
        this.postalCodeInput = "//input[@id='postal-code']";
        this.continueButton = "//input[@id='continue']";
        this.finishButton = "//button[@id='finish']";

        // Order confirmation
        this.orderConfirmation = "//h2[text()='Thank you for your order!']";

    }
}
