import LoginPage from "../pages/login-page"
import SignUpPage from "../pages/sign-up-page"
import userData from "../fixtures/user-data.json"
import TransferPage from "../pages/transfer-page"

const loginPage = new LoginPage()
const signupPage = new SignUpPage()
const transferPage = new TransferPage()

describe('View Transaction History', () => {
  it('Transaction History with transactions', () => {
    cy.visit('/signin')
    loginPage.fillLoginFields(userData.userSuccess.username, userData.userSuccess.password)
    loginPage.signInButtonClick()
    loginPage.loginSuccessCheck()
    transferPage.ownTransactionHistoryCheck()
  })

  it('Transaction History without transactions', () => {
    cy.visit('/signin')
    loginPage.signUpButtonClick()
    signupPage.fillAllInformations(123, 123, 123, 123123, 123123)
    signupPage.signUpSubmit()
    loginPage.fillLoginFields(123, 123123)
    loginPage.signInButtonClick()
    loginPage.loginSuccessCheck()
    transferPage.emptyOwnTransactionHistoryCheck()
  })
})