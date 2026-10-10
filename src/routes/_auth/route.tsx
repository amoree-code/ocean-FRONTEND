import { createFileRoute, Link, Outlet } from '@tanstack/react-router';
import { LayoutGrid } from 'lucide-react';
import { useEffect } from 'react';
import { LocaleSwitcher } from '@/shared/components/layout/locale-switcher';
import { ThemeToggle } from '@/shared/components/layout/theme-toggle';
import { useT } from '@/shared/i18n/use-t';
import { redirectIfAuthenticated } from '@/shared/lib/guards/redirect-if-authenticated';

export const Route = createFileRoute('/_auth')({
  beforeLoad: () => redirectIfAuthenticated(),
  component: AuthLayout,
});

// Centered layout: brand, then the form card in the middle of the page.
function AuthLayout() {
  const t = useT('common');
  // The dashboard header owns the title while signed in; reset it on the public pages.
  useEffect(() => {
    document.title = t('appName');
  }, [t]);
  return (
    <div className="relative flex min-h-svh flex-col items-center justify-center gap-8 p-6 md:p-10">
      <div className="absolute end-4 top-4 flex items-center gap-1 md:end-6 md:top-6">
        <LocaleSwitcher />
        <ThemeToggle />
      </div>
      <Link to="/" className="flex items-center gap-3 text-lg font-semibold">
        <div className="bg-primary text-primary-foreground flex size-9 items-center justify-center rounded-md">
          <LayoutGrid className="size-5" />
        </div>
        {t('appName')}
      </Link>
      <div className="w-full max-w-md">
        <Outlet />
      </div>
    </div>
  );
}
