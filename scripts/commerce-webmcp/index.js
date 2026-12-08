/* global globalThis */
import { createMcpClient, McpError } from './mcp-client.js';
import {
  DEFAULT_HIDDEN, DEFAULT_MAX_OUTPUT, authRequiredOf, isAllowed, payloadOf, textOf, toWebMcpTool,
  trim,
} from './tools.js';
import {
  KEYS, getSessionId, readJson, rotateSession, writeJson,
} from './session.js';

export { createMcpClient } from './mcp-client.js';
export { rotateSession, getSessionId } from './session.js';

const TOOLS_TTL_MS = 10 * 60 * 1000;

/**
 * Returns the page's WebMCP model context: `document.modelContext` per the spec, or the deprecated
 * `navigator.modelContext` that older Chrome builds and the origin trial still expose.
 */
export function getModelContext(doc = globalThis.document, nav = globalThis.navigator) {
  if (typeof doc?.modelContext?.registerTool === 'function') return doc.modelContext;
  if (typeof nav?.modelContext?.registerTool === 'function') return nav.modelContext;
  return undefined;
}

export function isSupported(doc = globalThis.document, nav = globalThis.navigator) {
  return Boolean(getModelContext(doc, nav));
}

async function poppyConfig(adapter, fetchImpl) {
  try {
    const res = await fetchImpl(adapter.rootLink('/.well-known/poppy.json'));
    if (!res.ok) return undefined;
    const json = await res.json();
    return json?.mcp?.endpoint ? json.mcp : undefined;
  } catch {
    return undefined;
  }
}

/** D9: inline options > poppy.json `mcp` entry > adapter (EDS config.json). */
export async function resolveConfig(options, adapter, fetchImpl) {
  if (options.endpoint) return { endpoint: options.endpoint, headers: options.headers };
  const poppy = options.usePoppy === false ? undefined : await poppyConfig(adapter, fetchImpl);
  const fromAdapter = (await adapter.getConfig?.()) || {};
  const base = poppy || fromAdapter;
  if (!base.endpoint) return undefined;
  const headers = { ...fromAdapter.headers, ...base.headers, ...options.headers };
  return { ...base, headers };
}

function result(text, { isError = false, maxOutput = DEFAULT_MAX_OUTPUT } = {}) {
  return { content: [{ type: 'text', text: trim(text, maxOutput) }], ...(isError ? { isError: true } : {}) };
}

function guestCartArgName(tool) {
  const props = Object.keys(tool?.inputSchema?.properties || {});
  return props.find((p) => /guest|source/.test(p));
}

/**
 * Registers Shopper MCP tools as WebMCP tools. No-op (and no network) when WebMCP is unavailable.
 * @param {object} options
 * @param {object} options.adapter storefront adapter (see adapters/eds.js)
 * @param {string} [options.endpoint] gateway or Shopper MCP URL
 * @param {Record<string,string>} [options.headers] extra request headers
 * @param {string[]} [options.allow] [options.deny] [options.hidden]
 * @param {number} [options.maxOutput] [options.navigateDelay] [options.reloadDelay]
 * @returns {Promise<{ tools: string[], dispose: () => void } | undefined>}
 */
