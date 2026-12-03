import { getConfigValue } from '@dropins/tools/lib/aem/configs.js';

function getEndpoint(key, optional = false) {
  const value = getConfigValue(key);
  if (optional && (value == null || (typeof value === 'string' && !value.trim()))) return '';
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`Missing "${key}" in Storefront Configuration`);
  }
  const endpoint = value.trim();
  let url;
  try {
    url = new URL(endpoint);
  } catch {
    throw new Error(`"${key}" must be an absolute HTTP(S) URL`);
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw new Error(`"${key}" must be an absolute HTTP(S) URL`);
  }
  return endpoint;
}

export function getCatalogEndpoint() {
  return getEndpoint('commerce-catalog-endpoint');
}

export function getCoreEndpoint() {
  return getEndpoint('commerce-core-endpoint', true);
}

export function hasCoreEndpoint() {
  return !!getCoreEndpoint();
}
