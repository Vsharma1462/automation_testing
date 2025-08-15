// cypress/e2e/login.cy.js



describe('Login Tests', () => {
  
  it('Login with valid data', () => {
    cy.visit('https://automationexercise.com/login');

    cy.get('input[name="email"]').first().type('vs1462360@gmail.com');
    cy.get('input[name="password"]').type('Vs1462360@');
    cy.xpath('//*[@id="form"]/div/div/div[1]/div/form/button').click();

    cy.contains('Logout').should('be.visible');
    cy.log('Valid login successful');
  });

  it('Login with invalid data', () => {
  cy.visit('https://automationexercise.com/login');

  cy.get('input[name="email"]').first().type('vikash@gmail');
  cy.get('input[name="password"]').type('12345');
  cy.xpath('//*[@id="form"]/div/div/div[1]/div/form/button').click();

  cy.contains('Your email or password is incorrect!').should('be.visible');
  cy.log('Invalid login error message shown');
  });

});




describe('Signup Test', () => {

  beforeEach(() => {
    cy.visit('https://automationexercise.com/login');
  });

  it('Signup with valid data', () => {
    cy.get('#form form[action="/signup"] input[name="name"]').type('Vikash Sharma');
    cy.get('#form form[action="/signup"] input[name="email"]').type('vikash_' + Date.now() + '@test.com');
    cy.get('#form form[action="/signup"] button[type="submit"]').click();

    // Expect the page to contain "Enter Account Information"
    cy.contains('Enter Account Information').should('be.visible');
  });

  
  
  it('Signup with existing email', () => {
    cy.get('#form form[action="/signup"] input[name="name"]').type('Vikash Sharma');
    cy.get('#form form[action="/signup"] input[name="email"]').type('vs1462360@gmail.com');
    cy.get('#form form[action="/signup"] button[type="submit"]').click();

    // Expect error message
    cy.contains('Email Address already exist!').should('be.visible');
  });

  
  
  it('Signup with empty fields', () => {
    cy.get('#form form[action="/signup"] button[type="submit"]').click();

    // Cypress will validate the browser's HTML5 validation
    cy.get('#form form[action="/signup"] input[name="name"]')
      .then(($input) => {
        expect($input[0].validationMessage).to.not.be.empty;
      });
  });

});
