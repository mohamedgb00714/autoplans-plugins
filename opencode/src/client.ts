/**
 * Minimal JSON-RPC client for the autoplans.dev MCP endpoint.
 * Runs under Bun inside OpenCode, so plain fetch is fine (no CORS).
 */

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

const DEFAULT_ENDPOINT = 'https://autoplans.dev/api/v1/mcp';

export class AutoplansClient {
  private endpoint: string;
  private apiKey: string;

  constructor(apiKey?: string, endpoint?: string) {
    this.apiKey = apiKey ?? process.env.AUTOPLANS_API_KEY ?? '';
    this.endpoint = endpoint ?? process.env.AUTOPLANS_MCP_ENDPOINT ?? DEFAULT_ENDPOINT;
  }

  get configured(): boolean {
    return this.apiKey.trim().length > 0;
  }

  async call<T = unknown>(name: string, args: Record<string, unknown> = {}): Promise<ApiResponse<T>> {
    if (!this.configured) {
      return { success: false, error: 'AUTOPLANS_API_KEY is not set' };
    }

    let response: Response;
    try {
      response = await fetch(this.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: Date.now(),
          method: 'tools/call',
          params: { name, arguments: args },
        }),
      });
    } catch (error) {
      return { success: false, error: `Network error: ${(error as Error).message}` };
    }

    if (response.status === 401 || response.status === 403) {
      return { success: false, error: 'Invalid autoplans API key' };
    }
    if (!response.ok) {
      return { success: false, error: `HTTP ${response.status}` };
    }

    const payload = (await response.json()) as any;
    if (payload?.error) {
      return { success: false, error: payload.error.message ?? 'Unknown MCP error' };
    }

    const text = payload?.result?.content?.[0]?.text;
    if (typeof text !== 'string') {
      return { success: false, error: 'Invalid response format' };
    }
    try {
      return JSON.parse(text) as ApiResponse<T>;
    } catch {
      return { success: true, data: text as unknown as T };
    }
  }
}
