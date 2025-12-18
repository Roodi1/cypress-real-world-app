import LoginPage from "../pages/login-page"
import userData from "../fixtures/user-data.json"
import TransferPage from "../pages/transfer-page"

const loginPage = new LoginPage()
const transferPage = new TransferPage()

describe('Money Transfer', () => {
  it('Money Transfer with sufficient funds', () => {
    cy.visit('/signin')
    loginPage.fillLoginFields(userData.userSuccess.username, userData.userSuccess.password)
    loginPage.signInButtonClick()
    loginPage.loginSuccessCheck()
    transferPage.accessTransferPage()
    transferPage.fillingTransferData(2, 100, "test")
    transferPage.sendingMoney()
    transferPage.successfullTransactionCheck()
  })

  it('Money Transfer with insufficient funds', () => {
    cy.visit('/signin')
    loginPage.fillLoginFields(userData.userSuccess.username, userData.userSuccess.password)
    loginPage.signInButtonClick()
    loginPage.loginSuccessCheck()
    transferPage.accessTransferPage()
    transferPage.fillingTransferData(2, 100, "test no funds")
    transferPage.sendingMoney()
    transferPage.failTransactionCheck()
  })
})
