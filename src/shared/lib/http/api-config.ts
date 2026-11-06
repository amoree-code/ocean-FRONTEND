import { env } from '@/app/config/env';

export const apiConfig = {
  baseURL: env.VITE_API_URL,
  /** Requests slower than this fail with a "timeout" error. */
  timeoutMs: 15_000,
} as const;
