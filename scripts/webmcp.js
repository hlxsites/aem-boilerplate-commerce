import { getConfigValue, getHeaders } from '@dropins/tools/lib/aem/configs.js';
import { events } from '@dropins/tools/event-bus.js';
import { rootLink } from './commerce.js';

/**
 * Exposes the Commerce Shopper MCP tools to browser agents through WebMCP (document.modelContext),
 * and completes agent sign-in on the /agent/oauth/callback page.
 * Configure `commerce-webmcp-gateway` (or `commerce-webmcp-endpoint`) in the site config.
 * Does nothing, and makes no network calls, in browsers without WebMCP.
 */
export default async function loadWebMcp() {
  if (!getConfigValue('commerce-webmcp-gateway') && !getConfigValue('commerce-webmcp-endpoint')) return;

  const { mount } = await import('./commerce-webmcp/adapters/eds.js');
  await mount({
    deps: {
      getConfigValue,
      getHeaders,
      rootLink,
      events,
      refreshCart: async () => {
        const { refreshCart } = await import('@dropins/storefront-cart/api.js');
        return refreshCart();
      },
    },
  });
}
