import { isAxiosError } from 'axios';
import i18next from 'i18next';

// The one place that turns a failed request into the message users read.
// The wording lives in shared/lib/locales/*.json under "errors" (edit it there). Raw backend messages are never shown.

/** The message to show for any error thrown by `httpClient` (or anything else), in the active language. */
export function getErrorMessage(error: unknown): string {
  if (!isAxiosError(error)) return i18next.t('errors.unknown');
  if (error.code === 'ERR_CANCELED') return i18next.t('errors.canceled');
  if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT')
    return i18next.t('errors.timeout');
  if (!error.response) return i18next.t('errors.network');

  switch (error.response.status) {
    case 400:
      return i18next.t('errors.400');
    case 401:
      return i18next.t('errors.401');
    case 403:
      return i18next.t('errors.403');
    case 404:
      return i18next.t('errors.404');
    case 409:
      return i18next.t('errors.409');
    case 422:
      return i18next.t('errors.422');
    case 429:
      return i18next.t('errors.429');
    default:
      return error.response.status >= 500
        ? i18next.t('errors.server')
        : i18next.t('errors.unknown');
  }
}
