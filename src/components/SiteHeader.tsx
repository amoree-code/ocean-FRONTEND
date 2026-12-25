import { Link, useRouterState } from '@tanstack/react-router';
import { useEffect } from 'react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Separator } from '@/components/ui/separator';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { env } from '@/env';
import { useLocale } from '@/provider/locale-provider';
import { LocaleSwitcher } from './LangSwitcher';
import { activeNavLink } from './sidebar/sidebarData';
import { ThemeToggle } from './ThemeToggle';

export function SiteHeader() {
  const { t } = useLocale();
  // Page title = the translation key of the sidebar entry the current path belongs to.
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const pageTitle = activeNavLink(pathname)?.label;
  const title = pageTitle ? t(pageTitle) : env.VITE_APP_NAME;

  useEffect(() => {
    document.title = pageTitle ? `${title} · ${env.VITE_APP_NAME}` : title;
  }, [title, pageTitle]);

  return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-50 flex w-full items-center border-b">
      <div className="flex h-(--header-height) w-full items-center gap-2 px-4">
        <SidebarTrigger className="-ms-1" aria-label={t('nav.toggle_sidebar')} />
        <Separator
          orientation="vertical"
          className="mx-2 data-vertical:h-4 data-vertical:self-auto"
        />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem className="hidden sm:block">
              <Link to="/" className="font-medium">
                {env.VITE_APP_NAME}
              </Link>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="hidden sm:block rtl:rotate-180" />
            <BreadcrumbItem>
              <BreadcrumbPage>{title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="ms-auto flex items-center gap-2">
          <LocaleSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
