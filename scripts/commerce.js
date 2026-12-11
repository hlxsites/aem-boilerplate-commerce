import { getCookie } from '@dropins/tools/lib.js';
import {
  getHeaders,
  getConfigValue,
  getRootPath,
  initializeConfig,
  getListOfRootPaths,
} from '@dropins/tools/lib/aem/configs.js';
import { events } from '@dropins/tools/event-bus.js';
import { FetchGraphQL } from '@dropins/tools/fetch-graphql.js';
import {
  buildBlock,
  getMetadata,
  readBlockConfig,
} from './aem.js';
import initializeDropins from './initializers/index.js';

let consentGranted;
let applyingRemoteDenial = false;
let consentChannel;
let denialPendingActivation = false;

// Only denials are synchronised across tabs. A grant must come from the CMP in each document,
// which also loads consented scripts; broadcasting it could enable collection in a tab that
// never received the CMP decision. A missed grant only delays history until the next page load.
function broadcastConsentDenial() {
  if (!consentChannel) return;
  try {
    consentChannel.postMessage({ type: 'DECLINED' });
  } catch (error) {
    console.error('Error broadcasting consent withdrawal', error);
  }
}

try {
  if (typeof window.BroadcastChannel === 'function') {
    consentChannel = new window.BroadcastChannel('storefront:consent');
    consentChannel.addEventListener('message', ({ data }) => {
      if (data?.type !== 'DECLINED') return;
      applyingRemoteDenial = true;
      try {
        window.dispatchEvent(new CustomEvent('consent.update', { detail: { consented: false } }));
      } finally {
        applyingRemoteDenial = false;
      }
    });
  } else {
    console.warn('BroadcastChannel is unavailable; the CMP must notify each open tab of consent changes');
  }
} catch (error) {
  console.error('Error initializing cross-tab consent notifications', error);
}

/** Returns the latest upstream consent notification for this document. */
export function isConsentGranted() {
  return consentGranted === true;
}

window.addEventListener('consent.update', ({ detail }) => {
  consentGranted = detail?.consented === true;
  if (consentGranted) denialPendingActivation = false;
  if (detail?.consented === false && !applyingRemoteDenial) {
    if (document.prerendering) denialPendingActivation = true;
    else broadcastConsentDenial();
  }
});

if (document.prerendering) {
  document.addEventListener('prerenderingchange', () => {
    if (denialPendingActivation && !consentGranted) broadcastConsentDenial();
    denialPendingActivation = false;
  }, { once: true });
}

/**
 * Sanitizes the given string by:
 * - convert to lower case
 * - normalize all unicode characters
 * - replace all non-alphanumeric characters with a dash
 * - remove all consecutive dashes
 * - remove all leading and trailing dashes
 *
 * @param {string} name
 * @returns {string} sanitized name
 */
