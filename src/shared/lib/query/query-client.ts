import { QueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';

// Retry once, but never for client errors (404, 403, 422...): they will not change on retry.
export function shouldRetry(failureCount: number, error: unknown) {
  if (isAxiosError(error) && error.response && error.response.status < 500) return false;
  return failureCount < 1;
}

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { staleTime: 30_000, retry: shouldRetry, refetchOnWindowFocus: false },
    },
  });
}
