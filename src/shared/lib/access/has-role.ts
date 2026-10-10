import type { User } from '../user/user.types';

/** True when no roles are required, or the user holds at least one of them. */
export function hasAnyRole(user: Pick<User, 'roles'> | null, allowed?: readonly string[]): boolean {
  if (!allowed || allowed.length === 0) return true;
  return user?.roles.some((role) => allowed.includes(role)) ?? false;
}
