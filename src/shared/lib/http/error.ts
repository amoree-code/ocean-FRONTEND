import { isAxiosError } from 'axios';

// The one place that turns a failed request into the message users read.
// Raw backend messages are never shown: edit the wording below, once.
const messages = {
  network: 'Cannot reach the server. Check your connection.',
  timeout: 'The server took too long to answer. Try again.',
  canceled: 'The request was canceled.',
  400: 'Some values are invalid.',
  401: 'Your session has expired. Please sign in again.',
  403: 'You are not allowed to do this.',
  404: 'The requested item was not found.',
  409: 'This conflicts with the current data. Reload and try again.',
  422: 'Some values are invalid.',
  429: 'Too many requests. Wait a moment and try again.',
  server: 'The server had a problem. Try again later.',
  unknown: 'Something went wrong.',
} as const;

/** The message to show for any error thrown by `httpClient` (or anything else). */
export function getErrorMessage(error: unknown): string {
  if (!isAxiosError(error)) return messages.unknown;
  if (error.code === 'ERR_CANCELED') return messages.canceled;
  if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') return messages.timeout;
  if (!error.response) return messages.network;

  const { status } = error.response;
  if (status in messages) return messages[status as keyof typeof messages];
  return status >= 500 ? messages.server : messages.unknown;
}
