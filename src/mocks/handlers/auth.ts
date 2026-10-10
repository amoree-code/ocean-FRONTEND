import { HttpResponse, http } from 'msw';
import { apiConfig } from '@/shared/lib/http/api-config';

// Seed accounts for the mock backend only (shown in the login hint).
const accounts: Record<
  string,
  { password: string; user: { id: string; name: string; email: string; roles: string[] } }
> = {
  'admin@example.com': {
    password: 'admin123',
    user: { id: '1', name: 'Admin User', email: 'admin@example.com', roles: ['admin'] },
  },
  'user@example.com': {
    password: 'user123',
    user: { id: '2', name: 'Regular User', email: 'user@example.com', roles: ['user'] },
  },
};

const tokenFor = (email: string) => `mock-token:${email}`;
const base = apiConfig.baseURL;

// The mock "refresh cookie": set on login, cleared on logout.
let refreshEmail: string | null = null;

function userFromRequest(request: Request) {
  const email = request.headers.get('Authorization')?.replace('Bearer mock-token:', '');
  return email ? (accounts[email]?.user ?? null) : null;
}

export const authHandlers = [
  http.post(`${base}${apiConfig.auth.login}`, async ({ request }) => {
    const { email, password } = (await request.json()) as { email: string; password: string };
    const account = accounts[email];
    if (!account || account.password !== password) return new HttpResponse(null, { status: 401 });
    refreshEmail = email;
    return HttpResponse.json({ accessToken: tokenFor(email) });
  }),
  http.post(`${base}${apiConfig.auth.register}`, async ({ request }) => {
    const { name, email, password } = (await request.json()) as {
      name: string;
      email: string;
      password: string;
    };
    if (accounts[email]) return new HttpResponse(null, { status: 409 });
    accounts[email] = {
      password,
      user: { id: String(Object.keys(accounts).length + 1), name, email, roles: ['user'] },
    };
    refreshEmail = email;
    return HttpResponse.json({ accessToken: tokenFor(email) }, { status: 201 });
  }),
  http.post(`${base}${apiConfig.auth.refresh}`, () =>
    refreshEmail
      ? HttpResponse.json({ accessToken: tokenFor(refreshEmail) })
      : new HttpResponse(null, { status: 401 }),
  ),
  http.get(`${base}${apiConfig.auth.me}`, ({ request }) => {
    const user = userFromRequest(request);
    return user ? HttpResponse.json(user) : new HttpResponse(null, { status: 401 });
  }),
  http.post(`${base}${apiConfig.auth.logout}`, () => {
    refreshEmail = null;
    return new HttpResponse(null, { status: 204 });
  }),
];
