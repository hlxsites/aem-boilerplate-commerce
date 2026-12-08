/* global globalThis */
/* Per-tab state kept in sessionStorage.
 * The browser never holds shopper tokens, only an X-Session-Id. */

export const KEYS = {
  session: 'commerce_webmcp_session_id',
  authed: 'commerce_webmcp_authed',
  pending: 'commerce_webmcp_pending_auth',
  tools: 'commerce_webmcp_tools',
  guestCart: 'commerce_webmcp_guest_cart',
};

export const SESSION_ID_PATTERN = /^[A-Za-z0-9._-]{32,128}$/;

function store(storage) {
  return storage || globalThis.sessionStorage;
}

export function newSessionId(crypto = globalThis.crypto) {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export function getSessionId(storage) {
  const s = store(storage);
  let id = s.getItem(KEYS.session);
  if (!id || !SESSION_ID_PATTERN.test(id)) {
    id = newSessionId();
    s.setItem(KEYS.session, id);
  }
  return id;
}

/** Called when the page signs out: tokens bound to the old session become unreachable. */
export function rotateSession(storage) {
  const s = store(storage);
  [KEYS.session, KEYS.authed, KEYS.pending, KEYS.guestCart].forEach((k) => s.removeItem(k));
  return getSessionId(s);
}

export function readJson(key, storage) {
  try {
    return JSON.parse(store(storage).getItem(key) || 'null');
  } catch {
    return null;
  }
}

export function writeJson(key, value, storage) {
  if (value === undefined || value === null) store(storage).removeItem(key);
  else store(storage).setItem(key, JSON.stringify(value));
}