function sanitizeName(name) {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Fetch GraphQL Instances
 */

// Core Fetch GraphQL Instance
export const CORE_FETCH_GRAPHQL = new FetchGraphQL();

// Catalog Service Fetch GraphQL Instance
export const CS_FETCH_GRAPHQL = new FetchGraphQL();

/**
 * Constants
 */

// Environment checks
export const IS_DA = new URL(window.location.href).searchParams.has('dapreview');
export const IS_EW = new URL(window.location.href).searchParams.get('quick-edit') === 'on';
export const IS_EMA = /^preview-(?:aemcoder|excat)(?:-[a-z0-9]+)*\.adobe\.io$/.test(window.location.hostname);
export const IS_AUTHORING = IS_DA || IS_EW || IS_EMA;

// PATHS
export const SUPPORT_PATH = '/support';
export const PRIVACY_POLICY_PATH = '/privacy-policy';

// GUEST PATHS
export const ORDER_STATUS_PATH = '/order-status';
export const ORDER_DETAILS_PATH = '/order-details';
export const INVOICE_DETAILS_PATH = '/invoice-details';
export const RETURN_DETAILS_PATH = '/return-details';
export const CREATE_RETURN_PATH = '/create-return';
export const SALES_GUEST_VIEW_PATH = '/sales/guest/view/';

// CUSTOMER PATHS
export const CUSTOMER_PATH = '/customer';
export const CUSTOMER_ORDER_DETAILS_PATH = `${CUSTOMER_PATH}${ORDER_DETAILS_PATH}`;
export const CUSTOMER_RETURN_DETAILS_PATH = `${CUSTOMER_PATH}${RETURN_DETAILS_PATH}`;
export const CUSTOMER_CREATE_RETURN_PATH = `${CUSTOMER_PATH}${CREATE_RETURN_PATH}`;
export const CUSTOMER_ORDERS_PATH = `${CUSTOMER_PATH}/orders`;
export const CUSTOMER_RETURNS_PATH = `${CUSTOMER_PATH}/returns`;
export const CUSTOMER_ADDRESS_PATH = `${CUSTOMER_PATH}/address`;
export const CUSTOMER_LOGIN_PATH = `${CUSTOMER_PATH}/login`;
export const CUSTOMER_ACCOUNT_PATH = `${CUSTOMER_PATH}/account`;
export const CUSTOMER_REVIEWS_PATH = `${CUSTOMER_PATH}/reviews`;
export const CUSTOMER_FORGOTPASSWORD_PATH = `${CUSTOMER_PATH}/forgotpassword`;
export const SALES_ORDER_VIEW_PATH = '/sales/order/view/';

// TRACKING URL
export const UPS_TRACKING_URL = 'https://www.ups.com/track';

/**
 * Auth Privacy Policy Consent Slot
 * @param {Object} ctx - The context object
 * @param {Object} ctx.appendChild - The appendChild function
 * @returns {void}
 */
export const authPrivacyPolicyConsentSlot = {
  PrivacyPolicyConsent: async (ctx) => {
    const wrapper = document.createElement('span');
    Object.assign(wrapper.style, {
      color: 'var(--color-neutral-700)',
      font: 'var(--type-details-caption-2-font)',
      display: 'block',
      marginBottom: 'var(--spacing-medium)',
    });

    const link = document.createElement('a');
    link.href = PRIVACY_POLICY_PATH;
    link.target = '_blank';
    link.textContent = 'Privacy Policy';
    link.style.textDecoration = 'underline';
    link.style.textUnderlineOffset = '6px';

    wrapper.append(
      'By creating an account, you acknowledge that you have read and agree to our ',
      link,
      ', which outlines how we collect, use, and protect your personal data.',
    );

    ctx.appendChild(wrapper);
  },
};

/**
 * Preloads a file with specified attributes
 * @param {string} href - The URL to preload
 * @param {string} as - The type of resource being preloaded
 */
export function preloadFile(href, as) {
  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = as;
  link.crossOrigin = 'anonymous';
  link.href = href;
  document.head.appendChild(link);
}

/**
 * Notifies dropins about the current loading state.
 * @param {string} event The loading state to notify
 */
function notifyUI(event) {
  // skip if the event was already sent
  if (events.lastPayload(`aem/${event}`) === event) return;
  // notify dropins about the current loading state
  const handleEmit = () => events.emit(`aem/${event}`);
  // listen for prerender event
  document.addEventListener('prerenderingchange', handleEmit, { once: true });
  // emit the event immediately
  handleEmit();
}

/**
 * Detects the page type based on DOM elements
 * @returns {string} The detected page type
 */
function detectPageType() {
  if (document.body.querySelector('main .product-details')) {
    return 'Product';
  } if (document.body.querySelector('main .product-list-page')) {
    return 'Category';
  } if (document.body.querySelector('main .commerce-cart')) {
    return 'Cart';
  } if (document.body.querySelector('main .commerce-checkout')) {
    return 'Checkout';
  }
  return 'CMS';
}

/**
 * Handles commerce-specific page type initialization
 * @param {string} pageType - The detected page type
 */
async function handleCommercePageType(pageType) {
  if (pageType === 'Product') {
    // initialize pdp
    await import('./initializers/pdp.js');
  }
}

/**
 * Initializes Adobe Data Layer for commerce
 * @param {string} pageType - The detected page type
 */
function initializeAdobeDataLayer(pageType) {
  window.adobeDataLayer = window.adobeDataLayer || [];

  window.adobeDataLayer.push(
    {
      pageContext: {
        pageType,
        pageName: document.title,
        eventType: 'visibilityHidden',
        maxXOffset: 0,
        maxYOffset: 0,
        minXOffset: 0,
        minYOffset: 0,
      },
    },
    {
      shoppingCartContext: {
        totalQuantity: 0,
      },
    },
  );
  window.adobeDataLayer.push((dl) => {
    dl.push({ event: 'page-view', eventInfo: { ...dl.getState() } });
  });
}

/**
 * Fetches and merges index data from multiple sources with intelligent caching.
 * @param {string} indexFile - The index file to fetch
 * @param {number} pageSize - The page size for pagination
 * @returns {Promise<Object>} A promise that resolves the index object
 */
export async function fetchIndex(indexFile, pageSize = 500) {
  const handleIndex = async (offset) => {
    const resp = await fetch(`/${indexFile}.json?limit=${pageSize}&offset=${offset}`);
    const json = await resp.json();

    const newIndex = {
      complete: (json.limit + json.offset) === json.total,
      offset: json.offset + pageSize,
      promise: null,
      data: [...window.index[indexFile].data, ...json.data],
    };

    return newIndex;
  };

  window.index = window.index || {};
  window.index[indexFile] = window.index[indexFile] || {
    data: [],
    offset: 0,
    complete: false,
    promise: null,
  };

  // Return index if already loaded
  if (window.index[indexFile].complete) {
    return window.index[indexFile];
  }

  // Return promise if index is currently loading
  if (window.index[indexFile].promise) {
    return window.index[indexFile].promise;
  }

  window.index[indexFile].promise = handleIndex(window.index[indexFile].offset);
  const newIndex = await (window.index[indexFile].promise);
  window.index[indexFile] = newIndex;

  return newIndex;
}

/**
 * Loads commerce-specific eager content
 */
export async function loadCommerceEager() {
  const pageType = detectPageType();
  initializeAdobeDataLayer(pageType);
  await handleCommercePageType(pageType);

  // notify that the page is ready for eager loading
  notifyUI('lcp');
}

/**
 * Decorates links in the main element.
 * @param {Element} main - The main element
 */
export function decorateLinks(main) {
  const root = getRootPath();
  const roots = getListOfRootPaths();

  main.querySelectorAll('a').forEach((a) => {
    // If we are in the root, do nothing
    if (roots.length === 0) return;

    try {
      const url = new URL(a.href);
      const {
        origin,
        pathname,
        search,
        hash,
      } = url;

      // Skip localization if #nolocal flag is present
      if (hash === '#nolocal') {
        url.hash = '';
        a.href = url.toString();
        return;
      }

      // if the links belongs to another store, do nothing
      if (roots.some((r) => r !== root && pathname.startsWith(r))) return;

      // If the link is already localized, do nothing
      if (origin !== window.location.origin || pathname.startsWith(root)) return;
      a.href = new URL(`${origin}${root}${pathname.replace(/^\//, '')}${search}${hash}`);
    } catch {
      console.warn('Could not make localized link');
    }
  });
}

/**
 * Loads commerce-specific lazy content
 */
export async function loadCommerceLazy() {
  // Initialize modal functionality
  autolinkModals(document);

  // Initialize Adobe Client Data Layer
  await import('./acdl/adobe-client-data-layer.min.js');

  trackHistory();
}

/**
 * Initializes commerce configuration
 */
export async function initializeCommerce() {
  // Initialize Config
  initializeConfig(await getConfigFromSession());

  // Set Fetch GraphQL (Core)
  CORE_FETCH_GRAPHQL.setEndpoint(getConfigValue('commerce-core-endpoint') || await getConfigValue('commerce-endpoint'));
  CORE_FETCH_GRAPHQL.setFetchGraphQlHeaders((prev) => ({ ...prev, ...getHeaders('all') }));

  // Set Fetch GraphQL (Catalog Service)
  CS_FETCH_GRAPHQL.setEndpoint(await commerceEndpointWithQueryParams());
  CS_FETCH_GRAPHQL.setFetchGraphQlHeaders((prev) => ({ ...prev, ...getHeaders('cs') }));

  return initializeDropins();
}

/**
 * Decorates links.
 * @param {string} [link] url to be localized
 * @returns {string} - The localized link
 */
export function rootLink(link) {
  const root = getRootPath().replace(/\/$/, '');

  // If the link is already localized, do nothing
  if (link.startsWith(root)) return link;
  return `${root}${link}`;
}

/**
 * Decorates Columns Template to the main element.
 * @param {Element} doc The document element
 */
function buildTemplateColumns(doc) {
  const columns = doc.querySelectorAll('main > div.section[data-column-width]');

  columns.forEach((column) => {
    const columnWidth = column.getAttribute('data-column-width');
    const gap = column.getAttribute('data-gap');

    if (columnWidth) {
      column.style.setProperty('--column-width', columnWidth);
      column.removeAttribute('data-column-width');
    }

    if (gap) {
      column.style.setProperty('--gap', `var(--spacing-${gap.toLocaleLowerCase()})`);
      column.removeAttribute('data-gap');
    }
  });
}

/**
 * Applies templates to the document.
 * @param {Element} doc The document element
 */
export function applyTemplates(doc) {
  if (doc.body.classList.contains('columns')) {
    buildTemplateColumns(doc);
  }
}

/**
 * Fetches and merges placeholder data from multiple sources with intelligent caching.
 *
 * This function retrieves placeholder data from a path-specific file and optional fallback file,
 * then merges them together. It implements request deduplication to prevent multiple simultaneous
 * requests for the same resources and caches results for optimal performance.
 * Named sheets share a cached document; individual files remain supported without a sheet name.
 * The placeholders metadata override must use the single-sheet Key/Value format.
 *
 * @param {string} [path] - Optional path to a specific placeholders file to include in the merge.
 *                         If provided, this file's data will be merged with fallback data.
 *                         If not provided, returns all currently cached placeholders.
 * @param {string} [sheet] - Named sheet in a consolidated file; omit for individual files.
 * @returns {Promise<Object>} A promise that resolves the merged placeholders object.
 * @example
 * // Get all currently cached placeholders (no fetching)
 * const allPlaceholders = await fetchPlaceholders();
 *
 * // Fetch placeholders with specific path
 * const placeholders = await fetchPlaceholders('placeholders/auth.json');
 *
 * // Fetch a named sheet from the consolidated file
 * const cartLabels = await fetchPlaceholders('placeholders.json', 'cart');
 *
 * // Get all placeholders including newly fetched ones
 * const updatedPlaceholders = await fetchPlaceholders();
 */
export async function fetchPlaceholders(path, sheet) {
  const rootPath = getRootPath();
  const fallback = getMetadata('placeholders');
  window.placeholders = window.placeholders || {};

  // Track pending requests to prevent duplicate fetches
  window.placeholders._pending = window.placeholders._pending || {};

  // Initialize merged results storage as a single merged object
  window.placeholders._merged = window.placeholders._merged || {};

  // If no path is provided, return the merged placeholders
  if (!path) {
    return Promise.resolve(window.placeholders._merged || {});
  }

  // Create cache key for this specific combination
  const cacheKey = [path, sheet, fallback].filter(Boolean).join('|');

  // Prevent empty cache keys
  if (!cacheKey) {
    return Promise.resolve({});
  }

  // Check if there's already a pending request for this combination
  if (window.placeholders._pending[cacheKey]) {
    return window.placeholders._pending[cacheKey];
  }

  // fetch placeholders
  const fetchPromise = new Promise((resolve) => {
    const promises = [];

    // Helper function to get or create fetch promise for a single resource
    const getOrCreateFetch = (url, resourceCacheKey, query = 'sheet=data') => {
      // Check if already cached
      if (window.placeholders[resourceCacheKey]) {
        return Promise.resolve(window.placeholders[resourceCacheKey]);
      }

      // Check if already pending
      if (window.placeholders._pending[resourceCacheKey]) {
        return window.placeholders._pending[resourceCacheKey];
      }

      // Create new fetch promise
      // Use force-cache to serve any available cache entry without revalidation,
      // reducing CDN traffic for static localization assets past their max-age.
      const resourceFetchPromise = fetch(`${url}?${query}`, { cache: 'force-cache' }).then(async (response) => {
        if (response.ok) {
          const data = await response.json();
          // Cache the response
          window.placeholders[resourceCacheKey] = data;
          return data;
        }
        console.warn(`Failed to fetch placeholders from ${url}: HTTP ${response.status} ${response.statusText}`);
        return undefined;
      }).catch((error) => {
        console.error(`Error fetching placeholders from ${url}:`, error);
        return undefined;
      }).finally(() => {
        // Remove from pending
        delete window.placeholders._pending[resourceCacheKey];
      });

      // Store pending promise
      window.placeholders._pending[resourceCacheKey] = resourceFetchPromise;
      return resourceFetchPromise;
    };

    // path
    if (path) {
      const pathUrl = rootPath.replace(/\/$/, `/${path}`);
      const query = sheet ? 'limit=9999' : 'sheet=data';
      promises.push(getOrCreateFetch(pathUrl, sheet ? `${path}?${query}` : path, query));
    }

    // fallback - only if it exists from overrides
    if (fallback) {
      promises.push(getOrCreateFetch(fallback, fallback));
    }

    Promise.all(promises)
      // process json from sources and combine them
      .then((jsons) => {
        if (sheet && jsons[0] !== undefined) {
          const selectedSheet = jsons[0]?.[sheet];
          if (!Array.isArray(selectedSheet?.data)) {
            console.warn(`Missing or invalid placeholder sheet: ${sheet} in ${path}`);
            jsons[0] = undefined;
          } else if (selectedSheet.total > selectedSheet.data.length) {
            console.warn(`Incomplete placeholder sheet: ${sheet} in ${path}`);
            jsons[0] = undefined;
          } else {
            jsons[0] = selectedSheet;
          }
        }

        if (jsons[1] !== undefined && !Array.isArray(jsons[1]?.data)) {
          console.warn(`Placeholder override must use the single-sheet Key/Value format: ${fallback}`);
          jsons[1] = undefined;
        }

        // Early return if no data
        const hasData = jsons.some((json) => json?.data?.length > 0);
        if (!hasData) {
          console.warn(`No placeholder data found for path: ${path}${fallback ? ` and fallback: ${fallback}` : ''}`);
          resolve({});
          return;
        }

        // Create data object where later values override earlier ones
        const data = {};

        // Process all JSONs in one pass
        jsons.forEach((json) => {
          if (json?.data?.length) {
            json.data.forEach(({ Key, Value }) => {
              if (Key && Value !== undefined) {
                data[Key] = Value;
              }
            });
          }
        });

        // Early return if no valid data
        if (Object.keys(data).length === 0) {
          console.warn(`No valid placeholder data found after processing for path: ${path}${fallback ? ` and fallback: ${fallback}` : ''}`);
          resolve({});
          return;
        }

        // Convert data object to placeholders object with nested structure
        const placeholders = {};

        Object.entries(data).forEach(([Key, Value]) => {
          const keys = Key.split('.');
          const lastKey = keys.pop();
          let target = placeholders;

          // Navigate/create nested structure
          keys.forEach((key) => {
            target[key] = target[key] || {};
            target = target[key];
          });

          // Set the final value
          target[lastKey] = Value;
        });

        // Merge the new placeholders into the global merged object
        const merged = Object.assign(window.placeholders._merged, placeholders);

        resolve(merged);
      })
      .catch((error) => {
        console.error(`Error loading placeholders for path: ${path}${fallback ? ` and fallback: ${fallback}` : ''}`, error);
        // error loading placeholders
        resolve({});
      });
  });

  // Store the pending promise for this combination
  window.placeholders._pending[cacheKey] = fetchPromise;

  // Clean up pending promise when resolved
  fetchPromise.finally(() => {
    delete window.placeholders._pending[cacheKey];
  });

  return fetchPromise;
}

/**
 * Fetches config from remote and saves in session, then returns it, otherwise
 * returns if it already exists.
 *
 * @returns {Promise<Object>} - The config JSON from session storage
 */
export async function getConfigFromSession() {
  const configURL = `${window.location.origin}/config.json`;

  try {
    const configJSON = window.sessionStorage.getItem('config');
    if (!configJSON) {
      throw new Error('No config in session storage');
    }

    const parsedConfig = JSON.parse(configJSON);
    if (
      !parsedConfig[':expiry']
      || parsedConfig[':expiry'] < Math.round(Date.now() / 1000)
    ) {
      throw new Error('Config expired');
    }
    return parsedConfig;
  } catch (e) {
    const config = await fetch(configURL);
    if (!config.ok) throw new Error('Failed to fetch config');
    const configJSON = await config.json();
    configJSON[':expiry'] = Math.round(Date.now() / 1000) + 7200;
    window.sessionStorage.setItem('config', JSON.stringify(configJSON));
    return configJSON;
  }
}

/**
 * Creates a short hash from an object by sorting its entries and hashing them.
 * @param {Object} obj - The object to hash
 * @param {number} [length=5] - Length of the resulting hash
 * @returns {string} A short hash string
 */
function createHashFromObject(obj, length = 5) {
  // Sort entries by key and create a string of key-value pairs
  const objString = Object.entries(obj)
    .sort(([keyA], [keyB]) => keyA.localeCompare(keyB))
    .map(([key, value]) => `${key}:${value}`)
    .join('|');

  // Create a short hash using a simple string manipulation
  return objString
    .split('')
    .reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) % 2147483647, 0)
    .toString(36)
    .slice(0, length);
}

