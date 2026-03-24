describe('Luxury Store E-Commerce', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000')
  })

  it('displays the product listing grid', () => {
    cy.contains('Luxury Store').should('be.visible')
    cy.get('div').contains('$').should('have.length.greaterThan', 0)
  })

  it('filters by category', () => {
    cy.get('select').select('electronics')
    // Wait for API call
    cy.wait(1000)
    cy.get('div').contains('$').should('have.length.greaterThan', 0)
  })

  it('navigates to product details and adds to cart', () => {
    cy.get('div').contains('$').first().click()
    cy.url().should('include', '/product/')
    cy.contains('Add to MyCart').click()
    cy.on('window:alert', (str) => {
      expect(str).to.equal(`Foldsack No. 1 Backpack added to MyCart!`)
    })
    cy.contains('Items in Cart: 1').should('be.visible')
  })

  it('navigates back to home', () => {
    cy.get('div').contains('$').first().click()
    cy.contains('Back to Home').click()
    cy.url().should('eq', 'http://localhost:3000/')
  })
})