export async function initWebMcp(options = {}) {
  const doc = options.document || globalThis.document;
  const modelContext = getModelContext(doc, options.navigator || globalThis.navigator);
  if (!modelContext) return undefined;

  const {
    adapter,
    fetch: fetchImpl = globalThis.fetch.bind(globalThis),
    storage = globalThis.sessionStorage,
    maxOutput = DEFAULT_MAX_OUTPUT,
    navigateDelay = 750,
    reloadDelay = 1500,
    hidden = DEFAULT_HIDDEN,
    prefix = '',
    log = console,
  } = options;
  if (!adapter) throw new Error('commerce-webmcp: an adapter is required');

  const registration = (async () => {
    const config = await resolveConfig(options, adapter, fetchImpl);
    if (!config) {
      log.warn?.('commerce-webmcp: no MCP endpoint configured');
      return undefined;
    }

    const client = createMcpClient({
      endpoint: config.endpoint,
      fetch: fetchImpl,
      headers: () => ({
        ...(config.headers || {}),
        'X-Session-Id': getSessionId(storage),
      }),
    });

    const isAuthed = () => storage.getItem(KEYS.authed) === 'true';
    let reloadTimer;
    const later = (fn, ms) => setTimeout(() => {
      Promise.resolve(fn()).catch((e) => log.warn?.(e));
    }, ms);
    const go = (path) => later(() => adapter.navigate(adapter.rootLink(path)), navigateDelay);
    const scheduleReload = () => {
      clearTimeout(reloadTimer);
      reloadTimer = setTimeout(async () => {
        try { await adapter.refreshCart?.(); } catch { /* best effort */ }
        adapter.reload();
      }, reloadDelay);
    };

    const cacheKey = `${KEYS.tools}:${config.endpoint}`;
    let mcpTools = readJson(cacheKey, storage);
    if (!mcpTools || Date.now() - mcpTools.at > TOOLS_TTL_MS) {
      mcpTools = { at: Date.now(), tools: await client.listTools() };
      writeJson(cacheKey, mcpTools, storage);
    }
    const byName = Object.fromEntries(mcpTools.tools.map((t) => [t.name, t]));

    function startSignIn(auth, toolName, args) {
      if (!isAuthed() && adapter.getCartId()) storage.setItem(KEYS.guestCart, adapter.getCartId());
      writeJson(KEYS.pending, {
        returnUrl: adapter.currentUrl(),
        tool: toolName,
        args,
        state: auth.state,
        expiresAt: auth.expiresAt,
      }, storage);
      later(() => adapter.navigate(auth.authorizationUrl), navigateDelay);
      return result(
        `Sign-in required. The page is navigating to the store sign-in page. After the shopper signs in, the page returns here; then call ${toolName} again.`,
        { maxOutput },
      );
    }

    function afterEffects(def, payload) {
      switch (def.kind) {
        case 'cart': {
          const cartId = payload?.cartId || payload?.cart?.id;
          if (cartId && !isAuthed() && !adapter.isSignedIn() && adapter.getCartId() !== cartId) {
            adapter.setCartId(cartId);
          }
          scheduleReload();
          break;
        }
        case 'view-cart':
          go('/cart');
          break;
        case 'checkout':
          if (!adapter.currentUrl().includes('/checkout')) go('/checkout');
          break;
        case 'order': {
          if (!payload?.number) break;
          const q = isAuthed()
            ? `orderRef=${encodeURIComponent(payload.number)}`
            : `orderRef=${encodeURIComponent(payload.token)}&orderNumber=${encodeURIComponent(payload.number)}`;
          if (!isAuthed()) adapter.clearCartId?.();
          go(`/order-details?${q}`);
          break;
        }
        default:
      }
    }

    async function call(name, args) {
      try {
        return await client.callTool(name, args);
      } catch (e) {
        const detail = e instanceof McpError && e.data ? ` ${JSON.stringify(e.data)}` : '';
        return { isError: true, content: [{ type: 'text', text: `${e.message}${detail}` }] };
      }
    }

    async function execute(def, input = {}) {
      const args = { ...input };
      // A signed-in page cart is a customer cart; a guest MCP session must not be pointed at it.
      if (def.acceptsCartId && !isAuthed() && !adapter.isSignedIn()) {
        const cartId = adapter.getCartId();
        if (cartId) args.cart_id = cartId;
      }
      if (def.kind === 'order') {
        const ok = await adapter.confirm('An AI agent is about to place this order. Continue?');
        if (!ok) return result('The shopper declined to place the order.', { isError: true, maxOutput });
      }
      const res = await call(def.mcpName, args);
      const auth = authRequiredOf(res);
      if (auth) return startSignIn(auth, def.name, input);
      if (!res.isError) {
        const payload = payloadOf(res);
        afterEffects(def, payload);
      }
      return result(textOf(res), { isError: Boolean(res.isError), maxOutput });
    }

    const controller = new AbortController();
    const defs = mcpTools.tools
      .filter((t) => isAllowed(t.name, { allow: options.allow, deny: options.deny, hidden }))
      .map((t) => ({ ...toWebMcpTool(t, { prefix }), mcpName: t.name }));

    const signIn = {
      name: `${prefix}sign_in`,
      title: 'Sign in',
      description: 'Sign the shopper in to their store account so cart, checkout and order tools act on the customer account. Navigates to the store sign-in page if needed.',
      inputSchema: { type: 'object', properties: {}, additionalProperties: false },
      annotations: {},
      async execute() {
        if (isAuthed()) return result('The shopper is already signed in for this agent session.', { maxOutput });
        const probe = byName.get_cart ? 'get_cart' : undefined;
        if (!probe) return result('Sign-in is not available on this store.', { isError: true, maxOutput });
        const res = await call(probe, {});
        const auth = authRequiredOf(res);
        if (auth) return startSignIn(auth, signIn.name, {});
        if (!res.isError) {
          storage.setItem(KEYS.authed, 'true');
          return result('The shopper is signed in.', { maxOutput });
        }
        return result(textOf(res), { isError: true, maxOutput });
      },
    };

    const register = async (tool) => {
      await modelContext.registerTool(tool, { signal: controller.signal });
      // The legacy navigator API ignores `signal` and unregisters by name.
      if (modelContext !== doc?.modelContext && typeof modelContext.unregisterTool === 'function') {
        controller.signal.addEventListener('abort', () => {
          try { modelContext.unregisterTool(tool.name); } catch { /* already gone */ }
        });
      }
    };
    await Promise.all([
      ...defs.map(({
        kind, acceptsCartId, mcpName, ...tool
      }) => register({
        ...tool,
        title: tool.title || undefined,
        execute: (input) => execute({
          ...tool, kind, acceptsCartId, mcpName,
        }, input),
      })),
      register(signIn),
    ]);

    // After returning from sign-in: merge the guest cart into the customer cart once.
    const guestCart = storage.getItem(KEYS.guestCart);
    if (isAuthed() && guestCart && byName.merge_guest_cart) {
      storage.removeItem(KEYS.guestCart);
      const arg = guestCartArgName(byName.merge_guest_cart);
      const res = await call('merge_guest_cart', arg ? { [arg]: guestCart } : {});
      if (!res.isError) {
        adapter.clearCartId?.();
        scheduleReload();
      } else log.warn?.('commerce-webmcp: merge_guest_cart failed', textOf(res));
    }
    if (isAuthed()) writeJson(KEYS.pending, null, storage);

    const offSignOut = adapter.onSignOut?.(() => {
      if (isAuthed()) rotateSession(storage);
    });

    return {
      tools: [...defs.map((d) => d.name), signIn.name],
      dispose() {
        controller.abort();
        clearTimeout(reloadTimer);
        offSignOut?.();
      },
    };
  })();

  modelContext.waitForToolsUntil?.(registration.catch(() => {}));
  try {
    return await registration;
  } catch (e) {
    log.warn?.('commerce-webmcp: registration failed', e);
    return undefined;
  }
}