/**
 * Creates a commerce endpoint URL with query parameters including a cache-busting hash.
 * @returns {Promise<URL>} A promise that resolves to the endpoint URL with query parameters
 */
export async function commerceEndpointWithQueryParams() {
  const urlWithQueryParams = new URL(getConfigValue('commerce-endpoint'));
  const headers = getHeaders('cs');
  const shortHash = createHashFromObject(headers);
  urlWithQueryParams.searchParams.append('cb', shortHash);
  return urlWithQueryParams;
}

/**
 * Extracts the SKU from the current URL path.
 * @returns {string|null} The SKU extracted from the URL, or null if not found
 */
function getSkuFromUrl() {
  const path = window.location.pathname;
  const result = path.match(/\/products\/[\w|-]+\/([\w|-]+)$/);
  return result?.[1];
}

/**
 * Extracts the defaultSku property from the product-details block element.
 * @returns {string|null} The defaultSku value from the block, or null if not found
 */
function getDefaultSkuFromBlock() {
  const productDetailsBlock = document.querySelector('.product-details.block');
  if (!productDetailsBlock) {
    return null;
  }

  const config = readBlockConfig(productDetailsBlock);
  return config.defaultsku || null;
}

/**
 * Renders promotion/discount rule labels for a cart item, keeping them in sync
 * as the item's data changes. Used by the cart, mini-cart, and checkout
 * order-summary line items, which all share the same dropin cart-item context.
 * @param {Object} ctx - The dropin cart-item Footer slot context
 * @returns {HTMLElement} The promotions wrapper element
 */
