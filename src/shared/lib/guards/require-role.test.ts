import { requireRole } from './require-role';

const user = { id: '1', name: 'A', email: 'a@b.co', roles: ['user'] };

describe('requireRole', () => {
  it('passes when the user has an allowed role or no role is required', () => {
    expect(() => requireRole(user, ['user', 'admin'])).not.toThrow();
    expect(() => requireRole(user)).not.toThrow();
  });

  it('redirects to /forbidden when the user lacks every allowed role', () => {
    try {
      requireRole(user, ['admin']);
      expect.unreachable('should have thrown');
    } catch (thrown) {
      expect(thrown).toMatchObject({ options: { to: '/forbidden' } });
    }
  });
});
