import { isAxiosError } from 'axios';
import type { TranslationKey } from '@/lib/i18n';

/**
 * The general message key for a failed request, the same on every page. Translate it where it is
 * shown: `t(apiErrorKey(error))`. Raw backend messages are never shown. A project whose backend
 * sends error codes or field errors parses them here, not in its pages.
 */
export function apiErrorKey(error: unknown): TranslationKey {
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
