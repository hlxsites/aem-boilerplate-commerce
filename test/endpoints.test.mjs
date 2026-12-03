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
const { hasCoreEndpoint } = await import('../scripts/endpoints.js');
const catalog = 'https://catalog.example/graphql';
const core = 'https://core.example/graphql';

function configure(values = {}, scopes = {}, pathname = '/') {
  window.location.pathname = pathname;
  initializeConfig({ public: { default: values, ...scopes } });
}

test('enables core independently of catalog endpoint and optimizer mode', () => {
  for (const optimizer of [true, false]) {
    configure({ 'commerce-core-endpoint': core, 'adobe-commerce-optimizer': optimizer });
    assert.equal(hasCoreEndpoint(), true);
  }
});

test('does not infer core availability from a catalog endpoint or legacy key', () => {
  configure({ 'commerce-catalog-endpoint': catalog, 'commerce-endpoint': catalog });
  assert.equal(hasCoreEndpoint(), false);
});

test('disables absent and whitespace-only core without validating endpoint syntax', () => {
  for (const value of [undefined, '', '  ', null]) {
    configure({ 'commerce-core-endpoint': value });
    assert.equal(hasCoreEndpoint(), false);
  }
  configure({ 'commerce-core-endpoint': ' http://localhost:9000/graphql ' });
  assert.equal(hasCoreEndpoint(), true);
});

test('honors an explicit empty store override and inherited core values', () => {
  configure(
    { 'commerce-catalog-endpoint': catalog, 'commerce-core-endpoint': core },
    { '/catalog': { 'commerce-core-endpoint': '' } },
    '/catalog/product',
  );
  assert.equal(hasCoreEndpoint(), false);
  configure(
    { 'commerce-catalog-endpoint': catalog, 'commerce-core-endpoint': core },
    { '/shop': { 'commerce-catalog-endpoint': catalog } },
    '/shop/product',
  );
  assert.equal(hasCoreEndpoint(), true);
});
