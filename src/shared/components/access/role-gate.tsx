import { useQuery } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { hasAnyRole } from '@/shared/lib/access/has-role';
import { currentUserOptions } from '@/shared/lib/user/current-user.query';

/** UX only: hides controls the user's role cannot use. The backend stays authoritative. */
export function RoleGate({ roles, children }: { roles: readonly string[]; children: ReactNode }) {
  const { data: user } = useQuery(currentUserOptions);
  return hasAnyRole(user ?? null, roles) ? children : null;
}
