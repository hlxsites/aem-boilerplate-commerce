const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createCartDiagnostics } = require('../src/support/cartDiagnostics');

const request = (body) => {
  const handlers = {};
  return {
    body,
    on(event, handler) {
      handlers[event] = handler;
    },
    receive(body, statusCode = 200) {
      const response = { body, statusCode, setDelay(ms) { this.delay = ms; } };
      handlers['before:response']?.(response);
      return {
        response,
        deliver: () => handlers['after:response']?.(response),
      };
    },
  };
};

const customerCart = () => request({ query: 'query { customerCart { id } }' });
const customerCartResponse = { data: { customerCart: { id: 'private-cart-id' } } };

test('waits for delivery of a fresh customer cart, not a previous page response', () => {
  let time = 0;
  const diagnostics = createCartDiagnostics({ delayMs: 5000, now: () => time });
  const oldRequest = customerCart();
  diagnostics.intercept(oldRequest);
  diagnostics.beginProductNavigation();
  const freshRequest = customerCart();
  diagnostics.intercept(freshRequest);
  oldRequest.receive(customerCartResponse).deliver();
  assert.equal(diagnostics.customerCartReady, false);

  const pending = freshRequest.receive(customerCartResponse);
  assert.equal(pending.response.delay, 5000);
  assert.equal(diagnostics.customerCartReady, false);
  time = 5000;
  pending.deliver();
  diagnostics.recordAddToCartClick();
  assert.equal(diagnostics.customerCartReady, true);
  assert.deepEqual(diagnostics.events.at(-1), {
    timeMs: 5000,
    event: 'add-to-cart-click',
    customerCartReady: true,
  });
  assert.equal(diagnostics.events.at(-2).durationMs, 5000);
  diagnostics.beginProductNavigation();
  assert.equal(diagnostics.customerCartReady, false);
});

test('records an early click and rejected guest-cart fallback without leaking payloads', () => {
  const diagnostics = createCartDiagnostics();
  diagnostics.beginProductNavigation();
  diagnostics.recordAddToCartClick();
  const req = request({
    query: 'mutation { createGuestCart { cart { id } } }',
    variables: { email: 'private@example.com', token: 'private-token' },
  });
  req.headers = { authorization: 'Bearer private-token' };
  diagnostics.intercept(req);
  req.receive({
    errors: [{
      message: 'createGuestCart is only available to anonymous users: private@example.com',
      extensions: { category: 'graphql-authorization', private: 'private-token' },
    }],
  }).deliver();
  assert.equal(diagnostics.events[1].customerCartReady, false);
  assert.deepEqual(diagnostics.events.at(-1).graphqlErrors, ['guest-cart-not-allowed']);
  const trace = JSON.stringify(diagnostics.events);
  assert.doesNotMatch(trace, /private|Bearer|variables|authorization|query/);
});

test('does not mark failed, partial, or missing customer-cart responses ready', () => {
  [
    { body: customerCartResponse, status: 500 },
    { body: { ...customerCartResponse, errors: [{ message: 'private error' }] }, status: 200 },
    { body: { data: { customerCart: null } }, status: 200 },
    { body: 'Bad gateway', status: 502 },
  ].forEach(({ body, status }) => {
    const diagnostics = createCartDiagnostics();
    diagnostics.beginProductNavigation();
    const req = customerCart();
    diagnostics.intercept(req);
    req.receive(body, status).deliver();
    assert.equal(diagnostics.customerCartReady, false);
  });
});

test('limits the artificial delay to the product navigation customer-cart load', () => {
  const diagnostics = createCartDiagnostics({ delayMs: 5000 });
  const initial = customerCart();
  diagnostics.intercept(initial);
  assert.equal(initial.receive(customerCartResponse).response.delay, undefined);
  diagnostics.beginProductNavigation();
  const product = customerCart();
  diagnostics.intercept(product);
  product.receive(customerCartResponse).deliver();
  const checkout = customerCart();
  diagnostics.intercept(checkout);
  const pending = checkout.receive(customerCartResponse);
  assert.equal(pending.response.delay, undefined);
  pending.deliver();
  assert.equal(diagnostics.customerCartReady, true);
});

test('recognizes the dropin customer-cart field alias without retaining the cart ID', () => {
  const diagnostics = createCartDiagnostics();
  diagnostics.beginProductNavigation();
  const req = request({ query: 'query getCustomerCart { cart: customerCart { id } }' });
  diagnostics.intercept(req);
  req.receive({ data: { cart: { id: 'private-cart-id' } } }).deliver();
  assert.equal(diagnostics.customerCartReady, true);
  assert.equal(diagnostics.events.at(-1).cartResolved, true);
  assert.doesNotMatch(JSON.stringify(diagnostics.events), /private-cart-id/);
});

test('captures batched cart operations and mutation user errors without recording unrelated requests', () => {
  const diagnostics = createCartDiagnostics();
  const unrelated = request({ query: 'query { products { items { sku } } }' });
  diagnostics.intercept(unrelated);
  unrelated.receive({}).deliver();
  assert.equal(diagnostics.events.length, 0);

  const req = request([
    { query: 'query { customerCart { id } }' },
    { query: 'mutation { addProductsToCart { user_errors { code message } } }' },
  ]);
  diagnostics.intercept(req);
  req.receive([
    customerCartResponse,
    { data: { addProductsToCart: { user_errors: [{ code: 'private-code', message: 'private' }] } } },
  ]).deliver();
  assert.deepEqual(diagnostics.events[0].operations, ['customerCart', 'addProductsToCart']);
  assert.deepEqual(diagnostics.events[1].userErrors, ['other']);
  assert.equal(diagnostics.customerCartReady, false);
  assert.doesNotMatch(JSON.stringify(diagnostics.events), /private/);
});

test('rejects invalid diagnostic delays', () => {
  [-1, 20001, Infinity, NaN].forEach((delayMs) => {
    assert.throws(() => createCartDiagnostics({ delayMs }), /cartCustomerDelayMs/);
  });
});