export function renderCartItemPromotions(ctx) {
  const promotionsWrapper = document.createElement('div');
  promotionsWrapper.className = 'cart-item-promotions';

  ctx.onChange((next) => {
    promotionsWrapper.innerHTML = '';
    next.item?.discount?.label?.forEach((label) => {
      const promoDiv = document.createElement('div');
      promoDiv.className = 'cart-item-promotion-label';
      promoDiv.textContent = label;
      promotionsWrapper.appendChild(promoDiv);
    });
  });

  ctx.appendChild(promotionsWrapper);

  return promotionsWrapper;
}

export function getProductLink(urlKey, sku) {
  if (!urlKey) {
    console.warn('getProductLink: urlKey is missing or empty', { urlKey, sku });
  }
  if (!sku) {
    console.warn('getProductLink: sku is missing or empty', { urlKey, sku });
  }
  const sanitizedUrlKey = urlKey ? sanitizeName(urlKey) : '';
  const sanitizedSku = sku ? sanitizeName(sku) : '';
  return rootLink(`/products/${sanitizedUrlKey}/${sanitizedSku}`);
}

/**
 * Gets the current page's product sku, preferring the default SKU from the
 * product-details block in authoring environments.
 * @returns {string|null} The SKU from metadata, url, or block config
 */
