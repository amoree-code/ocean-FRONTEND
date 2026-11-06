import { isAxiosError } from 'axios';

// Everything about a failed request, in one place: the error type, what users read, how the
// backend's error shape is read, and what the app does with an error nobody handled.

export type ApiErrorCode =
  | 'network'
  | 'timeout'
  | 'canceled'
  | 'unauthorized'
  | 'forbidden'
  | 'not_found'
  | 'conflict'
  | 'validation'
  | 'rate_limited'
  | 'server'
  | 'unknown';

/** What users read. Raw backend messages are never shown; edit the wording here, once. */
const errorMessages: Record<ApiErrorCode, string> = {
  network: 'Cannot reach the server. Check your connection.',
  timeout: 'The server took too long to answer. Try again.',
  canceled: 'The request was canceled.',
  unauthorized: 'Your session has expired. Please sign in again.',
  forbidden: 'You are not allowed to do this.',
  not_found: 'The requested item was not found.',
  conflict: 'This conflicts with the current data. Reload and try again.',
  validation: 'Some values are invalid.',
  rate_limited: 'Too many requests. Wait a moment and try again.',
  server: 'The server had a problem. Try again later.',
  unknown: 'Something went wrong.',
};

/** The only error type services and queries throw. Build one with `toApiError`. */
export class ApiError extends Error {
  readonly code: ApiErrorCode;
  readonly status?: number;
  /** Field -> message, when the backend reports validation problems. */
  readonly fieldErrors?: Record<string, string>;
  /** Backend request id, when it sends one: useful in support requests. */
  readonly requestId?: string;

  constructor(init: {
    code: ApiErrorCode;
    status?: number;
    fieldErrors?: Record<string, string>;
    requestId?: string;
  }) {
    super(errorMessages[init.code]);
    this.name = 'ApiError';
    this.code = init.code;
    this.status = init.status;
    this.fieldErrors = init.fieldErrors;
    this.requestId = init.requestId;
  }

  /** Worth trying again: the same request may succeed. Client mistakes never will. */
  get retryable() {
    return this.code === 'network' || this.code === 'timeout' || this.code === 'server';
  }
}

function codeFromStatus(status: number): ApiErrorCode {
  if (status === 401) return 'unauthorized';
  if (status === 403) return 'forbidden';
  if (status === 404) return 'not_found';
  if (status === 408) return 'timeout';
  if (status === 409) return 'conflict';
  if (status === 400 || status === 422) return 'validation';
  if (status === 429) return 'rate_limited';
  if (status >= 500) return 'server';
  return 'unknown';
}

// Adapt this single function when a backend reports errors in another shape.
export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;
  if (!isAxiosError(error)) return new ApiError({ code: 'unknown' });

  if (error.code === 'ERR_CANCELED') return new ApiError({ code: 'canceled' });
  if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
    return new ApiError({ code: 'timeout' });
  }
  if (!error.response) return new ApiError({ code: 'network' });

  const { status, data, headers } = error.response;
  const fieldErrors =
    data && typeof data === 'object' && 'errors' in data && typeof data.errors === 'object'
      ? (data.errors as Record<string, string>)
      : undefined;
  const requestId = headers['x-request-id'];
  return new ApiError({
    code: codeFromStatus(status),
    status,
    fieldErrors,
    requestId: typeof requestId === 'string' ? requestId : undefined,
  });
}

type HttpErrorHandler = (error: ApiError) => void;

let handler: HttpErrorHandler = () => {};

/** The app decides what a failed request does to the user (toast, redirect to login...). Set once in main.tsx. */
export function setHttpErrorHandler(next: HttpErrorHandler) {
  handler = next;
}

/** Called by the query client for failures nobody handled locally. Canceled requests are never reported. */
export function reportHttpError(error: unknown) {
  const apiError = toApiError(error);
  if (apiError.code !== 'canceled') handler(apiError);
}
