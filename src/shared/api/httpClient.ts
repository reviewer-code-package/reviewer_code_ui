import { ApiError } from '../models/ApiError';

const API_URL: string = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

type QueryValue = string | string[] | undefined;

function buildUrl(path: string, query: Record<string, QueryValue> = {}): string {
  const url = new URL(path, API_URL);
  Object.entries(query).forEach(([key, value]) => {
    const values = Array.isArray(value) ? value : value === undefined ? [] : [value];
    values.forEach((item) => url.searchParams.append(key, item));
  });
  return url.toString();
}

async function readErrorMessage(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { message?: string };
    return body.message ?? `Erreur HTTP ${response.status}`;
  } catch {
    return `Erreur HTTP ${response.status}`;
  }
}

async function request<T>(method: string, path: string, body?: unknown, query?: Record<string, QueryValue>): Promise<T> {
  const response = await fetch(buildUrl(path, query), {
    method,
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!response.ok) {
    throw new ApiError(response.status, await readErrorMessage(response));
  }
  return (await response.json()) as T;
}

export const httpClient = {
  get: <T>(path: string, query?: Record<string, QueryValue>) => request<T>('GET', path, undefined, query),
  post: <T>(path: string, body?: unknown) => request<T>('POST', path, body),
  patch: <T>(path: string, body?: unknown) => request<T>('PATCH', path, body),
};
