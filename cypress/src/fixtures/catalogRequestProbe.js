/* Copyright 2026 Adobe. All rights reserved. */
import * as pdp from '@dropins/storefront-pdp/api.js';
import * as graphQl from '@dropins/tools/fetch-graphql.js';

const mode = typeof graphQl.configureCatalogViewRecovery === 'function' ? 'boilerplate' : 'sdk';
if (mode === 'sdk' && typeof graphQl.FetchGraphQL.prototype.addRequestHook !== 'function') {
  throw new Error('The SDK recovery companion build is missing.');
}
window.catalogRequestProbe = {
  mode,
  request(
    query = 'query CatalogRecoveryProbe($skus: [String]) { products(skus: $skus) { sku } }',
    method = 'GET',
  ) {
    const options = { method, variables: { skus: ['probe'] } };
    const request = pdp.fetchGraphQl(query, options);
    options.variables.skus[0] = 'changed-after-call';
    options.method = method === 'GET' ? 'POST' : 'GET';
    return request;
  },
};
