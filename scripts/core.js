import { getRootPath } from '@dropins/tools/lib/aem/configs.js';
import { hasCoreEndpoint } from './endpoints.js';

const CORE_BLOCKS = [
  'commerce-account-header', 'commerce-account-sidebar', 'commerce-addresses',
  'commerce-cart', 'commerce-checkout', 'commerce-checkout-success',
  'commerce-confirm-account', 'commerce-create-account', 'commerce-create-password',
  'commerce-create-return', 'commerce-customer-details', 'commerce-customer-information',
  'commerce-forgot-password', 'commerce-gift-options', 'commerce-login', 'commerce-mini-cart',
  'commerce-order-comments', 'commerce-order-cost-summary', 'commerce-order-header',
  'commerce-order-product-list', 'commerce-order-returns', 'commerce-order-status',
  'commerce-orders-list', 'commerce-return-header', 'commerce-returns-list',
  'commerce-search-order', 'commerce-seller-assisted-buying-activity',
  'commerce-seller-assisted-buying-settings', 'commerce-shipping-status', 'commerce-wishlist',
  'commerce-customer-reviews', 'commerce-invoice-details', 'commerce-order-invoices',
  'product-reviews',
];
const CORE_SELECTOR = CORE_BLOCKS.map((name) => `.${name}`).join(',');
const CORE_PATHS = [
  '/cart', '/mini-cart', '/checkout', '/wishlist', '/customer',
  '/order-status', '/order-details', '/return-details', '/create-return',
  '/sales/guest/view', '/sales/order/view', '/invoice-details',
];

function isCoreLink(anchor) {
  const url = anchor;
  if (url.origin !== window.location.origin) return false;
  const root = getRootPath().replace(/\/$/, '');
  const pathname = root && url.pathname.startsWith(`${root}/`)
    ? url.pathname.slice(root.length) : url.pathname;
  if (CORE_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`))) {
    return true;
  }
  return ['wishlist', 'mini-cart'].some((name) => {
    const path = document.querySelector(`meta[name="${name}"]`)?.content;
    return path && new URL(path, window.location.href).pathname === url.pathname;
  });
}

/** Remove unavailable integration content before any block modules are imported. */
export function removeCoreFeatures(main) {
  if (hasCoreEndpoint()) return;
  const blocks = main.querySelectorAll(CORE_SELECTOR);
  blocks.forEach((block) => block.remove());
  main.querySelectorAll('a[href]').forEach((anchor) => {
    if (!isCoreLink(anchor)) return;
    const item = anchor.closest('li');
    if (item && [...item.querySelectorAll('a[href]')].every(isCoreLink)) {
      item.remove();
    } else {
      anchor.remove();
    }
  });
  if (blocks.length && !main.textContent.trim()) {
    const section = document.createElement('div');
    const message = document.createElement('p');
    message.textContent = 'This feature is not available on this storefront.';
    section.append(message);
    main.replaceChildren(section);
  }
}
