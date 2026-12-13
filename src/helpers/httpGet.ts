/**
 * @file Minimal JSON GET over the native `fetch`, used internally by the hooks.
 * Not exported from the package.
 */

/** Error thrown when the server answers with a non-2xx status. */
export class HttpError extends Error {
  readonly status: number;

  constructor(status: number, url: string) {
    super(`Request to ${url} failed with status ${status}`);
    this.name = 'HttpError';
    this.status = status;
  }
}

/**
 * GET a JSON resource. Rejects on network errors, non-2xx statuses and bodies that are not JSON.
 * Cookies are sent on same-origin requests; pass `credentials: 'include'` for cross-origin ones.
 */
export async function httpGet<T>(url: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: { Accept: 'application/json, text/plain, */*', ...init.headers },
  });
  if (!response.ok) {
    throw new HttpError(response.status, url);
  }
  return (await response.json()) as T;
}
