const CART_OPERATIONS = [
  'customerCart',
  'createGuestCart',
  'addProductsToCart',
  'addSimpleProductsToCart',
  'addConfigurableProductsToCart',
];

const errorKind = (error) => {
  const message = error?.message || '';
  if (/guest.*(?:authenticated|logged.?in)|createGuestCart.*anonymous/i.test(message)) {
    return 'guest-cart-not-allowed';
  }
  const category = error?.extensions?.category || error?.extensions?.code || error?.code;
  if (/^(graphql-authorization|FORBIDDEN)$/.test(category)) return 'authorization';
  if (/^(graphql-authentication|UNAUTHENTICATED)$/.test(category)) return 'authentication';
  if (/^(graphql-input|BAD_USER_INPUT)$/.test(category)) return 'input';
  return 'other';
};

const createCartDiagnostics = ({ delayMs = 0, now = Date.now } = {}) => {
  if (!Number.isFinite(delayMs) || delayMs < 0 || delayMs > 20000) {
    throw new Error('cartCustomerDelayMs must be between 0 and 20000.');
  }

  const startedAt = now();
  const events = [];
  let navigation = 0;
  let requestId = 0;
  let customerCartReady = false;
  let awaitingProductCart = false;
  const record = (event) => events.push({ timeMs: now() - startedAt, ...event });

  return {
    events,
    get customerCartReady() {
      return customerCartReady;
    },
    beginProductNavigation() {
      navigation += 1;
      customerCartReady = false;
      awaitingProductCart = true;
      record({ event: 'product-navigation', delayMs });
    },
    recordAddToCartClick() {
      record({ event: 'add-to-cart-click', customerCartReady });
    },
    intercept(req) {
      const bodies = Array.isArray(req.body) ? req.body : [req.body];
      const queries = bodies.map((body) => (
        typeof body?.query === 'string' ? body.query.replace(/#[^\n]*/g, '') : ''
      ));
      const operations = [...new Set(queries.flatMap((query) => (
        CART_OPERATIONS.filter((operation) => new RegExp(`\\b${operation}\\b`).test(query))
      )))];
      if (!operations.length) return;
      const customerCartFields = queries.map((query) => (
        query.match(/\b(\w+)\s*:\s*customerCart\b/)?.[1] || 'customerCart'
      ));

      requestId += 1;
      const id = requestId;
      const requestNavigation = navigation;
      const requestedAt = now();
      const isProductCartLoad = awaitingProductCart && operations.includes('customerCart');
      if (isProductCartLoad) awaitingProductCart = false;
      record({ event: 'request', id, operations });

      req.on('before:response', (res) => {
        if (isProductCartLoad && delayMs) res.setDelay(delayMs);
      });
      req.on('after:response', (res) => {
        const responses = Array.isArray(res.body) ? res.body : [res.body];
        const graphqlErrors = responses.flatMap((body) => (body?.errors || []).map(errorKind));
        const userErrors = responses.flatMap((body) => Object.values(body?.data || {})
          .flatMap((data) => (data?.user_errors || []).map(errorKind)));
        const hasCustomerCart = responses.some((body, index) => {
          const cart = body?.data?.[customerCartFields[index]];
          return typeof cart?.id === 'string' && cart.id.length > 0;
        });
        if (isProductCartLoad && requestNavigation === navigation) {
          customerCartReady = res.statusCode === 200 && !graphqlErrors.length && hasCustomerCart;
        }
        record({
          event: 'response',
          id,
          operations,
          statusCode: res.statusCode,
          durationMs: now() - requestedAt,
          graphqlErrors,
          userErrors,
          ...(operations.includes('customerCart') ? { cartResolved: hasCustomerCart } : {}),
        });
      });
    },
  };
};

module.exports = { createCartDiagnostics };
