import type { QueryClient } from '@tanstack/react-query';
import { createRouter } from '@tanstack/react-router';
import type { ParseKeys } from 'i18next';
import type { LucideIcon } from 'lucide-react';
import { ErrorView } from '@/shared/components/feedback/error-view';
import { NotFound } from '@/shared/components/feedback/not-found';
import { mainScrollId } from '@/shared/components/layout/main-scroll';
import { routeTree } from '../../routeTree.gen';
import { RoutePending } from './route-pending';

export function createAppRouter(queryClient: QueryClient) {
  return createRouter({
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
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof createAppRouter>;
  }
  // A page declares its navigation entry here, once.
  interface StaticDataRouteOption {
    nav?: { label: ParseKeys; icon: LucideIcon; order?: number };
    /** Page title (translation key) for routes that are not in the sidebar, e.g. detail pages. */
    title?: ParseKeys;
  }
}
