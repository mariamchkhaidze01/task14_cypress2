Cypress.Commands.add("logIn",(loginname, password)=>
{
cy.contains("Login or register").click()
cy.get('[name="loginname"]').type(loginname)
cy.get('[name="password"]').type(password)
cy.contains('button', 'Login').click()

})