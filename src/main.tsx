import { QueryClient } from '@tanstack/react-query';
import { createRouter, RouterProvider } from '@tanstack/react-router';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ErrorView } from '@/components/common/AppError';
import { NotFound } from '@/components/common/AppNotFound';
import { RoutePending } from '@/components/common/AppSkeleton';
import { AppProviders } from '@/provider/root-provider';
import { mainScrollId } from '@/shared/helpers/mainScroll';
import { routeTree } from './routeTree.gen';
import '@/styles.css';

// Errors are not shown globally: handle them in the catch block that needs them. Raw backend messages are never shown.
const queryClient = new QueryClient();

const router = createRouter({
  routeTree,
  context: { queryClient },
  defaultPreload: 'intent',
  defaultPendingComponent: RoutePending,
  defaultErrorComponent: ErrorView,
  defaultNotFoundComponent: NotFound,
  scrollRestoration: true,
  // The dashboard scrolls its main area, not the window.
  scrollToTopSelectors: [`#${mainScrollId}`],
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root element');
createRoot(root).render(
  <StrictMode>
    <AppProviders client={queryClient}>
      <RouterProvider router={router} />
    </AppProviders>
  </StrictMode>,
);
