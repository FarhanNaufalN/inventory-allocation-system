type HttpClientConfig = {
  baseUrl: string;
  defaultInit?: RequestInit;
};

export class HttpClient {
  private baseUrl: string;
  private defaultInit: RequestInit;

  constructor({ baseUrl, defaultInit = {} }: HttpClientConfig) {
    this.baseUrl = baseUrl.replace(/\/$/, "");
    this.defaultInit = defaultInit;
  }

  async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${path}`;

    const headers =
      init.body !== undefined
        ? {
            "Content-Type": "application/json",
            ...(this.defaultInit.headers || {}),
            ...(init.headers || {}),
          }
        : {
            ...(this.defaultInit.headers || {}),
            ...(init.headers || {}),
          };

    const response = await fetch(url, {
      ...this.defaultInit,
      ...init,
      headers,
    });

    const payload = await response.json().catch(() => ({}));

    if (!response.ok || payload?.success === false) {
      const message =
        payload?.message || `Request failed (${response.status})`;
      throw new Error(message);
    }

    return payload;
  }

  get<T>(path: string, init?: RequestInit) {
    return this.request<T>(path, { method: "GET", ...init });
  }

  mutate<T>(path: string, method: string, body?: unknown, init?: RequestInit) {
    return this.request<T>(path, {
      method,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      ...init,
    });
  }
}

export const createHttpClient = (config: HttpClientConfig) =>
  new HttpClient(config);


