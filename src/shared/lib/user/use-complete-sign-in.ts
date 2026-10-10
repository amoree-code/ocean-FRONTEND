import { useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { safeRedirect } from '../guards/safe-redirect';
import { tokenStore } from '../tokens/token-store';
import { currentUserKey } from './current-user.query';

/** Shared by login and register: store the token, refresh the user, go where the visitor was heading. */
export function useCompleteSignIn() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return async (accessToken: string, redirectTo?: string) => {
    tokenStore.set(accessToken);
    await queryClient.invalidateQueries({ queryKey: currentUserKey });
    await navigate({ to: safeRedirect(redirectTo) });
  };
}