export function getProductSku() {
  if (IS_AUTHORING) {
    return getMetadata('sku') || getDefaultSkuFromBlock();
  }
  return getMetadata('sku') || getSkuFromUrl();
}

/**
 * Extracts option UIDs from the URL search parameters.
 * @returns {string[]|undefined} Array of option UIDs, or undefined if not found
 */
export function getOptionsUIDsFromUrl() {
  return new URLSearchParams(window.location.search).get('optionsUIDs')?.split(',');
}

/**
 * Determines the store identifier for tracking history based on configuration headers.
 * @returns {string|undefined} Store identifier based on header values or undefined.
 */
export function getStoreIdentifier() {
  const headers = getHeaders('cs');
  const saasStoreIdentifier = 'magento-store-view-code';
  const acoStoreIdentifier = 'ac-view-id';
  const storeIdentifierKey = Object.keys(headers).find(
    (key) => [saasStoreIdentifier, acoStoreIdentifier].includes(key.toLowerCase()),
  );
  const storeIdentifier = storeIdentifierKey ? headers[storeIdentifierKey] : undefined;
  if (!storeIdentifier) {
    console.warn('No store view code found in config headers for tracking history');
    return undefined;
  }
  return storeIdentifier;
}

/**
 * Tracks user browsing and purchase history for recommendations.
 * Stores product view history and purchase history in localStorage.
 */
