// Quotes are disabled at company level ("Allow Quote" = No).
describe('Verify B2B quotes are hidden when Allow Quote is disabled', { tags: '@skipAco' }, () => {
  before(() => {
    cy.logToTerminal('🚀 B2B Allow Quote disabled test suite started');
    cy.setupCompanyWithAdmin({
      extensionAttributes: { quote_config: { is_quote_enabled: false } },
    });
  });

  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.intercept('**/graphql').as('defaultGraphQL');
  });

  it('Verify quote entry points are hidden and pages are restricted', { tags: '@B2BSaas' }, () => {
    cy.logToTerminal('========= Step 1: Login as company admin =========');
    cy.loginAsCompanyAdmin();

    cy.logToTerminal('========= Step 2: Add a product to the cart =========');
    cy.visit('/products/youth-tee/adb150');
    cy.get('.product-details__buttons__add-to-cart button').should('be.visible').click();
    cy.wait(2000);

    cy.logToTerminal('========= Step 3: Request a Quote is not available in the cart =========');
    cy.visit('/cart');
    // Anchor on the cart content so the absence check is not satisfied by an unloaded page
    cy.get('.commerce-cart-wrapper', { timeout: 20000 }).should('contain', 'Youth tee');
    cy.get('.cart__request-quote-button').should('not.exist');
    cy.contains('Request a Quote').should('not.exist');

    cy.logToTerminal('========= Step 4: Quotes page is restricted =========');
    cy.visit('/customer/negotiable-quote');
    cy.get('.dropin-in-line-alert', { timeout: 20000 })
      .should('contain', 'Access Restricted')
      .and('contain', 'Quotes are not enabled for your company');

    cy.logToTerminal('========= Step 5: Quote templates page is restricted =========');
    cy.visit('/customer/negotiable-quote-template');
    cy.get('.dropin-in-line-alert', { timeout: 20000 })
      .should('contain', 'Access Restricted')
      .and('contain', 'Quote templates are not enabled for your company');
  });
});
