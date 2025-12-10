// eslint-disable-next-line no-undef
type FetchRequestInit = RequestInit;
// eslint-disable-next-line no-undef
type FetchHeadersInit = HeadersInit;

interface ApiRequestOptions extends Omit<FetchRequestInit, "body" | "method"> {
  headers?: Record<string, string>;
}

const BASE_URL = import.meta.env.VITE_BACKEND_URL;

async function request<T>(
  endpoint: string,
  method: string,
  body?: unknown,
  options?: ApiRequestOptions
): Promise<T> {
  const url = endpoint.startsWith("http") ? endpoint : `${BASE_URL}${endpoint}`;

  const requestHeaders: FetchHeadersInit = {
    "Content-Type": "application/json",
    ...(options?.headers || {}),
  };

  const config: FetchRequestInit = {
    method,
    credentials: "include",
    headers: requestHeaders,
    ...options,
  };

  if (body) {
    config.body = typeof body === "string" ? body : JSON.stringify(body);
  }

  const response = await fetch(url, config);

  if (method === "GET" && response.status === 404) {
    return null as T;
  }

  if (!response.ok) {
    const error = await response
      .json()
      .catch(() => ({ message: response.statusText }));
    throw new Error(
      error.message ||
        `Failed to ${method.toLowerCase()}: ${response.statusText}`
    );
  }

  if (
    method === "DELETE" &&
    (response.status === 204 || response.headers.get("content-length") === "0")
  ) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export const $api = {
  get: <T>(endpoint: string, options?: ApiRequestOptions): Promise<T> => {
    return request<T>(endpoint, "GET", undefined, options);
  },

  post: <T>(
    endpoint: string,
    body?: unknown,
    options?: ApiRequestOptions
  ): Promise<T> => {
    return request<T>(endpoint, "POST", body, options);
  },

  put: <T>(
    endpoint: string,
    body?: unknown,
    options?: ApiRequestOptions
  ): Promise<T> => {
    return request<T>(endpoint, "PUT", body, options);
  },

  patch: <T>(
    endpoint: string,
    body?: unknown,
    options?: ApiRequestOptions
  ): Promise<T> => {
    return request<T>(endpoint, "PATCH", body, options);
  },

  delete: <T>(endpoint: string, options?: ApiRequestOptions): Promise<T> => {
    return request<T>(endpoint, "DELETE", undefined, options);
  },
};
