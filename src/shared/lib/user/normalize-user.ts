import type { User } from './user.types';

// Adapt this single function to the backend's user shape and role format.
export function normalizeUser(raw: unknown): User {
  const body = (raw ?? {}) as Record<string, unknown>;
  const roles = Array.isArray(body.roles)
    ? body.roles.map(String)
    : body.role
      ? [String(body.role)]
      : [];
  return {
    id: String(body.id ?? ''),
    name: String(body.name ?? ''),
    email: String(body.email ?? ''),
    roles,
  };
}
