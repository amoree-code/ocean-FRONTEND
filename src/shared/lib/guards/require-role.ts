import { redirect } from '@tanstack/react-router';
import { hasAnyRole } from '../access/has-role';
import type { User } from '../user/user.types';

/** Use in a page route's beforeLoad. Roles come from the page itself. */
export function requireRole(user: User, allowed?: readonly string[]) {
  if (!hasAnyRole(user, allowed)) throw redirect({ to: '/forbidden' });
}