let historyTrackingInitialized = false;

function trackHistory() {
  if (historyTrackingInitialized) {
    return;
  }
  const storeIdentifier = getStoreIdentifier();
  if (storeIdentifier) {
    historyTrackingInitialized = true;
    const clearHistory = () => {
      ['productViewHistory', 'purchaseHistory'].forEach((history) => {
        try {
          window.localStorage.removeItem(`${storeIdentifier}:${history}`);
        } catch (error) {
          console.error(`Error clearing ${history}`, error);
        }
      });
    };
    window.addEventListener('consent.update', ({ detail }) => {
      if (detail?.consented === false) clearHistory();
    });
    // Wait for a decision before deleting history from an earlier consented visit.
    if (consentGranted === false) clearHistory();
    window.adobeDataLayer.push((dl) => {
      const recordProductView = (event) => {
        // Speculation Rules prerendering pushes productContext once immediately and
        // again on activation. Ignore the prerender-only push so hovering a link
        // doesn't record a view that never actually happened.
        if (!isConsentGranted() || document.prerendering
          || !event.productContext || !event.productContext.sku) {
          return;
        }
        const key = `${storeIdentifier}:productViewHistory`;
        try {
          let viewHistory = JSON.parse(window.localStorage.getItem(key) ?? '[]');
          if (!Array.isArray(viewHistory)) {
            throw new TypeError('Expected productViewHistory to be an array');
          }
          viewHistory = viewHistory.filter((item) => item?.sku !== event.productContext.sku);
          viewHistory.push({ date: new Date().toISOString(), sku: event.productContext.sku });
          window.localStorage.setItem(key, JSON.stringify(viewHistory.slice(-20)));
        } catch (error) {
          console.error('Error recording productViewHistory', error);
        }
      };
      dl.addEventListener('adobeDataLayer:change', recordProductView, {
        path: 'productContext',
        scope: 'future',
      });
      dl.addEventListener('place-order', () => {
        if (!isConsentGranted() || document.prerendering) {
          return;
        }
        const shoppingCartContext = dl.getState('shoppingCartContext');
        if (!shoppingCartContext) {
          return;
        }
        const key = `${storeIdentifier}:purchaseHistory`;
        try {
          const purchasedProducts = shoppingCartContext.items.map((item) => item.product.sku);
          const purchaseHistory = JSON.parse(window.localStorage.getItem(key) ?? '[]');
          if (!Array.isArray(purchaseHistory)) {
            throw new TypeError('Expected purchaseHistory to be an array');
          }
          purchaseHistory.push({ date: new Date().toISOString(), items: purchasedProducts });
          window.localStorage.setItem(key, JSON.stringify(purchaseHistory.slice(-20)));
        } catch (error) {
          console.error('Error recording purchaseHistory', error);
        }
      }, { scope: 'future' });
    });
  }
}

