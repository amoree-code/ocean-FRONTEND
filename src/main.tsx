import { createRouter, RouterProvider } from '@tanstack/react-router';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { PageSkeleton } from '@/components/common/AppSkeleton';
import { PageError, PageNotFound } from '@/components/common/AppState';
import { queryClient } from '@/lib/query';
import { AppProviders } from '@/provider/root-provider';
import { routeTree } from './routeTree.gen';
import '@/styles.css';

const router = createRouter({
  routeTree,
  context: { queryClient },
  defaultPreload: 'intent',
  defaultPendingComponent: PageSkeleton,
  defaultErrorComponent: PageError,
  defaultNotFoundComponent: PageNotFound,
  scrollRestoration: true,
  // The dashboard scrolls its main area, not the window.
  scrollToTopSelectors: ['#main-content'],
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
