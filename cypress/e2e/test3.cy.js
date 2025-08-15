// describe('Amazon Cart Click Test', () => {
  
//   it('Clicks on the cart icon', () => {
//     // Visit Amazon India homepage
//     cy.visit('https://www.amazon.in')

//     // Click on the cart icon
//     cy.get('#nav-cart').click()

//     // Optional: verify if we are on the cart page
//     cy.url().should('include', 'https://www.amazon.in/gp/cart/view.html?ref_=nav_cart')
//   })

// })

// describe('Amazon Cart Count Test', () => {
  
//   it('Gets the cart count', () => {
//     // Visit Amazon India homepage
//     cy.visit('https://www.amazon.in')

//     // Get the cart count text
//     cy.get('#nav-cart-count')
//       .invoke('text') // Get the text content
//       .then((count) => {
//         cy.log('Cart count is: ' + count) // Log in Cypress runner
//         expect(Number(count)).to.be.a('number') // Validate it’s a number
//       })
//   })

// })


describe('Amazon Search Test', () => {
  
  it('Searches for a shirt', () => {
    // Step 1: Visit Amazon India
    cy.visit('https://www.amazon.in')

    // Step 2: Type 'shirt' into the search box
    cy.get('#twotabsearchtextbox') // Amazon's search input box
      .type('shirt')

    // Step 3: Click the search button
    cy.get('#nav-search-submit-button', { timeout : 10000})
    .should('be.visible') // Search submit button
    .click()

    // Step 4: Verify search results contain 'shirt'
    cy.get('span.a-color-state.a-text-bold')
      .should('contain.text', 'shirt')
  })

})


