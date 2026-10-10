import axios from 'axios';
import { apiConfig } from './api-config';

let inflight: Promise<string> | null = null;

/**
 * Exchanges the refresh credential (HttpOnly cookie) for a new access token.
 * Concurrent callers share one request. Uses a bare axios instance so it never
 * passes through the auth interceptor (no refresh loops).
 */
export function refreshAccessToken(): Promise<string> {
  inflight ??= axios
    .post<{ accessToken: string }>(apiConfig.auth.refresh, null, {
      baseURL: apiConfig.baseURL,
      withCredentials: true,
    })
    .then((response) => response.data.accessToken)
    .finally(() => {
      inflight = null;
    });
  return inflight;
}
