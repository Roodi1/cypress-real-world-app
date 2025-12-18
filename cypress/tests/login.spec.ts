import userData from '../fixtures/user-data.json'
import LoginPage from '../pages/login-page'

const loginPage = new LoginPage()

describe('User Login in old accounts', () => {
  it('Login - Success', () => {
    cy.visit('/signin')
    loginPage.fillLoginFields(userData.userSuccess.username, userData.userSuccess.password)
    loginPage.signInButtonClick()
    loginPage.loginSuccessCheck()
  })

  it('Login - Fail - Invalid Password', () => {
    cy.visit('/signin')
    loginPage.fillLoginFields(userData.userSuccess.username, userData.userFail.password)
    loginPage.signInButtonClick()
    loginPage.signInErrorCheck()
  })

  it('Login - Fail - Invalid Username', () => {
    cy.visit('/signin')
    loginPage.fillLoginFields(userData.userFail.username, userData.userSuccess.password)
    loginPage.signInButtonClick()
    loginPage.signInErrorCheck()
  })  

  it('Login - Fail - Invalid Username and Password', () => {
    cy.visit('/signin')
    loginPage.fillLoginFields(userData.userFail.username, userData.userFail.password)
    loginPage.signInButtonClick()
    loginPage.signInErrorCheck()
  })  

})