/* global globalThis */
export const PROTOCOL_VERSION = '2025-06-18';

export class McpError extends Error {
  constructor(message, { code, status, data } = {}) {
    super(message);
    this.name = 'McpError';
    this.code = code;
    this.status = status;
    this.data = data;
  }
}

/** Extracts JSON-RPC messages from an SSE body (`data:` lines joined per event). */
export function parseSse(text) {
  const messages = [];
  text.split(/\r?\n\r?\n/).forEach((block) => {
    const data = block
      .split(/\r?\n/)
      .filter((line) => line.startsWith('data:'))
      .map((line) => line.slice(5).replace(/^ /, ''))
      .join('\n');
    if (!data) return;
    try {
      messages.push(JSON.parse(data));
    } catch {
      // ignore keep-alives and non-JSON events
    }
  });
  return messages;
}

/**
 * Minimal stateless Streamable HTTP MCP client (POST only, no Mcp-Session-Id).
 * @param {object} opts
 * @param {string} opts.endpoint
 * @param {() => Record<string,string>|Promise<Record<string,string>>} [opts.headers]
 * @param {typeof fetch} [opts.fetch]
 */
export function createMcpClient({
  endpoint, headers = () => ({}), fetch: fetchImpl = globalThis.fetch,
}) {
  let nextId = 1;
  let initialized = null;

  async function rpc(method, params, { notification = false } = {}) {
    const id = notification ? undefined : nextId;
    if (!notification) nextId += 1;
    const body = {
      jsonrpc: '2.0', method, ...(params ? { params } : {}), ...(notification ? {} : { id }),
    };
    const res = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/event-stream',
        'MCP-Protocol-Version': PROTOCOL_VERSION,
        ...(await headers()),
      },
      body: JSON.stringify(body),
    });
    if (notification) return undefined;
    const text = await res.text();
    if (!res.ok) {
      let data;
      try { data = JSON.parse(text); } catch { data = text; }
      throw new McpError(`MCP HTTP ${res.status}`, { status: res.status, data });
    }
    const type = res.headers.get('content-type') || '';
    const messages = type.includes('text/event-stream') ? parseSse(text) : [JSON.parse(text)];
    const reply = messages.find((m) => m && m.id === id) || messages.find((m) => m && ('result' in m || 'error' in m));
    if (!reply) throw new McpError('MCP: no JSON-RPC response', { status: res.status, data: text });
    if (reply.error) {
      const { message, code, data } = reply.error;
      throw new McpError(message, { code, data });
    }
    return reply.result;
  }

  function initialize() {
    if (!initialized) {
      initialized = rpc('initialize', {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: {},
        clientInfo: { name: 'commerce-webmcp', version: '0.1.0-poc' },
      }).then(async (result) => {
        await rpc('notifications/initialized', undefined, { notification: true }).catch(() => {});
        return result;
      }).catch((e) => {
        initialized = null;
        throw e;
      });
    }
    return initialized;
  }

  return {
    initialize,
    async listTools() {
      await initialize();
      const tools = [];
      let cursor;
      do {
        // eslint-disable-next-line no-await-in-loop
        const page = await rpc('tools/list', cursor ? { cursor } : {});
        tools.push(...(page.tools || []));
        cursor = page.nextCursor;
      } while (cursor);
      return tools;
    },
    async callTool(name, args = {}) {
      await initialize();
      return rpc('tools/call', { name, arguments: args });
    },
  };
}
