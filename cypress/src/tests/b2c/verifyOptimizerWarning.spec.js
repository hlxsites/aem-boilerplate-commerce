describe('Optimizer developer configuration warning', () => {
  const endpoint = 'https://catalog.example/graphql';

  function initialize(config, prerendering = false) {
    cy.intercept('GET', '**/config.json', { public: { default: config } });
    cy.visit('/optimizer-warning-test');
    return cy.window().then((win) => {
      if (prerendering) {
        Object.defineProperty(win.document, 'prerendering', { value: true });
      }
      return win.eval('import("/scripts/commerce.js")');
    })
      .then(async (commerce) => {
        await commerce.initializeCommerce();
        return commerce;
      });
  }

  beforeEach(() => {
    // Isolate configuration initialization from unrelated drop-in startup and live data.
    cy.intercept('GET', '**/optimizer-warning-test', {
      headers: { 'content-type': 'text/html' },
      body: '<!doctype html><html><head><link rel="stylesheet" href="/styles/styles.css"><script type="importmap">{"imports":{"@dropins/tools/":"/scripts/__dropins__/tools/"}}</script></head><body class="appear"><main></main></body></html>',
    });
    cy.intercept('GET', '**/scripts/initializers/index.js', {
      headers: { 'content-type': 'text/javascript' },
      body: 'export default async function initializeDropins() {}',
    });
  });

  [true, 'true'].forEach((optimizer) => {
    it(`warns once for optimizer ${JSON.stringify(optimizer)} and explicitly empty core`, () => {
      initialize({
        'commerce-endpoint': endpoint,
        'commerce-core-endpoint': '',
        'adobe-commerce-optimizer': optimizer,
      }).then(async (commerce) => {
        await commerce.initializeCommerce();
        expect(commerce.CORE_FETCH_GRAPHQL.getConfig().endpoint).to.equal(endpoint);
        expect(new URL(commerce.CS_FETCH_GRAPHQL.getConfig().endpoint).origin)
          .to.equal(new URL(endpoint).origin);
        return commerce;
      }).as('commerce');
      cy.get('dialog[open]').should('have.length', 1)
        .and('have.attr', 'aria-label', 'Developer configuration warning');
      cy.get('dialog a').should('have.text', 'Configure')
        .and('have.attr', 'href', 'https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/commerce-configuration/#configuration-sections');
      cy.get('dialog a').should('have.attr', 'title', 'Storefront Configuration')
        .and('have.attr', 'target', '_blank');
      cy.get('dialog .close-button').click();
      cy.get('dialog').should('not.exist');
      cy.get('@commerce').then((commerce) => commerce.initializeCommerce());
      cy.get('dialog').should('not.exist');
    });
  });

  it('defers the warning until prerender activation and registers it only once', () => {
    initialize({
      'commerce-endpoint': endpoint,
      'commerce-core-endpoint': '',
      'adobe-commerce-optimizer': true,
    }, true).then((commerce) => commerce.initializeCommerce());
    cy.get('dialog').should('not.exist');
    cy.window().then((win) => {
      win.document.dispatchEvent(new win.Event('prerenderingchange'));
      win.document.dispatchEvent(new win.Event('prerenderingchange'));
    });
    cy.get('dialog[open]').should('have.length', 1);
  });

  [
    { name: 'shared ACCS/optimizer endpoint', optimizer: true },
    { name: 'explicit core endpoint', optimizer: true, core: 'https://core.example/graphql' },
    { name: 'ACCS without optimizer', optimizer: false, core: '' },
    { name: 'string false optimizer', optimizer: 'false', core: '' },
    { name: 'PaaS with separate endpoints', core: 'https://core.example/graphql' },
  ].forEach(({ name, optimizer, core }) => {
    it(`does not warn for ${name}`, () => {
      const config = { 'commerce-endpoint': endpoint };
      if (core !== undefined) config['commerce-core-endpoint'] = core;
      if (optimizer !== undefined) config['adobe-commerce-optimizer'] = optimizer;
      initialize(config).then((commerce) => {
        expect(commerce.CORE_FETCH_GRAPHQL.getConfig().endpoint).to.equal(core || endpoint);
      });
      cy.get('dialog').should('not.exist');
    });
  });
});
