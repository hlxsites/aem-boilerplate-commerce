/* global globalThis */
/*
 * Runs on the storefront `/agent/oauth/callback` page. Relays `code` + `state` to the WebMCP
 * gateway (which forwards them server-to-server to the Auth Server) and returns to the page that
 * started sign-in.
 */
import {
  KEYS, getSessionId, readJson, writeJson,
} from './session.js';

export async function handleOAuthCallback({
  gatewayUrl,
  fallbackUrl = '/',
  location = globalThis.location,
  storage = globalThis.sessionStorage,
  fetch: fetchImpl = globalThis.fetch?.bind(globalThis),
  render = (msg) => { if (globalThis.document?.body) globalThis.document.body.textContent = msg; },
} = {}) {
  const params = new URL(location.href).searchParams;
  const code = params.get('code');
  const state = params.get('state');
  const error = params.get('error');
  const pending = readJson(KEYS.pending, storage);
  const sameOrigin = (u) => new URL(u, location.href).origin === new URL(location.href).origin;
  const returnUrl = pending?.returnUrl && sameOrigin(pending.returnUrl)
    ? pending.returnUrl
    : fallbackUrl;

  if (error || !code || !state) {
    writeJson(KEYS.pending, null, storage);
    render(`Sign-in was not completed (${error || 'missing code'}). Returning…`);
    location.replace(returnUrl);
    return { ok: false, error: error || 'missing_code' };
  }
  if (pending?.state && pending.state !== state) {
    render('Sign-in state mismatch. Returning…');
    location.replace(returnUrl);
    return { ok: false, error: 'state_mismatch' };
  }
  if (!gatewayUrl) {
    render('Sign-in gateway is not configured.');
    return { ok: false, error: 'no_gateway' };
  }

  render('Completing sign-in…');
  let ok = false;
  try {
    const res = await fetchImpl(new URL('oauth/forward', gatewayUrl.replace(/\/?(mcp)?\/?$/, '/')).href, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Session-Id': getSessionId(storage) },
      body: JSON.stringify({ code, state }),
    });
    ok = res.ok;
  } catch {
    ok = false;
  }
  if (ok) storage.setItem(KEYS.authed, 'true');
  render(ok ? 'Signed in. Returning…' : 'Sign-in could not be completed. Returning…');
  location.replace(returnUrl);
  return { ok };
}
