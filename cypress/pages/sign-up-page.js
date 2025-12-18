class SignUpPage {
    selectorsList() {
        const selectors = {
            firstNameField: '[data-test="signup-first-name"]',
            lastNameField: "[data-test='signup-last-name']",
            usernameField: "[data-test='signup-username']",
            passwordField: "[data-test='signup-password']",
            passwordConfirmationField: "[data-test='signup-confirmPassword']",
            signUpSubmitButton: "[data-test='signup-submit']",
            signUpSubmitButtonDisabled: "[disabled='']",
        }
        return selectors
    }

    fillAllInformations(firstName, lastName, username, password, passwordConfirmation) {
        cy.get(this.selectorsList().firstNameField).type(firstName)
        cy.get(this.selectorsList().lastNameField).type(lastName)
        cy.get(this.selectorsList().usernameField).type(username)
        cy.get(this.selectorsList().passwordField).type(password)
        cy.get(this.selectorsList().passwordConfirmationField).type(passwordConfirmation)
    }

    signUpSubmit() {
        cy.get(this.selectorsList().signUpSubmitButton).click()
    }

    signUpSubmitDisabled() {
        cy.get(this.selectorsList().signUpSubmitButtonDisabled)
    }

}
export default SignUpPage