import { cleanupTestCompany } from '../../support/b2bCompanyAPICalls';

// Quotes are disabled at company level ("Allow Quote" = No).
describe('Verify B2B quotes are hidden when Allow Quote is disabled', { tags: '@skipAco' }, () => {
  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.intercept('**/graphql').as('defaultGraphQL');
  });

  after(() => {
    cy.then(async () => {
      try {
        await cleanupTestCompany();
        cy.logToTerminal('✅ Test data cleanup completed');
      } catch (error) {
        cy.logToTerminal(`⚠️ Cleanup failed: ${error.message}`);
      }
    });
  });

  it('Verify quote entry points are hidden and pages are restricted', { tags: '@B2BSaas' }, () => {
    cy.logToTerminal('========= Step 1: Create a company with quotes disabled =========');
    cy.setupCompanyWithAdmin({
      extensionAttributes: { quote_config: { is_quote_enabled: false } },
    });

    cy.logToTerminal('========= Step 2: Login as company admin =========');
    cy.loginAsCompanyAdmin();

    cy.logToTerminal('========= Step 3: Quote links are hidden in the account menu =========');
    cy.visit('/customer/account');
    cy.get('.commerce-account-nav__item__title', { timeout: 20000 }).should('have.length.gt', 0);
    cy.get('.commerce-account-nav__item__title').each(($el) => {
      expect($el.text().trim()).not.to.match(/quote/i);
    });

    cy.logToTerminal('========= Step 4: Add a product to the cart =========');
    cy.visit('/products/youth-tee/adb150');
    cy.get('.product-details__buttons__add-to-cart button').should('be.visible').click();

    cy.logToTerminal('========= Step 5: Request a Quote is not available in the cart =========');
    cy.visit('/cart');
    // Anchor on the cart content so the absence check is not satisfied by an unloaded page
    cy.get('.commerce-cart-wrapper', { timeout: 20000 }).should('contain', 'Youth tee');
    cy.get('.cart__request-quote-button').should('not.exist');
    cy.contains('Request a Quote').should('not.exist');

    cy.logToTerminal('========= Step 6: Quotes page is restricted =========');
    cy.visit('/customer/negotiable-quote');
    cy.get('.dropin-in-line-alert', { timeout: 20000 })
      .should('contain', 'Access Restricted')
      .and('contain', 'Quotes are not enabled for your company');

    cy.logToTerminal('========= Step 7: Quote templates page is restricted =========');
    cy.visit('/customer/negotiable-quote-template');
    cy.get('.dropin-in-line-alert', { timeout: 20000 })
      .should('contain', 'Access Restricted')
      .and('contain', 'Quote templates are not enabled for your company');
  });
});
