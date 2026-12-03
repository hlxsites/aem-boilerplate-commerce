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

  for (const absent of ['core', 'catalog', 'both']) {
    for (const value of [undefined, '']) {
      it(`configures ${value === undefined ? 'omitted' : 'empty'} ${absent} endpoints without requiring or substituting a URL`, () => {
        // Feature-startup gating is covered by the stacked core-ui-off change.
        // Isolate this branch's fetch-client configuration boundary, not the SDK startup.
        cy.intercept('GET', '/scripts/initializers/index.js', {
          headers: { 'content-type': 'text/javascript' },
          body: 'export default async function initializeDropins() {}',
        });
        configure((config) => {
          for (const service of ['core', 'catalog']) {
            if (absent !== 'both' && absent !== service) continue;
            const key = `commerce-${service}-endpoint`;
            if (value === undefined) delete config.public.default[key];
            else config.public.default[key] = value;
          }
        });
        cy.visit('/');
        cy.get('body.appear').should('exist');
        commerce().then(async (api) => {
          if (absent === 'core' || absent === 'both') {
            expect(api.CORE_FETCH_GRAPHQL.getConfig().endpoint).to.equal(value);
          }
          if (absent === 'catalog' || absent === 'both') {
            expect(api.CS_FETCH_GRAPHQL.getConfig().endpoint).to.equal(value);
          }
          if (absent === 'core') {
            const response = await api.CS_FETCH_GRAPHQL.fetchGraphQl('{ attributeMetadata { sortable { attribute } } }');
            expect(response.data.attributeMetadata.sortable).to.deep.equal([]);
          }
          if (absent === 'catalog') {
            const response = await api.CORE_FETCH_GRAPHQL.fetchGraphQl('{ storeConfig { store_code } }');
            expect(response.data.storeConfig.store_code).to.equal('default');
          }
        });
      });
    }
  }

  it('does not use the former catalog key when the renamed property is omitted', () => {
    configure((config) => {
      config.public.default['commerce-endpoint'] = `${origin}/__fixture__/catalog`;
      delete config.public.default['commerce-catalog-endpoint'];
    });
    cy.visit('/');
    cy.get('header nav').should('be.visible');
    commerce().then((api) => {
      expect(api.CS_FETCH_GRAPHQL.getConfig().endpoint).to.equal(undefined);
    });
  });
});
