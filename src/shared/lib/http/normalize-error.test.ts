import { AxiosError } from 'axios';
import { normalizeError } from './normalize-error';

const withStatus = (status: number) =>
  new AxiosError('x', undefined, undefined, undefined, {
    status,
    data: {},
    statusText: '',
    headers: {},
    config: {} as never,
  });

describe('normalizeError', () => {
  it('maps http statuses to codes', () => {
    expect(normalizeError(withStatus(401)).code).toBe('unauthorized');
    expect(normalizeError(withStatus(403)).code).toBe('forbidden');
    expect(normalizeError(withStatus(404)).code).toBe('not_found');
    expect(normalizeError(withStatus(500)).code).toBe('server');
  });

  it('reports network failures and unknown errors', () => {
    expect(normalizeError(new AxiosError('offline')).code).toBe('network');
    expect(normalizeError(new Error('boom')).code).toBe('unknown');
  });
});
