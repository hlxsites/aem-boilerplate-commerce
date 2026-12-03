/* eslint-env node */
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

// Remove this test together with the temporary helper after all demos migrate.
const run = promisify(execFile);
const helper = fileURLToPath(new URL('./prepare-e2e-config.mjs', import.meta.url));
const catalog = 'https://catalog.example/graphql';
const core = 'https://core.example/graphql';

async function prepare(config, backend, { status = 200, raw, repeat = false } = {}) {
  const directory = await mkdtemp(join(tmpdir(), 'e2e-config-'));
  const paths = [];
  let servedConfig = config;
  const server = createServer((request, response) => {
    paths.push(request.url);
    response.writeHead(status, { 'content-type': 'application/json' });
    response.end(raw ?? JSON.stringify(servedConfig));
  });
  await new Promise((resolve) => { server.listen(0, '127.0.0.1', resolve); });
  const url = `http://127.0.0.1:${server.address().port}/`;
  const output = join(directory, 'config.json');
  try {
    try {
      await run(process.execPath, [helper, url, backend], { cwd: directory });
    } catch (error) {
      await assert.rejects(readFile(output), { code: 'ENOENT' });
      throw error;
    }
    const result = JSON.parse(await readFile(output, 'utf8'));
    if (repeat) {
      servedConfig = result;
      await run(process.execPath, [helper, url, backend], { cwd: directory });
      assert.deepEqual(JSON.parse(await readFile(output, 'utf8')), result);
    }
    assert.deepEqual(paths, repeat ? ['/config.json', '/config.json'] : ['/config.json']);
    return result;
  } finally {
    await Promise.all([
      new Promise((resolve) => { server.close(resolve); }),
      rm(directory, { recursive: true, force: true }),
    ]);
  }
}

test('temporary demo configuration bridge', { concurrency: true }, async (t) => {
  await Promise.all([
    t.test('renames every PaaS scope while preserving core and all unrelated configuration', async () => {
      const input = {
        public: {
          default: {
            'commerce-endpoint': catalog,
            'commerce-core-endpoint': core,
            headers: { all: { Store: 'default' }, cs: { 'x-api-key': 'fixture' } },
            analytics: { environment: 'Testing' },
            feature: false,
          },
          '/fr': { 'commerce-endpoint': 'https://fr.example/graphql', headers: { all: { Store: 'fr' } } },
          '/inherited': { analytics: { locale: 'de-DE' } },
        },
        version: 1,
      };
      const expected = structuredClone(input);
      expected.public.default['commerce-catalog-endpoint'] = catalog;
      delete expected.public.default['commerce-endpoint'];
      expected.public['/fr']['commerce-catalog-endpoint'] = 'https://fr.example/graphql';
      delete expected.public['/fr']['commerce-endpoint'];
      assert.deepEqual(await prepare(input, 'paas'), expected);
    }),
    t.test('explicitly pairs ACCS URLs in default and independently configured store scopes', async () => {
      const result = await prepare({
        public: {
          default: { 'commerce-endpoint': catalog },
          '/fr': { 'commerce-endpoint': 'https://fr.example/graphql' },
          '/inherited': { headers: { all: { Store: 'de' } } },
        },
      }, 'accs', { repeat: true });
      assert.deepEqual(result.public.default, { 'commerce-catalog-endpoint': catalog, 'commerce-core-endpoint': catalog });
      assert.deepEqual(result.public['/fr'], {
        'commerce-catalog-endpoint': 'https://fr.example/graphql',
        'commerce-core-endpoint': 'https://fr.example/graphql',
      });
      assert.deepEqual(result.public['/inherited'], { headers: { all: { Store: 'de' } } });
    }),
    ...['', '  ', null, core].map((value) => t.test(`preserves explicit ACCS core ${JSON.stringify(value)}`, async () => {
      const result = await prepare({
        public: {
          default: {
            'commerce-endpoint': catalog, 'commerce-core-endpoint': value,
          },
        },
      }, 'accs');
      assert.equal(result.public.default['commerce-core-endpoint'], value);
      assert.equal(result.public.default['commerce-catalog-endpoint'], catalog);
      assert.equal(Object.hasOwn(result.public.default, 'commerce-endpoint'), false);
    })),
    t.test('does not invent core for catalog-only ACO', async () => {
      const result = await prepare({
        public: {
          default: {
            'commerce-endpoint': catalog, 'adobe-commerce-optimizer': true,
          },
        },
      }, 'aco');
      assert.deepEqual(result.public.default, { 'commerce-catalog-endpoint': catalog, 'adobe-commerce-optimizer': true });
    }),
    t.test('preserves the real core URL for ACO with an Adobe Commerce backend', async () => {
      const result = await prepare({
        public: {
          default: {
            'commerce-endpoint': catalog, 'commerce-core-endpoint': core,
          },
        },
      }, 'aco');
      assert.deepEqual(result.public.default, { 'commerce-catalog-endpoint': catalog, 'commerce-core-endpoint': core });
    }),
    t.test('leaves fully migrated configuration unchanged and is idempotent', async () => {
      const input = {
        public: {
          default: {
            'commerce-catalog-endpoint': catalog, 'commerce-core-endpoint': core,
          },
          '/disabled': { 'commerce-core-endpoint': '' },
        },
      };
      assert.deepEqual(await prepare(input, 'accs', { repeat: true }), input);
    }),
    t.test('keeps the explicit new catalog address when both catalog keys are present', async () => {
      const result = await prepare({
        public: {
          default: {
            'commerce-endpoint': 'https://obsolete.example/graphql',
            'commerce-catalog-endpoint': catalog,
          },
        },
      }, 'accs');
      assert.deepEqual(result.public.default, { 'commerce-catalog-endpoint': catalog, 'commerce-core-endpoint': catalog });
    }),
    t.test('stops without a configuration file on HTTP failure', async () => {
      await assert.rejects(prepare({}, 'accs', { status: 503 }), /HTTP 503/);
    }),
    t.test('stops without a configuration file on malformed JSON', async () => {
      await assert.rejects(prepare({}, 'paas', { raw: '<html>Unavailable</html>' }), /JSON|Unexpected token/);
    }),
  ]);
});
