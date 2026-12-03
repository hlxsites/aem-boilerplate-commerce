import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, extname } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const port = Number(process.env.PORT || 3100);
const origin = `http://127.0.0.1:${port}`;
const head = await readFile(resolve(root, 'head.html'), 'utf8');
const importMap = head.match(/<script[^>]*type="importmap">[\s\S]*?<\/script>/)[0];
const requests = [];
const amount = { value: 12, currency: 'USD' };
const product = {
  __typename: 'SimpleProductView', id: 'TEST', sku: 'TEST', name: 'Fixture Product',
  inStock: true, addToCartAllowed: true, urlKey: 'fixture-product', url: '/products/fixture-product/TEST',
  shortDescription: '<p>Fixture summary</p>', description: '<p>Fixture description</p>',
  images: [{ url: `${origin}/icons/adobe-logo.svg`, label: 'Fixture product', roles: ['image', 'small_image', 'thumbnail'] }],
  videos: [], attributes: [],
  price: { regular: { amount }, final: { amount }, tiers: [], roles: [] },
};
const storeConfig = {
  store_code: 'default', store_name: 'Fixture Store', website_name: 'Fixture Website',
  website_code: 'base', base_currency_code: 'USD', default_display_currency_code: 'USD',
  locale: 'en_US', root_category_uid: 'Mg==',
  minimum_password_length: 8, required_character_classes_number: 3,
  autocomplete_on_storefront: false, customer_password_minimum_password_length: 8,
  customer_password_required_character_classes_number: 3,
  is_email_available: true, allow_guests_to_write_product_reviews: false,
  customer_address_templates: [], countries_with_optional_zip: [],
  newsletter_enabled: false, store_email_addresses: [],
};
const labels = {
  Global: {
    AddProductToCart: 'Add to Cart', UpdateProductInCart: 'Update Cart', AddingToCart: 'Adding to Cart',
    SelectProductOptions: 'Select Options', Search: 'Search', Filters: 'Filters',
    Wishlist: 'Wishlist', Cart: 'Cart', AllCategories: 'All Categories', OpenNavigation: 'Open navigation',
  },
};
function json(res, body, status = 200) {
  res.writeHead(status, { 'content-type': 'application/json', 'cache-control': 'no-store' });
  res.end(JSON.stringify(body));
}
function block(name, rows = '') {
  return `<div><div class="${name}">${rows}</div></div>`;
}
function page(pathname) {
  let content = '<div><h1>Endpoint fixture storefront</h1></div>';
  let metadata = '';
  if (pathname.includes('/products/')) {
    metadata = '<meta name="sku" content="TEST">';
    content = block('product-details');
  } else if (pathname.endsWith('/search')) {
    content = block('product-list-page');
  } else if (pathname.endsWith('/recommendations')) {
    content = block('product-recommendations', '<div><div>recid</div><div>fixture</div></div>');
  } else if (pathname.startsWith('/blocks/')) {
    content = block(pathname.slice('/blocks/'.length));
  } else if (pathname.endsWith('/fragment-page')) {
    content = block('fragment', '<div><div><a href="/core-fragment">Core fragment</a></div></div>');
  }
  return `<!doctype html><html><head><title>Endpoint fixture</title><meta name="viewport" content="width=device-width, initial-scale=1">${metadata}${importMap}<link rel="stylesheet" href="/styles/styles.css"><script type="module" src="/scripts/scripts.js"></script></head><body><header></header><main>${content}</main><footer></footer></body></html>`;
}

createServer(async (req, res) => {
  const url = new URL(req.url, origin);
  try {
    if (url.pathname === '/__fixture__/requests') {
      if (req.method === 'DELETE') requests.length = 0;
      return json(res, requests);
    }
    if (url.pathname === '/config.json') {
      return json(res, { public: { default: {
        'commerce-catalog-endpoint': `${origin}/__fixture__/catalog`,
        'commerce-core-endpoint': `${origin}/__fixture__/core`,
        headers: { all: { Store: 'default' }, cs: { 'AC-View-ID': 'fixture' } },
        analytics: { 'base-currency-code': 'USD', 'store-view-currency-code': 'USD', locale: 'en-US' },
      } } });
    }
    if (/^\/__fixture__\/(core|catalog|shared)$/.test(url.pathname)) {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const body = chunks.length ? JSON.parse(Buffer.concat(chunks).toString()) : {};
      const query = body.query || url.searchParams.get('query') || '';
      requests.push({ path: url.pathname, method: req.method, query, headers: req.headers, variables: body.variables });
      if (/\bstoreConfig\b/.test(query)) return json(res, { data: { storeConfig } });
      if (/\brecaptchaFormConfig\b/.test(query)) return json(res, { data: {} });
      if (/\bproducts\s*\(/.test(query)) return json(res, { data: { products: [product] } });
      if (/\bproductSearch\b/.test(query)) {
        return json(res, { data: { productSearch: { total_count: 1, items: [{ productView: product }], facets: [], suggestions: [], page_info: { current_page: 1, page_size: 9, total_pages: 1 } } } });
      }
      if (/\battributeMetadata\b/.test(query)) return json(res, { data: { attributeMetadata: { sortable: [], filterableInSearch: [] } } });
      if (/\brecommendations\b/.test(query)) return json(res, { data: { recommendations: { results: [{ unitId: 'fixture', recId: 'fixture', name: 'Recommended products', items: [{ ...product, itemType: 'SimpleProductView' }] }] } } });
      return json(res, { errors: [{ message: `Unimplemented fixture operation: ${query.slice(0, 100)}` }] }, 400);
    }
    if (url.pathname.endsWith('/nav.plain.html')) {
      res.writeHead(200, { 'content-type': 'text/html' });
      return res.end('<div><p><a href="/">Fixture Store</a></p></div><div><ul><li><a href="/search">Shop</a></li><li><a href="/customer/login">Account</a><ul><li><a href="/customer/login">Sign in</a></li></ul></li></ul></div><div><p></p></div>');
    }
    if (url.pathname.endsWith('/footer.plain.html')) {
      res.writeHead(200, { 'content-type': 'text/html' });
      return res.end('<div><p>Fixture footer</p><p><a href="/customer/login">Sign in</a></p></div>');
    }
    if (url.pathname.endsWith('/core-fragment.plain.html')) {
      res.writeHead(200, { 'content-type': 'text/html' });
      return res.end(block('commerce-login') + block('commerce-cart'));
    }
    if (url.pathname.includes('/placeholders')) {
      return json(res, Object.fromEntries(Object.entries(labels).map(([namespace, values]) => [namespace, { data: Object.entries(values).map(([Key, Value]) => ({ Key, Value })) }])));
    }
    if (!extname(url.pathname) || url.pathname === '/index.html') {
      res.writeHead(200, { 'content-type': 'text/html', 'cache-control': 'no-store' });
      return res.end(page(url.pathname));
    }
    const path = resolve(root, `.${decodeURIComponent(url.pathname)}`);
    if (!path.startsWith(root)) return json(res, { error: 'Forbidden' }, 403);
    const data = await readFile(path);
    const type = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json' }[extname(path)] || 'application/octet-stream';
    res.writeHead(200, { 'content-type': type });
    return res.end(data);
  } catch (error) {
    return json(res, { error: error.message }, 404);
  }
}).listen(port, '127.0.0.1', () => console.log(`Endpoint fixture server ready at ${origin}`));
