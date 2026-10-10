import { describe, expect, it } from 'vitest';
import { isNavActive } from './nav-main';

describe('isNavActive', () => {
  it('matches home only on the root path', () => {
    expect(isNavActive('/', '/')).toBe(true);
    expect(isNavActive('/items', '/')).toBe(false);
  });

  it('matches the page and its nested routes', () => {
    expect(isNavActive('/items', '/items')).toBe(true);
    expect(isNavActive('/items/', '/items')).toBe(true);
    expect(isNavActive('/items/42', '/items/')).toBe(true);
  });

  it('does not match a sibling path that shares a prefix', () => {
    expect(isNavActive('/items-archive', '/items')).toBe(false);
  });
});
