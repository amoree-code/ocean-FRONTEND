import type { QueryClient } from '@tanstack/react-query';
import { redirect } from '@tanstack/react-router';
import { tokenStore } from '../tokens/token-store';
import { currentUserOptions } from '../user/current-user.query';

/** Returns the current user or redirects to login. Use in a layout route's beforeLoad. */
export async function requireAuthenticated(queryClient: QueryClient, returnTo: string) {
  if (!tokenStore.get()) throw redirect({ to: '/login', search: { redirect: returnTo } });
  try {
    return await queryClient.ensureQueryData(currentUserOptions);
  } catch {
    tokenStore.clear();
    throw redirect({ to: '/login', search: { redirect: returnTo } });
  }
}
