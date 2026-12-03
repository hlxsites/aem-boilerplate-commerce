import { getConfigValue } from '@dropins/tools/lib/aem/configs.js';

/** Whether the current store scope has a core integration to initialize. */
export function hasCoreEndpoint() {
  const endpoint = getConfigValue('commerce-core-endpoint');
  return typeof endpoint === 'string' && !!endpoint.trim();
}
