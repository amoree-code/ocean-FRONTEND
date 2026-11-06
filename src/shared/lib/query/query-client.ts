import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { reportHttpError } from '../http/error-handler';
import { toApiError } from '../http/normalize-error';

declare module '@tanstack/react-query' {
  interface Register {
    /** `silent: true` keeps the global error handler quiet: the caller shows its own error. */
    queryMeta: { silent?: boolean };
    mutationMeta: { silent?: boolean };
  }
}

// Retry twice, but only when trying again can help (network, timeout, 5xx). Never for client errors.
function shouldRetry(failureCount: number, error: unknown) {
  return toApiError(error).retryable && failureCount < 2;
}

export function createQueryClient() {
  return new QueryClient({
    queryCache: new QueryCache({
      // A first load that fails is shown by the page (route error view). Only a failed refresh of data
      // the user already sees is reported globally.
      onError: (error, query) => {
        if (!query.meta?.silent && query.state.data !== undefined) reportHttpError(error);
      },
    }),
    mutationCache: new MutationCache({
      onError: (error, _variables, _context, mutation) => {
        if (!mutation.meta?.silent) reportHttpError(error);
      },
    }),
    defaultOptions: {
      queries: { staleTime: 30_000, retry: shouldRetry, refetchOnWindowFocus: false },
    },
  });
}
