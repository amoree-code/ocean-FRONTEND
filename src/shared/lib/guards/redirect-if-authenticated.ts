import { redirect } from '@tanstack/react-router';
import { tokenStore } from '../tokens/token-store';

/** Keeps signed-in users away from the login screen. */
export function redirectIfAuthenticated() {
  if (tokenStore.get()) throw redirect({ to: '/' });
}
