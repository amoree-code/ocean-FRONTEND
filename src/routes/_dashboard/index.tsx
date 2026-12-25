import { createFileRoute } from '@tanstack/react-router';
import { useLocale } from '@/provider/locale-provider';
import { ChartAreaInteractive } from './-home/chart-area-interactive';
import documents from './-home/documents.json';
import { DocumentsTable } from './-home/documents-table';
import { SectionCards } from './-home/section-cards';

export const Route = createFileRoute('/_dashboard/')({
  component: HomePage,
});

// Reference home built from the shadcn dashboard-01 block. Plain-English demo data: delete `-home/` and write the project's own.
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
