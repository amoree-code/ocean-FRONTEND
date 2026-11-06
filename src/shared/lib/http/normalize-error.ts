import { isAxiosError } from 'axios';

type AppErrorCode =
  | 'network'
  | 'unauthorized'
  | 'forbidden'
  | 'not_found'
  | 'validation'
  | 'server'
  | 'unknown';

export interface AppError {
  code: AppErrorCode;
  status?: number;
  /** Field -> message, when the backend reports validation problems. */
  fieldErrors?: Record<string, string>;
}

function codeFromStatus(status: number): AppErrorCode {
  if (status === 401) return 'unauthorized';
  if (status === 403) return 'forbidden';
  if (status === 404) return 'not_found';
  if (status === 400 || status === 409 || status === 422) return 'validation';
  if (status >= 500) return 'server';
  return 'unknown';
}

// Adapt this single function when a backend reports errors in another shape.
export function normalizeError(error: unknown): AppError {
  if (isAxiosError(error)) {
    if (!error.response) return { code: 'network' };
    const { status, data } = error.response;
    const fieldErrors =
      data && typeof data === 'object' && 'errors' in data && typeof data.errors === 'object'
        ? (data.errors as Record<string, string>)
        : undefined;
    return { code: codeFromStatus(status), status, fieldErrors };
  }
  return { code: 'unknown' };
}

/** Translation key for an error. Raw backend messages are never shown. */
export function errorMessageKey(error: unknown): `errors:${AppErrorCode}` {
  return `errors:${normalizeError(error).code}`;
}
