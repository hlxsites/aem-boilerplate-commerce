/* global globalThis */
/*
 * Default Edge Delivery Services adapter. Merchants may override any member:
 *   mount({ deps, adapter: { confirm: myDialog } })
 * Boilerplate functions are injected through `deps`, so this module has no storefront import paths.
 */
import { getSessionId } from '../session.js';

export const CART_COOKIE = 'DROPIN__CART__CART-ID';
export const CART_SESSION_KEY = 'DROPINS_CART_ID';
export const AUTH_COOKIE = 'auth_dropin_user_token';
export const CALLBACK_PATH = '/agent/oauth/callback';

/** config.json keys (public.default.*) read by the adapter. */
export const CONFIG_KEYS = { endpoint: 'commerce-webmcp-endpoint', gateway: 'commerce-webmcp-gateway' };

export function readCookie(name, doc = globalThis.document) {
  const match = doc.cookie.split('; ').find((c) => c.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : undefined;
}

/** Maps `headers.cs.Magento-*` / `headers.all.*` config to Shopper MCP X-* store headers. */
export function storeHeaders(getHeaders) {
  const h = { ...getHeaders('all'), ...getHeaders('cs') };
  const map = {
    'Magento-Environment-Id': 'X-Environment-Id',
    'Magento-Website-Code': 'X-Website-Code',
    'Magento-Store-Code': 'X-Store-Code',
    'Magento-Store-View-Code': 'X-Store-View-Code',
    'Magento-Customer-Group': 'X-Customer-Group',
  };
  const out = {};
  Object.entries(map).forEach(([from, to]) => {
    if (h[from]) out[to] = h[from];
  });
  return out;
}

function defaultConfirm(message, doc = globalThis.document) {
  return new Promise((resolve) => {
    const dialog = doc.createElement('dialog');
    dialog.className = 'commerce-webmcp-confirm';
    const p = doc.createElement('p');
    p.textContent = message;
    const yes = doc.createElement('button');
    yes.textContent = 'Place order';
    yes.className = 'button';
    const no = doc.createElement('button');
    no.textContent = 'Cancel';
    no.className = 'button secondary';
    const done = (v) => { dialog.close(); dialog.remove(); resolve(v); };
    yes.addEventListener('click', () => done(true));
    no.addEventListener('click', () => done(false));
    dialog.addEventListener('cancel', () => done(false));
    dialog.append(p, yes, no);
    doc.body.append(dialog);
    dialog.showModal();
  });
}

/**
 * @param {object} deps boilerplate functions, injected to avoid hard import paths
 * @param {(key:string)=>any} deps.getConfigValue
 * @param {(scope:string)=>Record<string,string>} deps.getHeaders
 * @param {(path:string)=>string} deps.rootLink
 * @param {{ on: Function }} [deps.events] drop-in event bus
 * @param {() => Promise<any>} [deps.refreshCart] e.g. cart drop-in `refreshCart`
 */
export function createEdsAdapter({
  getConfigValue, getHeaders, rootLink, events, refreshCart,
}) {
  const doc = globalThis.document;
  return {
    getConfig() {
      const endpoint = getConfigValue(CONFIG_KEYS.gateway) || getConfigValue(CONFIG_KEYS.endpoint);
      return endpoint ? { endpoint, headers: storeHeaders(getHeaders) } : undefined;
    },
    rootLink,
    getCartId: () => readCookie(CART_COOKIE)
      || sessionStorage.getItem(CART_SESSION_KEY)
      || undefined,
    setCartId(id) {
      doc.cookie = `${CART_COOKIE}=${encodeURIComponent(id)}; path=/; max-age=2592000; SameSite=Lax; Secure`;
      sessionStorage.setItem(CART_SESSION_KEY, id);
    },
    clearCartId() {
      doc.cookie = `${CART_COOKIE}=; path=/; max-age=0; SameSite=Lax; Secure`;
      sessionStorage.removeItem(CART_SESSION_KEY);
    },
    isSignedIn: () => Boolean(readCookie(AUTH_COOKIE)),
    refreshCart,
    reload: () => globalThis.location.reload(),
    navigate: (url) => globalThis.location.assign(url),
    currentUrl: () => globalThis.location.href,
    confirm: (message) => defaultConfirm(message, doc),
    onSignOut(cb) {
      if (!events?.on) return undefined;
      let last = Boolean(readCookie(AUTH_COOKIE));
      const sub = events.on('authenticated', (authenticated) => {
        if (last && !authenticated) cb();
        last = Boolean(authenticated);
      }, { eager: false });
      return () => sub?.off?.();
    },
  };
}

/**
 * EDS mount point, called from `loadDelayed()` with boilerplate dependencies:
 *   mount({ deps: { getConfigValue, getHeaders, rootLink, events, refreshCart } })
 * On the OAuth callback page it completes sign-in; elsewhere it registers the WebMCP tools.
 */
export async function mount({ deps, adapter: adapterOverrides, ...options } = {}) {
  const { getConfigValue, rootLink } = deps;

  if (globalThis.location.pathname === rootLink(CALLBACK_PATH)) {
    const { handleOAuthCallback } = await import('../oauth-callback.js');
    await handleOAuthCallback({ gatewayUrl: getConfigValue(CONFIG_KEYS.gateway), fallbackUrl: rootLink('/') });
    return undefined;
  }

  const { initWebMcp, isSupported } = await import('../index.js');
  if (!isSupported()) return undefined;

  getSessionId();
  const adapter = { ...createEdsAdapter(deps), ...(adapterOverrides || {}) };
  return initWebMcp({ ...options, adapter });
}
