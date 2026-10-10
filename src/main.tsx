import { RouterProvider } from '@tanstack/react-router';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AppProviders } from '@/app/providers/app-providers';
import { createAppRouter } from '@/app/router/router';
import { setAuthFailureHandler } from '@/shared/lib/http/http-client';
import { createQueryClient } from '@/shared/lib/query/query-client';
import '@/app/styles/globals.css';

const queryClient = createQueryClient();
const router = createAppRouter(queryClient);

// Session lost (refresh failed): drop cached data and go to login.
setAuthFailureHandler(() => {
  queryClient.clear();
  void router.navigate({ to: '/login' });
});

async function enableMocking() {
  // Static condition so production builds without VITE_API_MOCK=true drop MSW entirely.
  const mockEnabled = import.meta.env.DEV
    ? import.meta.env.VITE_API_MOCK !== 'false'
    : import.meta.env.VITE_API_MOCK === 'true';
  if (!mockEnabled) return;
  const { worker } = await import('@/mocks/browser');
  await worker.start({ onUnhandledFrame: 'bypass' });
}

enableMocking().then(() => {
  const root = document.getElementById('root');
  if (!root) throw new Error('Missing #root element');
  createRoot(root).render(
    <StrictMode>
      <AppProviders client={queryClient}>
        <RouterProvider router={router} />
      </AppProviders>
    </StrictMode>,
  );
});
