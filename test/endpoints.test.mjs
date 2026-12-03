import test from 'node:test';
import assert from 'node:assert/strict';

function storage() {
  const data = new Map();
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: (key) => data.delete(key),
  };
}

globalThis.window = {
  location: { pathname: '/' },
  localStorage: storage(),
  sessionStorage: storage(),
};
globalThis.document = { body: { classList: { toggle() {} } } };
const { initializeConfig } = await import('@dropins/tools/lib/aem/configs.js');
const { getCatalogEndpoint, getCoreEndpoint, hasCoreEndpoint } = await import('../scripts/endpoints.js');
const catalog = 'https://catalog.example/graphql';
const core = 'https://core.example/graphql';

function configure(values = {}, scopes = {}, pathname = '/') {
  window.location.pathname = pathname;
  initializeConfig({ public: { default: values, ...scopes } });
}

test('routes distinct catalog and core endpoints independently', () => {
  configure({ 'commerce-catalog-endpoint': catalog, 'commerce-core-endpoint': core });
  assert.equal(getCatalogEndpoint(), catalog);
  assert.equal(getCoreEndpoint(), core);
});

test('allows equal explicit endpoints for ACCS and optimizer catalog context', () => {
  configure({
    'commerce-catalog-endpoint': core,
    'commerce-core-endpoint': core,
    'adobe-commerce-optimizer': true,
  });
  assert.equal(getCatalogEndpoint(), core);
  assert.equal(getCoreEndpoint(), core);
});

test('trims endpoint values and allows local HTTP backends', () => {
  configure({ 'commerce-catalog-endpoint': ` ${catalog} `, 'commerce-core-endpoint': ' http://localhost:9000/graphql ' });
  assert.equal(getCatalogEndpoint(), catalog);
  assert.equal(getCoreEndpoint(), 'http://localhost:9000/graphql');
});

test('does not accept the former catalog key or infer core from catalog', () => {
  configure({ 'commerce-endpoint': catalog, 'commerce-core-endpoint': core });
  assert.throws(getCatalogEndpoint, /Missing "commerce-catalog-endpoint"/);
  configure({ 'commerce-catalog-endpoint': catalog });
  assert.equal(getCoreEndpoint(), '');
  assert.equal(hasCoreEndpoint(), false);
});

test('rejects empty and malformed configured endpoints', () => {
  for (const value of [undefined, '', '  ', null, 42]) {
    configure({ 'commerce-catalog-endpoint': value, 'commerce-core-endpoint': value });
    assert.throws(getCatalogEndpoint, /Missing "commerce-catalog-endpoint"/);
    if (value === 42) assert.throws(getCoreEndpoint, /Missing "commerce-core-endpoint"/);
    else assert.equal(getCoreEndpoint(), '');
  }
  for (const value of ['/graphql', 'invalid', 'javascript:alert(1)', 'file:///graphql']) {
    configure({ 'commerce-catalog-endpoint': value, 'commerce-core-endpoint': value });
    assert.throws(getCatalogEndpoint, /absolute HTTP\(S\) URL/);
    assert.throws(getCoreEndpoint, /absolute HTTP\(S\) URL/);
  }
});

test('uses the selected store scope without leaking a default endpoint', () => {
  configure(
    { 'commerce-catalog-endpoint': catalog, 'commerce-core-endpoint': core },
    { '/catalog': { 'commerce-catalog-endpoint': 'https://other.example/graphql', 'commerce-core-endpoint': '' } },
    '/catalog/product',
  );
  assert.equal(getCatalogEndpoint(), 'https://other.example/graphql');
  assert.equal(getCoreEndpoint(), '');
  assert.equal(hasCoreEndpoint(), false);
  configure(
    { 'commerce-catalog-endpoint': catalog, 'commerce-core-endpoint': core },
    { '/shop': { 'commerce-catalog-endpoint': catalog } },
    '/shop/product',
  );
  assert.equal(getCoreEndpoint(), core);
});
