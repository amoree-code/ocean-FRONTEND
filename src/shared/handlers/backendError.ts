import type { AxiosError } from 'axios';
import { toast } from 'sonner';
import { i18n, type TranslationKey } from '@/lib/i18n';

/** An error stays up longer than a success (Sonner's 4s): it is read, not glanced at. */
const DURATION = 6000;

/**
 * Every failed request ends here, once, as a toast: `lib/query.ts` calls it for every query and
 * mutation, so a page never handles a backend error itself. The backend's own text is not shown.
 */
export function handleBackendError(error: unknown) {
  const key = messageKey(error);
  // The key is also the id: five requests that fail for one reason show one toast.
  toast.error(i18n.t(key), { id: key, duration: DURATION });
}

// A type-only import and this check, not axios's own `isAxiosError`: that one would put all of axios
// in the entry chunk, before any page needs it.
const isAxiosError = (error: unknown): error is AxiosError =>
  error instanceof Error && 'isAxiosError' in error;

/** Worth asking again: no answer, or a server fault. A refusal (403, 404...) stays a refusal. */
export function isTemporaryError(error: unknown) {
  if (!isAxiosError(error)) return false;
  return !error.response || error.response.status >= 500;
}

function messageKey(error: unknown): TranslationKey {
  if (!isAxiosError(error)) return 'errors.unknown';
  // No response: a network error, a timeout or CORS.
  const status = error.response?.status;
  if (status === undefined) return 'errors.network';
  if (status === 400 || status === 422) return 'errors.bad_request';
  if (status === 401) return 'errors.unauthorized';
  if (status === 403) return 'errors.forbidden';
  if (status === 404) return 'errors.not_found';
  if (status === 409) return 'errors.conflict';
  if (status === 429) return 'errors.too_many_requests';
  if (status >= 500) return 'errors.server';
  return 'errors.unknown';
}
