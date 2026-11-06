import { createFileRoute } from '@tanstack/react-router';
import { LayoutDashboard } from 'lucide-react';
import { EmptyState } from '@/shared/components/feedback/empty-state';
import { useT } from '@/shared/i18n/use-t';

export const Route = createFileRoute('/_dashboard/')({
  staticData: { nav: { labelKey: 'navigation:home', icon: LayoutDashboard, order: 0 } },
  component: HomePage,
});

// Placeholder home. Replace it with the project's own widgets.
function HomePage() {
  const t = useT('navigation');
  return (
    <>
      <h1 className="sr-only">{t('navigation:home')}</h1>
      <EmptyState>{t('navigation:homePlaceholder')}</EmptyState>
    </>
  );
}
