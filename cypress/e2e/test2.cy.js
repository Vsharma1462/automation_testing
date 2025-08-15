// cypress/e2e/practicePage.cy.js

describe('Test2', () => {

  beforeEach(() => {
    cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
  })

  it('Select radio buttons', () => {
    cy.get('input[value="radio1"]').check().should('be.checked')
    cy.get('input[value="radio2"]').check().should('be.checked')
    cy.get('input[value="radio3"]').check().should('be.checked')
  })

  it('Autocomplete suggestion box', () => {
    cy.get('#autocomplete').type('Ind')
    cy.get('.ui-menu-item div').contains(/India$/).click()
    cy.get('#autocomplete').should('have.value', 'India')
  })

  it('Dropdown selection', () => {
    cy.get('#dropdown-class-example').select('Option2')
      .should('have.value', 'option2')
  })

  it('Select multiple checkboxes', () => {
    cy.get('#checkBoxOption1').check().should('be.checked')
    cy.get('#checkBoxOption2').check().should('be.checked')
    cy.get('#checkBoxOption3').uncheck().should('not.be.checked')
  })

  it('Handle new window/tab link', () => {
    cy.get('#openwindow').invoke('removeAttr', 'target').click()
    cy.url().should('include', 'rahulshettyacademy.com')
    cy.go('back')
  })

  it('Handle alert box', () => {
    cy.get('#name').type('Test User')
    cy.get('#alertbtn').click()
    cy.on('window:alert', (str) => {
      expect(str).to.contain('Test User')
    })
  })

  it('Handle confirm box', () => {
    cy.get('#name').type('Test User')
    cy.get('#confirmbtn').click()
    cy.on('window:confirm', (str) => {
      expect(str).to.contain('Test User')
    })
  })


  it('Show and hide element', () => {
    cy.get('#displayed-text').should('be.visible')
    cy.get('#hide-textbox').click()
    cy.get('#displayed-text').should('not.be.visible')
    cy.get('#show-textbox').click()
    cy.get('#displayed-text').should('be.visible')
  })

})


