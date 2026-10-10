import { safeRedirect } from './safe-redirect';

describe('safeRedirect', () => {
  it('keeps same-origin paths with their query', () => {
    expect(safeRedirect('/example-page?page=2')).toBe('/example-page?page=2');
  });

  it('falls back to home for missing, absolute or protocol-relative targets', () => {
    expect(safeRedirect(undefined)).toBe('/');
    expect(safeRedirect('https://evil.com')).toBe('/');
    expect(safeRedirect('//evil.com')).toBe('/');
    expect(safeRedirect('/\\evil.com')).toBe('/');
    expect(safeRedirect('javascript:alert(1)')).toBe('/');
  });
});
