/* Overlay applied to Shopper MCP tools before they are registered as WebMCP tools (D6). */

export const INJECTED_ARGS = ['cart_id', 'auth_token'];
export const DEFAULT_HIDDEN = ['create_payment_order'];
export const DEFAULT_MAX_OUTPUT = 1500;

const READ_ONLY = /^(get_|list_|search|find_|product_|fetch_)|_search$|recommendations/;
const CATALOG = /product|search|categor|recommend|catalog/;
const CART_MUTATION = /^(add|update|remove|apply|merge|clear|set_cart|create_(empty_)?cart)|_to_cart$|cart_items?$|coupon/;
const CHECKOUT = /^set_(shipping|billing|payment|guest)/;

export function classify(name) {
  if (name === 'place_order') return 'order';
  if (name === 'get_cart') return 'view-cart';
  if (/^(get_|list_|search)/.test(name)) return 'read';
  if (CHECKOUT.test(name)) return 'checkout';
  if (CART_MUTATION.test(name)) return 'cart';
  if (READ_ONLY.test(name)) return 'read';
  return 'other';
}

function stripProps(schema) {
  if (!schema || typeof schema !== 'object') return { type: 'object', properties: {} };
  const properties = { ...(schema.properties || {}) };
  INJECTED_ARGS.forEach((k) => delete properties[k]);
  const out = { ...schema, type: 'object', properties };
  if (Array.isArray(schema.required)) {
    out.required = schema.required.filter((k) => !INJECTED_ARGS.includes(k));
  }
  return out;
}

export function isAllowed(name, { allow, deny, hidden = DEFAULT_HIDDEN } = {}) {
  if (hidden.includes(name)) return false;
  if (deny?.includes(name)) return false;
  if (allow?.length) return allow.includes(name);
  return true;
}

/** Maps an MCP tool descriptor to a WebMCP tool descriptor (without `execute`). */
export function toWebMcpTool(tool, { prefix = '' } = {}) {
  const kind = classify(tool.name);
  const annotations = {};
  if (kind === 'read' || kind === 'view-cart' || tool.annotations?.readOnlyHint) annotations.readOnlyHint = true;
  if (kind === 'order') annotations.consequentialHint = true;
  if (CATALOG.test(tool.name)) annotations.untrustedContentHint = true;
  return {
    name: `${prefix}${tool.name}`,
    title: tool.title || tool.annotations?.title,
    description: tool.description || tool.name,
    inputSchema: stripProps(tool.inputSchema),
    annotations,
    kind,
    acceptsCartId: Boolean(tool.inputSchema?.properties?.cart_id),
  };
}

export function textOf(result) {
  if (result?.structuredContent) return JSON.stringify(result.structuredContent);
  return (result?.content || [])
    .filter((c) => c.type === 'text')
    .map((c) => c.text)
    .join('\n');
}

/** Parses the JSON payload of a tool result, if any. */
export function payloadOf(result) {
  if (result?.structuredContent && typeof result.structuredContent === 'object') return result.structuredContent;
  const text = textOf(result);
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

export function authRequiredOf(result) {
  if (!result?.isError) return undefined;
  const p = payloadOf(result);
  return p?.error === 'auth_required' && p.authorizationUrl ? p : undefined;
}

export function trim(text, max = DEFAULT_MAX_OUTPUT) {
  if (text.length <= max) return text;
  return `${text.slice(0, max)}… [truncated ${text.length - max} chars]`;
}
