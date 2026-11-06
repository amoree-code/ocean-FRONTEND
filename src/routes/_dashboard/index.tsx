import { createFileRoute } from '@tanstack/react-router';
import { LayoutDashboard } from 'lucide-react';
import { useLocale } from '@/app/providers/locale-provider';
import { ChartAreaInteractive } from './-home/chart-area-interactive';
import documents from './-home/documents.json';
import { DocumentsTable } from './-home/documents-table';
import { SectionCards } from './-home/section-cards';

export const Route = createFileRoute('/_dashboard/')({
  staticData: { nav: { label: 'nav.home', icon: LayoutDashboard, order: 0 } },
  component: HomePage,
});

// Reference home built from the shadcn dashboard-01 block. Replace with your own widgets.
function HomePage() {
  const { t } = useLocale();
  return (
    <>
      <h1 className="sr-only">{t('nav.home')}</h1>
      <SectionCards />
      <ChartAreaInteractive />
      <DocumentsTable data={documents} />
    </>
  );
}
