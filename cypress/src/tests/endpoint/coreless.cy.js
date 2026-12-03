const origin = 'http://127.0.0.1:3100';
const controls = '.nav-cart-button, .nav-dropdown-button, .nav-wishlist-button, .product-details__buttons, .product-details__quantity, .product-details__rating, .product-discovery-product-actions, .footer__button--add-to-cart, .footer__button--wishlist-toggle';
const coreQuery = /\b(storeConfig|recaptchaFormConfig|commerceOptimizer|customerCart|createEmptyCart|createGuestCart|addProductsToCart|generateCustomerToken|customer)\b/;

function configure(change = () => {}) {
  cy.intercept('GET', '/config.json', (request) => {
    request.continue((response) => {
      const config = response.body;
      config.public.default['commerce-core-endpoint'] = '';
      config.public.default['adobe-commerce-optimizer'] = true;
      change(config);
      response.send(config);
    });
  });
}
function noCore() {
  cy.get('header nav').should('be.visible');
  cy.get(controls).should('not.exist');
  cy.get('a[href$="/customer/login"], a[href$="/cart"], a[href$="/wishlist"]').should('not.exist');
  cy.request('/__fixture__/requests').then(({ body }) => {
    const unsupported = body.filter((request) => request.path.endsWith('/core') || request.path === '/graphql' || coreQuery.test(request.query));
    expect(unsupported, 'core operations, including background reads').to.deep.equal([]);
  });
}

// Enumerated independently of the suppression registry: every existing core block
// must be safe even when reached directly, including renderer-only blocks.
const coreBlocks = [
  'commerce-account-header', 'commerce-account-sidebar', 'commerce-addresses',
  'commerce-cart', 'commerce-checkout', 'commerce-checkout-success',
  'commerce-confirm-account', 'commerce-create-account', 'commerce-create-password',
  'commerce-create-return', 'commerce-customer-details', 'commerce-customer-information',
  'commerce-forgot-password', 'commerce-gift-options', 'commerce-login', 'commerce-mini-cart',
  'commerce-order-comments', 'commerce-order-cost-summary', 'commerce-order-header',
  'commerce-order-product-list', 'commerce-order-returns', 'commerce-order-status',
  'commerce-orders-list', 'commerce-return-header', 'commerce-returns-list',
  'commerce-search-order', 'commerce-seller-assisted-buying-activity',
  'commerce-seller-assisted-buying-settings', 'commerce-shipping-status', 'commerce-wishlist',
  'commerce-customer-reviews', 'commerce-invoice-details', 'commerce-order-invoices',
  'product-reviews',
];

