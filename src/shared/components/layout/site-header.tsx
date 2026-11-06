import { Link, useMatches } from '@tanstack/react-router';
import { useEffect } from 'react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/shared/components/ui/breadcrumb';
import { Separator } from '@/shared/components/ui/separator';
import { SidebarTrigger } from '@/shared/components/ui/sidebar';
import { useKeyT, useT } from '@/shared/i18n/use-t';
import { LocaleSwitcher } from './locale-switcher';
import { ThemeToggle } from './theme-toggle';

export function SiteHeader() {
  const t = useT(['common', 'navigation']);
  const keyT = useKeyT();
  // Page title = the deepest matched route that declares a nav entry.
  const titleKey = useMatches({
    select: (matches) => {
      const data = matches.findLast(
        (match) => match.staticData?.titleKey ?? match.staticData?.nav,
      )?.staticData;
      return data?.titleKey ?? data?.nav?.labelKey;
    },
  });
  const title = titleKey ? keyT(titleKey) : t('common:appName');

  useEffect(() => {
    document.title = titleKey ? `${title} · ${t('common:appName')}` : title;
  }, [title, titleKey, t]);

  return (
    <header className="bg-background sticky top-0 z-50 flex w-full items-center border-b">
      <div className="flex h-(--header-height) w-full items-center gap-2 px-4">
        <SidebarTrigger className="-ms-1" aria-label={t('common:toggleSidebar')} />
        <Separator
          orientation="vertical"
          className="mx-2 data-vertical:h-4 data-vertical:self-auto"
        />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem className="hidden sm:block">
              <Link to="/" className="font-medium">
                {t('common:appName')}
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
