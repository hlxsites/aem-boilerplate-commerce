/* Copyright 2026 Adobe. All rights reserved. */
/* eslint-disable import/export -- Named class intentionally overrides the SDK star export. */
// Bypass this adapter's import-map entry when loading the unchanged SDK.
import { FetchGraphQL as BaseFetchGraphQL } from '../__dropins__/tools/fetch-graphql.js';

export * from '../__dropins__/tools/fetch-graphql.js';

let catalogRoot;
let recovery;

/** Replaces the Catalog root's handler without affecting Core or unregistered clients. */
export function configureCatalogViewRecovery(root, handler) {
  catalogRoot = root;
  recovery = handler;
}

/** Routes only the configured Catalog client and its linked descendants through B2B recovery. */
export class FetchGraphQL extends BaseFetchGraphQL {
  /** Mirrors SDK linking so retargeting a child also changes its recovery owner. */
  setEndpoint(endpoint) {
    const previousEndpoint = this.endpoint;
    const previousParent = this.recoveryParent;
    super.setEndpoint(endpoint);
    this.recoveryParent = endpoint instanceof FetchGraphQL ? endpoint : undefined;
    if (!this.catalogEndpointScope
      || this.endpoint !== previousEndpoint || this.recoveryParent !== previousParent) {
      this.catalogEndpointScope?.abort(new Error('The Catalog request endpoint changed.'));
      this.catalogEndpointScope = new AbortController();
    }
  }

  /** Follows only linked descendants of the registered Catalog root. */
  get catalogViewRecovery() {
    return this === catalogRoot ? recovery : this.recoveryParent?.catalogViewRecovery;
  }

  /** SDK collects synchronously, so concurrent attempts retain their own final hook. */
  _collectBeforeHooks() {
    const hooks = super._collectBeforeHooks();
    return this.catalogPrepare ? [...hooks, this.catalogPrepare] : hooks;
  }

  /** Retains the SDK transport while supplying original inputs to the B2B policy. */
  async fetchGraphQl(query, options) {
    const recover = this.catalogViewRecovery;
    if (!recover) return super.fetchGraphQl(query, options);
    const scopes = [];
    for (let client = this; client; client = client.recoveryParent) {
      client.catalogEndpointScope ??= new AbortController();
      scopes.push(client.catalogEndpointScope.signal);
    }
    const endpointSignal = AbortSignal.any(scopes);
    let preparedHeaders;
    const originalOptions = options && {
      method: options.method,
      cache: options.cache,
      signal: options.signal,
      variables: options.variables,
    };
    // Capture JSON inputs before readiness or recovery can yield to the caller.
    if (originalOptions?.variables) {
      originalOptions.variables = originalOptions.method === 'GET'
        ? JSON.parse(JSON.stringify(originalOptions.variables))
        : JSON.parse(JSON.stringify({ variables: originalOptions.variables })).variables;
    }
    const execute = (requestOptions = originalOptions) => {
      const signal = requestOptions?.signal
        ? AbortSignal.any([endpointSignal, requestOptions.signal]) : endpointSignal;
      signal.throwIfAborted();
      const previous = this.catalogPrepare;
      this.catalogPrepare = (request) => {
        signal.throwIfAborted();
        preparedHeaders ??= Object.freeze(Object.fromEntries(new Headers(request.headers)));
        return {
          ...request,
          signal: request.signal ? AbortSignal.any([signal, request.signal]) : signal,
        };
      };
      try {
        return super.fetchGraphQl(query, { ...requestOptions, signal });
      } finally {
        this.catalogPrepare = previous;
      }
    };
    return recover(this, query, originalOptions, execute, () => {
      if (!preparedHeaders) throw new Error('Prepared Catalog request headers are unavailable.');
      return preparedHeaders;
    });
  }
}