/**
 * Sets JSON-LD structured data in the document head.
 * @param {Object} data - The JSON-LD data object
 * @param {string} name - The name identifier for the script element
 */
export function setJsonLd(data, name) {
  const existingScript = document.head.querySelector(`script[data-name="${name}"]`);
  if (existingScript) {
    existingScript.innerHTML = JSON.stringify(data);
    return;
  }

  const script = document.createElement('script');
  script.type = 'application/ld+json';

  script.innerHTML = JSON.stringify(data);
  script.dataset.name = name;
  document.head.appendChild(script);
}

/**
 * Loads and displays an error page (e.g., 418) by replacing the current page
 * content. If the code is a 404, we redirect to a non-existant page which
 * causes the 404.html from this repo to be loaded.
 * @param {number} [code=404] - The HTTP error code for the error page
 */
export async function loadErrorPage(code = 404) {
  if (code === 404) {
    window.location.replace('/notfound');
    return;
  }
  const htmlText = await fetch(`/${code}.html`).then((response) => {
    if (response.ok) {
      return response.text();
    }
    throw new Error(`Error getting ${code} page`);
  });
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlText, 'text/html');
  document.body.innerHTML = doc.body.innerHTML;
  // get dropin styles
  document.head.querySelectorAll('style[data-dropin]').forEach((style) => {
    doc.head.appendChild(style);
  });
  document.head.innerHTML = doc.head.innerHTML;

  // When moving script tags via innerHTML, they are not executed. They need to be re-created.
  const notImportMap = (c) => c.textContent && c.type !== 'importmap';
  Array.from(document.head.querySelectorAll('script'))
    .filter(notImportMap)
    .forEach((c) => c.remove());
  Array.from(doc.head.querySelectorAll('script'))
    .filter(notImportMap)
    .forEach((oldScript) => {
      const newScript = document.createElement('script');
      Array.from(oldScript.attributes).forEach(({ name, value }) => {
        newScript.setAttribute(name, value);
      });
      const scriptText = document.createTextNode(oldScript.innerHTML);
      newScript.appendChild(scriptText);
      document.head.appendChild(newScript);
    });
}

