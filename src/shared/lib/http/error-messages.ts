import type { ApiErrorCode } from './api-error';

/** What users read. Raw backend messages are never shown; edit the wording here, once. */
export const errorMessages: Record<ApiErrorCode, string> = {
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
