import { isAxiosError } from 'axios';
import { ApiError, type ApiErrorCode } from './api-error';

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
