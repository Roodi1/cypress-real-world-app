import LoginPage from '../pages/login-page'
import SignUpPage from '../pages/sign-up-page'

const loginPage = new LoginPage()
const signUpPage = new SignUpPage()

describe('User Sign Up', () => {
  it('Sign Up - Success', () => {
    cy.visit('/signin')
    loginPage.signUpButtonClick()
    signUpPage.fillAllInformations('Nome Teste', 'Sobrenome Teste', 'Teste', 'Teste123', 'Teste123')
    signUpPage.signUpSubmit()
    cy.location('pathname').should('equal', '/signin')
  })

  it('Sign Up - Fail - Empty First Name', () => {
    cy.visit('/signin')
    loginPage.signUpButtonClick()
    signUpPage.fillAllInformations(`{backspace}`,'Sobrenome Teste', 'Teste', 'Teste123', 'Teste123')
    signUpPage.signUpSubmitDisabled()
  })

  it('Sign Up - Fail - Empty Last Name', () => {
    cy.visit('/signin')
    loginPage.signUpButtonClick()
    signUpPage.fillAllInformations('Nome Teste', `{backspace}`, 'Teste', 'Teste123', 'Teste123')
    signUpPage.signUpSubmitDisabled()
  })

  it('Sign Up - Fail - Empty Username', () => {
    cy.visit('/signin')
    loginPage.signUpButtonClick()
    signUpPage.fillAllInformations('Nome Teste', 'Sobrenome Teste', `{backspace}`, 'Teste123', 'Teste123')
    signUpPage.signUpSubmitDisabled()
  })

  it('Sign Up - Fail - Empty Password', () => {
    cy.visit('/signin')
    loginPage.signUpButtonClick()
    signUpPage.fillAllInformations('Nome Teste', 'Sobrenome Teste', 'Teste', `{backspace}`, 'Teste123')
    signUpPage.signUpSubmitDisabled()
  })

  it('Sign Up - Fail - Empty Confirm Password', () => {
    cy.visit('/signin')
    loginPage.signUpButtonClick()
    signUpPage.fillAllInformations('Nome Teste', 'Sobrenome Teste', 'Teste', 'Teste123', `{backspace}`)
    signUpPage.signUpSubmitDisabled()
  })

  it('Sign Up - Fail - Different Passwords', () => {
    cy.visit('/signin')
    loginPage.signUpButtonClick()
    signUpPage.fillAllInformations('Nome Teste', 'Sobrenome Teste', 'Teste', 'Teste123', 'Teste1234')
    signUpPage.signUpSubmitDisabled()
  })
})