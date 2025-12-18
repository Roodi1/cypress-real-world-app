import userData from '../fixtures/user-data.json'

class LoginPage {
    selectorsList() {
        const selectors = {
            signUpButton: '[data-test="signup"]',
            usernameField: "[data-test='signin-username']",
            passwordField: "[data-test='signin-password']",
            signInButton: "[data-test='signin-submit']",
            loginCheck: "[data-test='sidenav-username']",
            signInError: "[data-test='signin-error']",
        }
        return selectors
    }
    fillLoginFields(username, password) {
        cy.get(this.selectorsList().usernameField).type(username)
        cy.get(this.selectorsList().passwordField).type(password)
    }
    signInButtonClick() {
        cy.get(this.selectorsList().signInButton).click()
    }
    loginSuccessCheck() {
        cy.get(this.selectorsList().loginCheck)/*.should('contain', userData.userSuccess.username)*/
    }
    signInErrorCheck() {
        cy.get(this.selectorsList().signInError)
    }
    signUpButtonClick() {
        cy.get(this.selectorsList().signUpButton).click()
    }
    

}
export default LoginPage