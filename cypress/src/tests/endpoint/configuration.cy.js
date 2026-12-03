const origin = 'http://127.0.0.1:3100';

function configure(change) {
  cy.intercept('GET', '/config.json', (request) => {
    request.continue((response) => {
      change(response.body);
      response.send(response.body);
    });
  });
}

function commerce() {
  return cy.window().then((win) => win.Function('return import("/scripts/commerce.js")')());
}

describe('Explicit storefront endpoint configuration', () => {
  beforeEach(() => {
    cy.request('DELETE', '/__fixture__/requests');
  });

  it('initializes the actual storefront with separately routed endpoints', () => {
    cy.visit('/');
    cy.get('body.appear').should('exist');
    cy.get('header nav').should('be.visible');
    commerce().then(async (api) => {
      expect(api.CORE_FETCH_GRAPHQL.getConfig().endpoint).to.equal(`${origin}/__fixture__/core`);
      expect(String(await api.commerceEndpointWithQueryParams())).to.match(/\/__fixture__\/catalog\?cb=/);
      const response = await api.CS_FETCH_GRAPHQL.fetchGraphQl('{ attributeMetadata { sortable { attribute } } }');
      expect(response.data.attributeMetadata.sortable).to.deep.equal([]);
    });
    cy.request('/__fixture__/requests').then(({ body }) => {
      expect(body.some((request) => request.path.endsWith('/catalog'))).to.equal(true);
      expect(body.filter((request) => /\bstoreConfig\b/.test(request.query)).every((request) => request.path.endsWith('/core'))).to.equal(true);
    });
  });

  it('supports ACCS with the same explicitly configured address for both roles', () => {
    configure((config) => {
      config.public.default['commerce-catalog-endpoint'] = `${origin}/__fixture__/shared`;
      config.public.default['commerce-core-endpoint'] = `${origin}/__fixture__/shared`;
    });
    cy.visit('/');
    cy.get('header nav').should('be.visible');
    commerce().then(async (api) => {
      expect(api.CORE_FETCH_GRAPHQL.getConfig().endpoint).to.equal(`${origin}/__fixture__/shared`);
      expect((await api.commerceEndpointWithQueryParams()).pathname).to.equal('/__fixture__/shared');
    });
  });

  for (const [name, change] of [
    ['missing core', (scope) => { delete scope['commerce-core-endpoint']; }],
    ['empty core', (scope) => { scope['commerce-core-endpoint'] = ''; }],
    ['missing catalog', (scope) => { delete scope['commerce-catalog-endpoint']; }],
    ['legacy catalog key', (scope) => {
      scope['commerce-endpoint'] = scope['commerce-catalog-endpoint'];
      delete scope['commerce-catalog-endpoint'];
    }],
    ['malformed core', (scope) => { scope['commerce-core-endpoint'] = '/graphql'; }],
  ]) {
    it(`rejects ${name} without sending a core request or using a default URL`, () => {
      configure((config) => change(config.public.default));
      cy.intercept('GET', '/418.html', {
        statusCode: 200,
        headers: { 'content-type': 'text/html' },
        body: '<html><head></head><body><h1>Configuration unavailable</h1></body></html>',
      });
      cy.visit('/');
      cy.contains('Configuration unavailable').should('be.visible');
      cy.request('/__fixture__/requests').its('body').should('deep.equal', []);
    });
  }

  it('revalidates cached configuration from before the endpoint schema change', () => {
    cy.intercept('GET', '/config.json').as('configuration');
    cy.visit('/', {
      onBeforeLoad(win) {
        win.sessionStorage.setItem('config', JSON.stringify({
          ':expiry': Math.round(Date.now() / 1000) + 3600,
          public: { default: { 'commerce-endpoint': 'https://obsolete.invalid/graphql' } },
        }));
      },
    });
    cy.wait('@configuration');
    cy.get('header nav').should('be.visible');
    cy.window().then((win) => {
      const config = JSON.parse(win.sessionStorage.getItem('config'));
      expect(config[':version']).to.equal(2);
      expect(config.public.default['commerce-catalog-endpoint']).to.equal(`${origin}/__fixture__/catalog`);
    });
  });
});
