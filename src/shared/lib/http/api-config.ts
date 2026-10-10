import { env } from '@/app/config/env';

export const apiConfig = {
  baseURL: env.VITE_API_URL,
  // Only cross-cutting endpoints live here; every page owns its own endpoint paths.
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    refresh: '/auth/refresh',
    me: '/auth/me',
    logout: '/auth/logout',
  },
} as const;
