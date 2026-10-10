import { hasAnyRole } from './has-role';

describe('hasAnyRole', () => {
  const admin = { roles: ['admin'] };

  it('allows everyone when no roles are required', () => {
    expect(hasAnyRole(admin)).toBe(true);
    expect(hasAnyRole(null, [])).toBe(true);
  });

  it('allows a user holding one of the required roles', () => {
    expect(hasAnyRole(admin, ['admin', 'manager'])).toBe(true);
  });

  it('denies a user without a required role or without a user', () => {
    expect(hasAnyRole(admin, ['manager'])).toBe(false);
    expect(hasAnyRole(null, ['admin'])).toBe(false);
  });
});
