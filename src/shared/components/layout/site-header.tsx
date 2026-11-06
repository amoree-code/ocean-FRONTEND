import { Link, useMatches } from '@tanstack/react-router';
import { useEffect } from 'react';
import { env } from '@/app/config/env';
import { useLocale } from '@/app/providers/locale-provider';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/shared/components/ui/breadcrumb';
import { Separator } from '@/shared/components/ui/separator';
import { SidebarTrigger } from '@/shared/components/ui/sidebar';
import { LocaleSwitcher } from './locale-switcher';
import { ThemeToggle } from './theme-toggle';

export function SiteHeader() {
  const { t } = useLocale();
  // Page title = the deepest matched route that declares a nav entry.
  const pageTitle = useMatches({
    select: (matches) => {
      const data = matches.findLast(
        (match) => match.staticData?.title ?? match.staticData?.nav,
      )?.staticData;
      return data?.title ?? data?.nav?.label;
    },
  });
  const title = pageTitle ? t(pageTitle) : env.VITE_APP_NAME;

  useEffect(() => {
    document.title = pageTitle ? `${title} · ${env.VITE_APP_NAME}` : title;
  }, [title, pageTitle]);

  return (
    <header className="bg-background sticky top-0 z-50 flex w-full items-center border-b">
      <div className="flex h-(--header-height) w-full items-center gap-2 px-4">
        <SidebarTrigger className="-ms-1" aria-label={t('common.toggleSidebar')} />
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
