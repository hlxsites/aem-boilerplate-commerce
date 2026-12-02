const { origin, pathname } = window.location;
const toolsOrigin = 'https://experience-playground--storefront-tools--adobe-commerce.preview.da.live';
const bridgeUrl = `${toolsOrigin}/tools/experience-playground/playground-bridge.js?v=hosted-category-5`;
const version = 1;
const params = new URLSearchParams(window.location.search);
const referrerOrigin = document.referrer ? new URL(document.referrer).origin : '';
const status = document.querySelector('[role="status"]');
const pathPattern = /^\/(?:(?:[a-z]{2}(?:-[a-z]{2})?)\/)?(?:(?:checkout|cart|wishlist)(?:\.html)?|customer\/(?:login|create|forgotpassword|account|orders|order-details|address))\/?$|^\/products\/[\w-]+\/[\w-]+\/?$/;
const categoryPathPattern = /^\/[\w-]+(?:\/[\w-]+)*(?:\.html)?\/?$/;
const categoryPreview = params.get('page') === 'plp';
const autoCategory = categoryPreview && params.get('auto-category') === '1';
const messageTypes = new Set([
  'ready', 'progress', 'prepared', 'rendered', 'updated', 'blocked', 'error', 'screenshot', 'screenshot-error', 'diagnostics', 'accessibility', 'accessibility-error', 'docs',
].map((type) => `playground:${type}`));

function previewPath(value) {
  const url = new URL(value, origin);
  const pattern = categoryPreview ? categoryPathPattern : pathPattern;
  if (url.origin !== origin || !pattern.test(url.pathname) || url.hash) {
    throw new Error('Unsupported storefront preview path.');
  }
  return `${url.pathname}${url.search}`;
}

function report(error, parentOrigin) {
  if (status.isConnected) status.textContent = error.message;
  console.error(error);
  window.parent.postMessage({ type: 'playground:error', message: error.message, version }, parentOrigin);
}

async function loadStorefront() {
  if (!window.credentialless || referrerOrigin !== origin) {
    throw new Error('The storefront preview requires an isolated Chrome iframe.');
  }
  let path = params.get('path');
  if (autoCategory) {
    const locale = path?.match(/^\/([a-z]{2}(?:-[a-z]{2})?)\/?$/)?.[1] || '';
    const { default: discoverPlpCategory } = await import(`${toolsOrigin}/tools/experience-playground/plp-category.js?v=hosted-category-1`);
    path = await discoverPlpCategory(origin, locale);
  }
  path = previewPath(path);
  const response = await fetch(path, { credentials: 'omit', redirect: 'error' });
  if (!response.ok) throw new Error(`Could not load ${path} (HTTP ${response.status}).`);
  const html = new DOMParser().parseFromString(await response.text(), 'text/html');
  if (categoryPreview && !html.querySelector('main .product-list-page')) {
    throw new Error(`${path} does not contain a Product List Page block.`);
  }
  const modules = [...html.querySelectorAll('script[type="module"]')];
  if (!modules.some((script) => script.getAttribute('src') === '/scripts/aem.js')) {
    throw new Error('The storefront bootstrap script was not found.');
  }
  // Keep the import map, but hold the storefront modules until the bridge is installed.
  html.querySelectorAll('script[type="speculationrules"]').forEach((script) => script.remove());
  modules.forEach((script) => script.remove());
  window.history.replaceState(null, '', path);
  document.open();
  document.write(`<!doctype html>${html.documentElement.outerHTML}`);
  document.close();

  const { default: storefrontCanStart } = await import(bridgeUrl);
  if (document.documentElement.dataset.playgroundBridge !== 'ready' || !storefrontCanStart) {
    throw new Error('The shared preview bridge did not initialize.');
  }
  if (!(await storefrontCanStart)) return;
  modules.forEach((original) => {
    const script = document.createElement('script');
    script.type = 'module';
    script.async = false;
    script.nonce = original.nonce;
    if (original.src) script.src = original.getAttribute('src');
    else script.textContent = original.textContent;
    document.head.append(script);
  });
}

// Locales come from the multistore root paths of the storefront config, e.g. "/es/".
async function readLocales() {
  try {
    const response = await fetch('/config.json', { credentials: 'omit', redirect: 'error' });
    const { public: stores = {} } = await response.json();
    return Object.keys(stores)
      .map((key) => key.match(/^\/([a-z]{2}(?:-[a-z]{2})?)\/?$/)?.[1])
      .filter(Boolean);
  } catch {
    return [];
  }
}

async function detectLanguages(requested) {
  const names = Array.isArray(requested) ? requested.filter((name) => /^[\w-]+$/.test(name)).slice(0, 20) : ['global'];
  return Promise.all(['', ...await readLocales()].map(async (code) => {
    const results = await Promise.all(names.map(async (name) => {
      try {
        const path = `${code ? `/${code}` : ''}/placeholders/${name}.json`;
        const result = await fetch(path, { method: 'HEAD', credentials: 'omit', redirect: 'error' });
        return result.ok ? name : null;
      } catch {
        return null;
      }
    }));
    return { code, names: results.filter(Boolean) };
  }));
}

function embedPreview() {
  if (!('credentialless' in HTMLIFrameElement.prototype)) {
    throw new Error('Open the preview in Chrome to isolate it from your shopping session.');
  }
  let frame;
  const open = (path) => {
    const url = new URL(pathname, origin);
    url.searchParams.set('frame', '1');
    url.searchParams.set('path', autoCategory && path === '/' ? '/' : previewPath(path));
    if (autoCategory) url.searchParams.set('auto-category', '1');
    if (categoryPreview) url.searchParams.set('page', 'plp');
    frame = document.createElement('iframe');
    frame.credentialless = true;
    frame.setAttribute('sandbox', 'allow-same-origin allow-scripts');
    frame.title = 'Storefront scenario';
    frame.referrerPolicy = 'origin';
    frame.name = `commerce-playground-hosted:${origin}`;
    frame.src = url.href;
    document.body.replaceChildren(frame);
  };
  window.addEventListener('message', ({ origin: sender, source, data }) => {
    if (sender === origin && source === frame.contentWindow) {
      if (messageTypes.has(data?.type)) {
        window.parent.postMessage({ ...data, version }, toolsOrigin);
      } else if (data?.type === 'playground:navigate') {
        try {
          open(data.path);
        } catch (error) {
          report(error, toolsOrigin);
        }
      }
    } else if (sender === toolsOrigin && source === window.parent && data?.version === version) {
      if (['playground:prepare', 'playground:scenario', 'playground:overlays', 'playground:screenshot', 'playground:accessibility'].includes(data.type)) {
        frame.contentWindow.postMessage(data, origin);
      } else if (data.type === 'playground:detect-languages') {
        detectLanguages(data.names).then((languages) => {
          window.parent.postMessage({ type: 'playground:languages', version, languages }, toolsOrigin);
        });
      }
    }
  });
  open(params.get('path'));
  window.parent.postMessage({ type: 'playground:helper-ready', version }, toolsOrigin);
}

if (window.location.hostname.endsWith('.aem.page') && window.parent !== window) {
  if (params.get('frame') === '1' && referrerOrigin === origin) {
    loadStorefront().catch((error) => report(error, origin));
  } else if (referrerOrigin === toolsOrigin) {
    try {
      if (params.get('v') !== String(version)) throw new Error('Unsupported preview helper version.');
      embedPreview();
    } catch (error) {
      report(error, toolsOrigin);
    }
  }
}
