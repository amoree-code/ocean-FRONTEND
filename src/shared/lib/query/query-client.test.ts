import { AxiosError } from 'axios';
import { shouldRetry } from './query-client';

const withStatus = (status: number) =>
  new AxiosError('x', undefined, undefined, undefined, {
    status,
    data: {},
    statusText: '',
    headers: {},
    config: {} as never,
  });

describe('shouldRetry', () => {
  it('does not retry client errors', () => {
    expect(shouldRetry(0, withStatus(404))).toBe(false);
    expect(shouldRetry(0, withStatus(403))).toBe(false);
  });

  it('retries server and network errors once', () => {
    expect(shouldRetry(0, withStatus(500))).toBe(true);
    expect(shouldRetry(0, new AxiosError('offline'))).toBe(true);
    expect(shouldRetry(1, withStatus(500))).toBe(false);
  });
});
