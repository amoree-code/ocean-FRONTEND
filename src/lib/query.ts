import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { handleBackendError, isTemporaryError } from '@/shared/handlers/backendError';

/** The one query client. Its caches are the middleware every request passes: a failure is handled here. */
export const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError: handleBackendError }),
  mutationCache: new MutationCache({ onError: handleBackendError }),
  defaultOptions: {
    queries: { retry: (failures, error) => failures < 2 && isTemporaryError(error) },
  },
});

/**
 * Every query key in the app. Nothing inlines a key string: a list and the mutations that
 * invalidate it must agree, and that only works if they read the same constant.
 */
export const keysQuery = {
  ListExample: 'example',
} as const;
