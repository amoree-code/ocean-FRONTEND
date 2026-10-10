import axios from 'axios';
import { HttpResponse, http } from 'msw';
import { server } from '@/mocks/server';
import { createMemoryTokens } from '../tokens/token-storage';
import { apiConfig } from './api-config';
import { installAuthInterceptor } from './auth-interceptor';

const base = apiConfig.baseURL;

function setup(initialToken: string) {
  const tokens = createMemoryTokens();
  tokens.set(initialToken);
  const client = axios.create({ baseURL: base });
  const onAuthFailure = vi.fn();
  installAuthInterceptor(client, tokens, onAuthFailure);
  return { client, tokens, onAuthFailure };
}

function mockBackend(refreshResult: 'ok' | 'fail') {
  const refreshCalls = { count: 0 };
  server.use(
    http.get(`${base}/protected`, ({ request }) =>
      request.headers.get('Authorization') === 'Bearer fresh'
        ? HttpResponse.json({ ok: true })
        : new HttpResponse(null, { status: 401 }),
    ),
    http.post(`${base}${apiConfig.auth.refresh}`, async () => {
      refreshCalls.count += 1;
      await new Promise((resolve) => setTimeout(resolve, 20));
      return refreshResult === 'ok'
        ? HttpResponse.json({ accessToken: 'fresh' })
        : new HttpResponse(null, { status: 401 });
    }),
  );
  return refreshCalls;
}

describe('auth interceptor', () => {
  it('refreshes once for concurrent 401s and retries each request', async () => {
    const refreshCalls = mockBackend('ok');
    const { client, tokens } = setup('expired');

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
    const refreshCalls = mockBackend('ok');
    server.use(
      http.get(`${base}${apiConfig.auth.me}`, ({ request }) =>
        request.headers.get('Authorization') === 'Bearer fresh'
          ? HttpResponse.json({ id: '1' })
          : new HttpResponse(null, { status: 401 }),
      ),
    );
    const { client } = setup('expired');

    expect((await client.get(apiConfig.auth.me)).data.id).toBe('1');
    expect(refreshCalls.count).toBe(1);
  });

  it('does not refresh when login itself returns 401', async () => {
    const refreshCalls = mockBackend('ok');
    server.use(
      http.post(`${base}${apiConfig.auth.login}`, () => new HttpResponse(null, { status: 401 })),
    );
    const { client, onAuthFailure } = setup('whatever');

    await expect(client.post(apiConfig.auth.login, {})).rejects.toThrow();
    expect(refreshCalls.count).toBe(0);
    expect(onAuthFailure).not.toHaveBeenCalled();
  });

  it('clears the token and reports failure when the refresh fails', async () => {
    mockBackend('fail');
    const { client, tokens, onAuthFailure } = setup('expired');

    await expect(client.get('/protected')).rejects.toThrow();
    expect(tokens.get()).toBeNull();
    expect(onAuthFailure).toHaveBeenCalledTimes(1);
  });
});
