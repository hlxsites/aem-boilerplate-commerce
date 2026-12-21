describe('Header Navigation', () => {
  const dropButton = () => cy.get('.nav-drop > button').first();
  const submenu = () => cy.get('.nav-drop').first().find('.submenu-wrapper');

  it('opens desktop menus with hover and native button keyboard controls', () => {
    cy.viewport(1280, 800);
    cy.visit('/');

    cy.get('#nav').should('not.have.attr', 'aria-expanded');

    cy.get('.nav-drop').first().trigger('mouseenter');
    dropButton().should('have.attr', 'aria-expanded', 'true');
    submenu().should('be.visible');
    cy.get('header .overlay').should('have.class', 'show');

    // A pointer click on a hover-opened dropdown keeps it open
    dropButton().click();
    dropButton().should('have.attr', 'aria-expanded', 'true');

    dropButton().focus().type('{esc}');
    dropButton()
      .should('have.attr', 'aria-expanded', 'false')
      .and('be.focused');
    cy.get('header .overlay').should('not.have.class', 'show');

    // Keyboard activation toggles the dropdown and its overlay
    dropButton().focus().type('{enter}');
    dropButton().should('have.attr', 'aria-expanded', 'true');
    submenu().should('be.visible');
    cy.get('header .overlay').should('have.class', 'show');
    dropButton().type('{enter}');
    dropButton().should('have.attr', 'aria-expanded', 'false');
    submenu().should('not.be.visible');
    cy.get('header .overlay').should('not.have.class', 'show');
  });

  it('preserves the mobile drawer, submenu, and back navigation', () => {
    cy.viewport(375, 812);
    cy.visit('/');

    cy.get('.nav-hamburger button').click();
    cy.get('#nav').should('have.attr', 'aria-expanded', 'true');
    cy.get('.nav-wrapper').should('have.css', 'width', '320px');
    cy.get('header .overlay').should('have.class', 'show');
    cy.get('body').should('have.css', 'overflow-y', 'hidden');
    cy.get('.nav-drop > button').each(($button) => {
      cy.wrap($button).should('have.attr', 'aria-expanded', 'false');
    });

    cy.get('.nav-drop').first().click('right');
    dropButton().should('have.attr', 'aria-expanded', 'true');
    submenu().should('be.visible');
    dropButton().should('not.be.visible');
    cy.get('.nav-drop > button').eq(1).should('not.be.visible');

    submenu().find('.back-link').should('be.focused').click();
    dropButton()
      .should('have.attr', 'aria-expanded', 'false')
      .and('be.focused');
    submenu().should('not.be.visible');
    cy.get('#nav').should('have.attr', 'aria-expanded', 'true');

    cy.get('.nav-drop > button').eq(1).should('be.visible').focus().type(' ');
    cy.get('.nav-drop > button[aria-expanded="true"]').should('have.length', 1);
    cy.focused().should('have.class', 'back-link').type('{esc}');
    cy.get('#nav').should('have.attr', 'aria-expanded', 'false');
    cy.get('header .overlay').should('not.have.class', 'show');
    cy.get('.nav-wrapper').should('not.have.class', 'active');
    cy.get('.nav-hamburger button').should('be.focused');
    cy.get('body').should('not.have.css', 'overflow-y', 'hidden');
  });
});
