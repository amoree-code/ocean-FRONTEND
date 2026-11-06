import type { QueryClient } from '@tanstack/react-query';
import { createRouter } from '@tanstack/react-router';
import type { LucideIcon } from 'lucide-react';
import { ErrorView } from '@/shared/components/feedback/error-view';
import { NotFound } from '@/shared/components/feedback/not-found';
import { mainScrollId } from '@/shared/components/layout/main-scroll';
import type { TranslationKey } from '@/shared/i18n/use-t';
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
    nav?: { labelKey: TranslationKey; icon: LucideIcon; order?: number };
    /** Page title (translation key) for routes that are not in the sidebar, e.g. detail pages. */
    titleKey?: TranslationKey;
  }
}