describe('Catalog-only storefront', () => {
  beforeEach(() => {
    cy.request('DELETE', '/__fixture__/requests');
  });

  for (const [name, value] of [['empty', ''], ['missing', undefined], ['whitespace', '   ']]) {
    it(`renders product details with ${name} core and no purchase controls or requests`, () => {
      configure((config) => {
        if (value === undefined) delete config.public.default['commerce-core-endpoint'];
        else config.public.default['commerce-core-endpoint'] = value;
      });
      cy.visit('/products/fixture-product/TEST');
      cy.contains('.product-details__header', 'Fixture Product').should('be.visible');
      cy.get('.product-details__gallery img').should('exist');
      cy.contains('.product-details__description', 'Fixture description').should('exist');
      noCore();
    });
  }

  it('keeps search, product links and prices without card purchase actions', () => {
    configure();
    cy.visit('/search?q=fixture');
    cy.contains('.search__product-list', 'Fixture Product').should('be.visible');
    cy.get('.search__product-list a[href*="/products/"]').should('exist');
    noCore();
    cy.get('.nav-search-button').click();
    cy.get('.nav-search-panel input').type('fixture');
    cy.contains('.search-bar-result', 'Fixture Product').should('be.visible');
    noCore();
  });

  it('keeps catalog-backed recommendations without cart or wishlist actions', () => {
    configure();
    cy.visit('/recommendations');
    cy.contains('main .product-recommendations', 'Fixture Product').should('be.visible');
    noCore();
  });

  for (const name of coreBlocks) {
    it(`omits directly authored ${name} before its module initializes`, () => {
      configure();
      cy.visit(`/blocks/${name}`);
      cy.contains('This feature is not available on this storefront.').should('be.visible');
      cy.get(`.${name}`).should('not.exist');
      cy.get('main input, main button, main select, main form').should('not.exist');
      noCore();
    });
  }

  for (const path of ['/cart', '/checkout', '/wishlist', '/customer/login', '/customer/account', '/order-details', '/return-details']) {
    it(`handles direct ${path} navigation without unsupported UI`, () => {
      configure();
      cy.visit(path);
      cy.contains('This feature is not available on this storefront.').should('be.visible');
      noCore();
    });
  }

  it('applies the same policy to core blocks loaded inside fragments', () => {
    configure();
    cy.visit('/fragment-page');
    cy.contains('This feature is not available on this storefront.').should('be.visible');
    cy.get('.commerce-login, .commerce-cart, main input, main button').should('not.exist');
    noCore();
  });

  it('does not restore core from stale auth, cart or seller-assisted state on mobile', () => {
    configure();
    cy.viewport(390, 844);
    cy.visit('/products/fixture-product/TEST', {
      onBeforeLoad(win) {
        win.document.cookie = 'auth_dropin_user_token=stale; path=/';
        win.document.cookie = 'auth_dropin_admin_session=stale; path=/';
        win.document.cookie = 'DROPIN__CART__CART-ID=stale; path=/';
        win.sessionStorage.setItem('DROPINS_CART_ID', 'stale');
        win.localStorage.setItem('DROPIN__CART__CART__AUTHENTICATED', 'true');
      },
    });
    cy.contains('.product-details__header', 'Fixture Product').should('be.visible');
    cy.get('.seller-assisted-buying-banner').should('not.exist');
    cy.get('.nav-hamburger button').click();
    noCore();
    cy.document().then((doc) => doc.dispatchEvent(new Event('prerenderingchange')));
    noCore();
  });

  it('honors an explicit empty store override instead of the default core URL', () => {
    configure((config) => {
      config.public.default['commerce-core-endpoint'] = `${origin}/__fixture__/core`;
      config.public['/catalog'] = { 'commerce-core-endpoint': '' };
    });
    cy.visit('/catalog/products/fixture-product/TEST');
    cy.contains('.product-details__header', 'Fixture Product').should('be.visible');
    noCore();
  });

  it('restores core controls after a new configuration is loaded', () => {
    let enabled = false;
    configure((config) => {
      if (enabled) config.public.default['commerce-core-endpoint'] = `${origin}/__fixture__/core`;
    });
    cy.visit('/products/fixture-product/TEST');
    cy.contains('.product-details__header', 'Fixture Product').should('be.visible');
    noCore();
    cy.then(() => { enabled = true; });
    cy.visit('/products/fixture-product/TEST', {
      onBeforeLoad(win) { win.sessionStorage.removeItem('config'); },
    });
    cy.get('.product-details__buttons__add-to-cart button').should('be.visible');
    cy.get('.nav-cart-button, .nav-dropdown-button, .nav-wishlist-button').should('have.length', 3);
    cy.get('.nav-dropdown-button').click();
    cy.get('.nav-auth-menu-panel input[name="email"]').should('be.visible').type('shopper@example.com');
    cy.get('.nav-dropdown-button').click();
    cy.get('.product-details__buttons__add-to-cart button').click();
    cy.get('.nav-cart-button').should('have.attr', 'data-count', '1');
    cy.get('.product-details__alert [role="alert"]').should('not.exist');
    cy.request('/__fixture__/requests').then(({ body }) => {
      expect(body.some((request) => request.path.endsWith('/core') && /\bstoreConfig\b/.test(request.query))).to.equal(true);
      expect(body.some((request) => request.path.endsWith('/core') && /\baddProductsToCart\s*\(/.test(request.query))).to.equal(true);
    });
  });
});
