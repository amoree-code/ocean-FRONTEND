import type { ApiError } from './api-error';
import { toApiError } from './normalize-error';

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
