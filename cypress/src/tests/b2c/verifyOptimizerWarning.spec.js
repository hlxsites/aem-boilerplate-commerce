describe('Optimizer developer configuration warning', () => {
  const endpoint = 'https://catalog.example/graphql';

  function importWarning() {
    return cy.window().then((win) => win.eval('import("/scripts/commerce-config-warning.js")'));
  }

  function renderPage() {
    cy.window().then((win) => win.eval('import("/scripts/scripts.js")'));
    cy.window().its('optimizerLazyLoaded').should('equal', true);
    return cy.wait('@optimizerWarning').then(() => importWarning());
  }

  function initialize(config, { prerendering = false, render = true } = {}) {
    cy.intercept('GET', '**/config.json', { public: { default: config } });
    cy.visit('/optimizer-warning-test');
    return cy.window().then((win) => {
      if (prerendering) {
        Object.defineProperty(win.document, 'prerendering', { value: true, configurable: true });
      }
      return win.eval('import("/scripts/commerce.js")');
    })
      .then(async (commerce) => {
        await commerce.initializeCommerce();
        return commerce;
      })
      .then((commerce) => (render ? renderPage().then(() => commerce) : commerce));
  }

  beforeEach(() => {
    cy.intercept('GET', '**/scripts/commerce-config-warning.js', (req) => {
      req.on('before:response', (res) => {
        res.headers['cache-control'] = 'no-store';
      });
    }).as('optimizerWarning');
    // Exercise the real page loader; isolate unrelated drop-in, header, footer,
    // and analytics startup.
    cy.intercept('GET', '**/optimizer-warning-test', {
      headers: { 'content-type': 'text/html' },
      body: '<!doctype html><html><head><link rel="stylesheet" href="/styles/styles.css"><script type="importmap">{"imports":{"@dropins/tools/":"/scripts/__dropins__/tools/"}}</script></head><body><header></header><main><div><h1>Test page</h1></div></main><footer></footer></body></html>',
    });
    cy.intercept('GET', '**/scripts/initializers/index.js', {
      headers: { 'content-type': 'text/javascript' },
      body: 'export default async function initializeDropins() {}',
    });
    ['header', 'footer'].forEach((block) => {
      cy.intercept('GET', `**/blocks/${block}/${block}.js`, {
        headers: { 'content-type': 'text/javascript' },
        body: 'export default function decorate() {}',
      });
    });
    cy.intercept('GET', '**/scripts/acdl/adobe-client-data-layer.min.js', {
      headers: { 'content-type': 'text/javascript' },
      body: 'window.optimizerLazyLoaded = true;',
    });
    cy.intercept('GET', '**/scripts/consent-check.js', {
      headers: { 'content-type': 'text/javascript' },
      body: 'export {};',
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
      cy.get('dialog[open]').should('have.length', 1).and('be.visible').and('match', ':modal')
        .and('have.attr', 'role', 'alertdialog');
      cy.get('dialog a').should('have.text', 'Configure')
        .and('have.attr', 'href', 'https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/commerce-configuration/#configuration-sections');
      cy.get('dialog a').should('have.attr', 'title', 'Storefront Configuration')
        .and('have.attr', 'target', '_blank');
      cy.get('dialog .close-button').click();
      cy.get('dialog').should('not.exist');
      cy.get('@commerce').then((commerce) => commerce.initializeCommerce());
      importWarning();
      cy.get('dialog').should('not.exist');
    });
  });

  [[320, 568], [390, 400], [768, 700], [1280, 800]].forEach(([width, height]) => {
    it(`keeps the heading and close control separate at ${width}×${height}`, () => {
      cy.viewport(width, height);
      initialize({
        'commerce-endpoint': endpoint,
        'commerce-core-endpoint': '',
        'adobe-commerce-optimizer': true,
      });
      cy.get('dialog').should('be.visible').and('match', ':modal').should(($dialog) => {
        const dialog = $dialog[0];
        const bounds = dialog.getBoundingClientRect();
        const heading = dialog.querySelector('h2').getBoundingClientRect();
        const close = dialog.querySelector('.close-button').getBoundingClientRect();
        const viewport = dialog.ownerDocument.defaultView;
        expect(heading.right, 'heading ends before the close control').to.be.at.most(close.left);
        expect(close.width, 'close target width').to.be.at.least(44);
        expect(close.height, 'close target height').to.be.at.least(44);
        expect(close.right, 'close control fits horizontally').to.be.at.most(bounds.right);
        expect(close.bottom, 'close control fits vertically').to.be.at.most(viewport.innerHeight);
        expect(bounds.left, 'dialog fits left edge').to.be.at.least(0);
        expect(bounds.right, 'dialog fits right edge').to.be.at.most(viewport.innerWidth);
        expect(dialog.scrollWidth, 'dialog has no horizontal overflow').to.be.at.most(dialog.clientWidth);
      });
      cy.get('dialog a').scrollIntoView().should('be.visible');
      cy.get('dialog .close-button').focus().type('{enter}');
      cy.get('dialog').should('not.exist');
      cy.get('body').should('not.have.class', 'modal-open');
    });
  });

  it('waits for the page to render before opening the warning', () => {
    initialize({
      'commerce-endpoint': endpoint,
      'commerce-core-endpoint': '',
      'adobe-commerce-optimizer': true,
    }, { render: false });
    cy.get('dialog').should('not.exist');
    renderPage();
    cy.get('main .section').should('have.attr', 'data-section-status', 'loaded');
    cy.get('dialog').should('be.visible').and('match', ':modal');
  });

  it('defers the warning until prerender activation and registers it only once', () => {
    initialize({
      'commerce-endpoint': endpoint,
      'commerce-core-endpoint': '',
      'adobe-commerce-optimizer': true,
    }, { prerendering: true }).then(() => importWarning());
    cy.get('dialog').should('not.exist');
    cy.window().then((win) => {
      Object.defineProperty(win.document, 'prerendering', { value: false });
      win.document.dispatchEvent(new win.Event('prerenderingchange'));
      win.document.dispatchEvent(new win.Event('prerenderingchange'));
    });
    cy.get('dialog[open]').should('have.length', 1).and('be.visible').and('match', ':modal');
  });

  it('shows the warning when prerender activation happens before page rendering', () => {
    initialize({
      'commerce-endpoint': endpoint,
      'commerce-core-endpoint': '',
      'adobe-commerce-optimizer': true,
    }, { prerendering: true, render: false });
    cy.window().then((win) => {
      Object.defineProperty(win.document, 'prerendering', { value: false });
      win.document.dispatchEvent(new win.Event('prerenderingchange'));
    });
    renderPage();
    cy.get('dialog[open]').should('have.length', 1).and('be.visible').and('match', ':modal');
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
