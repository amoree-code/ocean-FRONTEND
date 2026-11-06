import type { User } from './user.types';

// Adapt this single function to the backend's user shape.
export function normalizeUser(raw: unknown): User {
  const body = (raw ?? {}) as Record<string, unknown>;
  return {
    id: String(body.id ?? ''),
    name: String(body.name ?? ''),
    email: String(body.email ?? ''),
  };
}
