import axios from 'axios';
import app from '@/app/config/app.json';
import { env } from '@/app/config/env';
import { toApiError } from './error';

// Axios setup and the backend's response shapes. Errors live in ./error.ts.

export const httpClient = axios.create({
  baseURL: env.VITE_API_URL,
  timeout: app.api.timeoutMs,
});

// Every failure leaves the client as an ApiError, so callers never inspect axios errors.
// Auth is project-specific: add a request interceptor here for tokens, and handle
// "unauthorized" in the HTTP error handler wired in main.tsx.
httpClient.interceptors.response.use(undefined, (error: unknown) =>
  Promise.reject(toApiError(error)),
);

export interface Page<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  pageCount: number;
}

// Adapt this single function when a backend paginates in another shape
// (e.g. { data, meta: { total } } or { results, count }).
export function normalizePage<T>(
  raw: unknown,
  request: { page: number; pageSize: number },
): Page<T> {
  const body = (raw ?? {}) as Record<string, unknown>;
  const items = (body.items ?? body.data ?? body.results ?? []) as T[];
  const total = Number(body.total ?? body.count ?? items.length);
  return {
    items,
    total,
    page: request.page,
    pageSize: request.pageSize,
    pageCount: Math.max(1, Math.ceil(total / request.pageSize)),
  };
}
