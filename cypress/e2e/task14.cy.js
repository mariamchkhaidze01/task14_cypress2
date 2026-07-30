describe('logIn', () => {

  beforeEach(() => {
    cy.visit('https://automationteststore.com/')

    cy.logIn("mariam8m", "Zaxscd123")
  })

  // // მომხმარებლის დეტალების შეცვლა - 
  it("edit customers details", () => {
    cy.contains("Edit account details").click({ force: true })
    cy.get('[name="lastname"]').clear().type("chkh")
    cy.contains("Continue").click()

    //   // შეამოწმეთ რომ შენახვის შემდეგ ცვლილებები აისახა.
    cy.get('.alert').should('be.visible')
  })

  // არსებული მისამართის შეცვლა ან ახალი მისამართის დამატება

  it("change or add address", () => {

    cy.contains("Manage Address Book").click({ force: true })
    cy.contains("New Address").click({ force: true })
    cy.get('[name="firstname"]').type("Mar")
    cy.get('[name="lastname"]').type("chkh")
    cy.get('[name="address_1"]').type("nuts")
    cy.get('[name="country_id"]').select("Georgia")
    cy.get('[name="city"]').type("Tbilisi")
    cy.get('[name="zone_id"]').select("Tbilisi")
    cy.get('[name="postcode"]').type("3500")
    cy.contains("Continue").click()
    cy.get('.alert').should("be.visible")
  })


    // პაროლის შეცვლა
    it("change password", () => {

      cy.contains("Change password").click({ force: true })
      cy.get('[name="current_password"]').type("Zaxscd123")
      cy.get('[name="password"]').type("Zaxscd1234")
      cy.get('[name="confirm"]').type("Zaxscd1234")
      cy.contains("Continue").click()
      cy.get('.alert').should("be.visible")
    })
  })
