import type { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { isAxiosError } from 'axios';
import type { TokenStore } from '../tokens/token-store';
import { apiConfig } from './api-config';
import { refreshAccessToken } from './refresh-token';

type RetriableConfig = InternalAxiosRequestConfig & { _retried?: boolean };

// Credential endpoints must never trigger a refresh (their 401 means wrong credentials or no session).
// /auth/me is NOT here: an expired access token on /me has to be refreshed like any other request.
const skipsRefresh = (url?: string) =>
  [
    apiConfig.auth.login,
    apiConfig.auth.register,
    apiConfig.auth.refresh,
    apiConfig.auth.logout,
  ].some((path) => url?.endsWith(path));

export function installAuthInterceptor(
  client: AxiosInstance,
  tokens: TokenStore,
  onAuthFailure: () => void,
) {
  client.interceptors.request.use((config) => {
    const token = tokens.get();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });

  client.interceptors.response.use(undefined, async (error: unknown) => {
    if (!isAxiosError(error) || error.response?.status !== 401) throw error;
    const original = error.config as RetriableConfig | undefined;
    if (!original || original._retried || skipsRefresh(original.url)) throw error;

    original._retried = true;
    try {
      tokens.set(await refreshAccessToken());
    } catch {
      tokens.clear();
      onAuthFailure();
      throw error;
    }
    return client.request(original);
  });
}
