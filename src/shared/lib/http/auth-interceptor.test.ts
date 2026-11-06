import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { createMemoryTokens } from '../tokens/token-storage';
import { apiConfig } from './api-config';
import { installAuthInterceptor } from './auth-interceptor';

const reply = (config: InternalAxiosRequestConfig, status: number, data: unknown = null) => ({
  data,
  status,
  statusText: '',
  headers: {},
  config,
});

/** A fake backend: only the token "fresh" is accepted on /protected and /auth/me. */
function fakeAdapter(config: InternalAxiosRequestConfig) {
  const response = (status: number, data?: unknown) => reply(config, status, data);
  const reject = (status: number) =>
    Promise.reject(new AxiosError('failed', 'ERR_BAD_REQUEST', config, null, response(status)));
  if (config.url === apiConfig.auth.login) return reject(401);
  const authorized = config.headers.Authorization === 'Bearer fresh';
  return authorized ? Promise.resolve(response(200, { ok: true, id: '1' })) : reject(401);
}

function setup(initialToken: string, refresh: 'ok' | 'fail') {
  const refreshCalls = { count: 0 };
  // refreshAccessToken uses the bare default axios instance; the real one dedupes concurrent calls.
  vi.spyOn(axios, 'post').mockImplementation(async () => {
    refreshCalls.count += 1;
    await new Promise((resolve) => setTimeout(resolve, 20));
    if (refresh === 'fail') throw new Error('refresh failed');
    return { data: { accessToken: 'fresh' } };
  });
  const tokens = createMemoryTokens();
  tokens.set(initialToken);
  const client = axios.create({ adapter: fakeAdapter });
  const onAuthFailure = vi.fn();
  installAuthInterceptor(client, tokens, onAuthFailure);
  return { client, tokens, onAuthFailure, refreshCalls };
}

afterEach(() => vi.restoreAllMocks());

describe('auth interceptor', () => {
  it('refreshes once for concurrent 401s and retries each request', async () => {
    const { client, tokens, refreshCalls } = setup('expired', 'ok');

    const responses = await Promise.all([
      client.get('/protected'),
      client.get('/protected'),
      client.get('/protected'),
    ]);

    expect(responses.every((response) => response.data.ok)).toBe(true);
    expect(refreshCalls.count).toBe(1);
    expect(tokens.get()).toBe('fresh');
  });

  it('refreshes an expired token on /auth/me too', async () => {
    const { client, refreshCalls } = setup('expired', 'ok');

    expect((await client.get(apiConfig.auth.me)).data.id).toBe('1');
    expect(refreshCalls.count).toBe(1);
  });

  it('does not refresh when login itself returns 401', async () => {
    const { client, onAuthFailure, refreshCalls } = setup('whatever', 'ok');

    await expect(client.post(apiConfig.auth.login, {})).rejects.toThrow();
    expect(refreshCalls.count).toBe(0);
    expect(onAuthFailure).not.toHaveBeenCalled();
  });

  it('clears the token and reports failure when the refresh fails', async () => {
    const { client, tokens, onAuthFailure } = setup('expired', 'fail');

    await expect(client.get('/protected')).rejects.toThrow();
    expect(tokens.get()).toBeNull();
    expect(onAuthFailure).toHaveBeenCalledTimes(1);
  });
});
