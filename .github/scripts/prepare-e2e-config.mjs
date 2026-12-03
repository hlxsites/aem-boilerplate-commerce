/* eslint-env node */
import { writeFile } from 'node:fs/promises';

// Temporary CI bridge. Remove with its workflow steps once all demo
// configurations use commerce-catalog-endpoint and explicitly configure ACCS core.
const [siteUrl, backend] = process.argv.slice(2);
const response = await fetch(new URL('/config.json', siteUrl));
if (!response.ok) {
  throw new Error(`Failed to download E2E configuration: HTTP ${response.status}`);
}
const config = await response.json();

Object.values(config.public).forEach((scope) => {
  if (Object.hasOwn(scope, 'commerce-endpoint')) {
    if (!Object.hasOwn(scope, 'commerce-catalog-endpoint')) {
      scope['commerce-catalog-endpoint'] = scope['commerce-endpoint'];
    }
    delete scope['commerce-endpoint'];
  }

  // Only these ACCS test environments share a catalog/core URL. Keep explicit values.
  if (
    backend === 'accs'
    && !Object.hasOwn(scope, 'commerce-core-endpoint')
    && Object.hasOwn(scope, 'commerce-catalog-endpoint')
  ) {
    scope['commerce-core-endpoint'] = scope['commerce-catalog-endpoint'];
  }
});

await writeFile('config.json', `${JSON.stringify(config, null, 2)}\n`);
