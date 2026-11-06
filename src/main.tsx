import { RouterProvider } from '@tanstack/react-router';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AppProviders } from '@/app/providers/app-providers';
import { createAppRouter } from '@/app/router/router';
import { initI18n } from '@/shared/i18n/i18n';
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

initI18n().then(() => {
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