/**
 * Checks if the user is authenticated
 * @returns {boolean} - true if the user is authenticated
 */
export function checkIsAuthenticated() {
  return !!getCookie('auth_dropin_user_token') ?? false;
}

/**
 * Automatically links modal functionality to elements
 * @param {Element} element - The element to attach modal functionality to
 */
function autolinkModals(element) {
  element.addEventListener('click', async (e) => {
    const origin = e.target.closest('a');

    if (origin && origin.href && origin.href.includes('/modals/')) {
      e.preventDefault();
      const { openModal } = await import(`${window.hlx.codeBasePath}/blocks/modal/modal.js`);
      openModal(origin.href);
    }
  });
}

/**
 * Decorates all sections in a container element.
 * @param {Element} main The container element
 */
export function decorateSections(main) {
  main.querySelectorAll(':scope > div').forEach((section) => {
    const wrappers = [];
    let defaultContent = false;
    [...section.children].forEach((e) => {
      if (e.classList.contains('richtext')) {
        e.removeAttribute('class');
        if (!defaultContent) {
          const wrapper = document.createElement('div');
          wrapper.classList.add('default-content-wrapper');
          wrappers.push(wrapper);
          defaultContent = true;
        }
      } else if (e.tagName === 'DIV' || !defaultContent) {
        const wrapper = document.createElement('div');
        wrappers.push(wrapper);
        defaultContent = e.tagName !== 'DIV';
        if (defaultContent) wrapper.classList.add('default-content-wrapper');
      }
      wrappers[wrappers.length - 1].append(e);
    });
    wrappers.forEach((wrapper) => section.append(wrapper));
    section.classList.add('section');
    section.dataset.sectionStatus = 'initialized';
    section.style.display = 'none';
  });
}

/**
 * Injects a product-details block into the first child of main.
 * @param {Element} main The main element
 */
export function buildPDPBlock(main) {
  const block = buildBlock('product-details', { elems: [] });
  const targetSection = main.querySelector(':scope > div:first-child');
  if (targetSection) {
    targetSection.prepend(block);
  } else {
    const section = document.createElement('div');
    section.append(block);
    main.prepend(section);
  }
}

/**
 * Appends a product-reviews section unless reviews are already authored.
 * @param {Element} main The main element
 */
export function buildProductRatingsAndReviews(main) {
  if (main.querySelector('.product-reviews')) return;
  const section = document.createElement('div');
  section.append(buildBlock('product-reviews', { elems: [] }));
  main.append(section);
}
