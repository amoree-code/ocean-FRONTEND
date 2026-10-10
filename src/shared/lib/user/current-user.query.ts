import { queryOptions } from '@tanstack/react-query';
import { apiConfig } from '../http/api-config';
import { httpClient } from '../http/http-client';
import { normalizeUser } from './normalize-user';

export const currentUserKey = ['current-user'] as const;

export const currentUserOptions = queryOptions({
  queryKey: currentUserKey,
  queryFn: async () => normalizeUser((await httpClient.get(apiConfig.auth.me)).data),
  staleTime: 5 * 60_000,
  retry: false,
});
