
// import { LoginPageObject } from "../PageObject/LoginPageObject.js";

// export class LoginPageAction extends LoginPageObject {

//     constructor(page) {
//         super(page);
//     }

//     // Enter username
//     async enterUsername(username) {
//         await this.page.locator(this.usernameInput).fill(username);
//     }

//     // Enter password
//     async enterPassword(password) {
//         await this.page.locator(this.passwordInput).fill(password);
//     }

//     // Click login button
//     async clickLoginButton() {
//         await this.page.locator(this.loginButton).click();
//     }

//     // Get error message
//     async getErrorMessage() {
//         return await this.page.locator(this.errorMessage).textContent();
//     }

// }


import { LoginPageObject } from "../PageObject/LoginPageObject.js";

export class LoginPageAction extends LoginPageObject {

    constructor(page) {
        super(page);
    }

    // Login actions- username & password & login button
    async enterUsername(username) {
        await this.page.locator(this.usernameInput).fill(username);
    }

    async enterPassword(password) {
        await this.page.locator(this.passwordInput).fill(password);
    }

    async clickLoginButton() {
        await this.page.locator(this.loginButton).click();
    }

    async getErrorMessage() {
        return await this.page.locator(this.errorMessage).textContent();
    }

    // Product actions - Add to cart
    async clickAddToCart() {
        await this.page.locator(this.addToCartButton).click();
    }

    // Cart actions
    async clickCartIcon() {
        await this.page.locator(this.cartIcon).click();
    }

    // Checkout actions :-
     
    //async - It means async means a function can perform asynchronous operations, 
    // such as opening a webpage, clicking a button, or waiting for an element.
    //1.async means one function complete its task then next function start its work it complete its work (asynchronous)like that
    //2.await means wait until the current asynchronous task is completed, then execute the next statement.

    async clickCheckout() {
        await this.page.locator(this.checkoutButton).click();
    }

    async enterFirstName(firstname) {
        await this.page.locator(this.firstNameInput).fill(firstname);
    }

    async enterLastName(lastname) {
        await this.page.locator(this.lastNameInput).fill(lastname);
    }

    async enterPostalCode(postalcode) {
        await this.page.locator(this.postalCodeInput).fill(postalcode);
    }

    async clickContinue() {
        await this.page.locator(this.continueButton).click();
    }

    async clickFinish() {
        await this.page.locator(this.finishButton).click();
    }

}
