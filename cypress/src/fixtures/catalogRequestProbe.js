/* Copyright 2026 Adobe. All rights reserved. */
import * as pdp from '@dropins/storefront-pdp/api.js';
import { FetchGraphQL } from '@dropins/tools/fetch-graphql.js';

window.catalogRequestProbe = {
  mode: typeof FetchGraphQL.prototype.addRequestHook === 'function'
    ? 'sdk'
    : 'boilerplate',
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
