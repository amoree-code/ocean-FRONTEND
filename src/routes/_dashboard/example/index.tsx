import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { createFileRoute } from '@tanstack/react-router';
import { PageHeader } from '@/components/common/PageHeader';
import type { PaginationState } from '@/components/common/tableTypes';
import { keysQuery } from '@/lib/query';
import { useLocale } from '@/provider/locale-provider';
import { CreateExample } from './CRUD/-created';
import { ListExample } from './CRUD/-list';
import { FilterExample } from './CRUD/-list/-components/-filter';
import { type ExampleFilter, exampleFilter } from './CRUD/-list/schema';
import { listExample } from './CRUD/-list/services';

export const Route = createFileRoute('/_dashboard/example/')({
  validateSearch: exampleFilter,
  component: ExamplePage,
});

function ExamplePage() {
  const { t } = useLocale();
  const params = Route.useSearch();
  const navigate = Route.useNavigate();

  const { data, isLoading, isError, isFetching, refetch } = useQuery({
    queryKey: [keysQuery.ListExample, params],
    queryFn: () => listExample(params),
    placeholderData: keepPreviousData,
  });

  const pagination: PaginationState = {
    page: data?.page ?? params.page,
    pageSize: params.perPage,
    total: data?.totalItems ?? 0,
    onPageChange: (page) => navigate({ search: (previous) => ({ ...previous, page }) }),
    onPageSizeChange: (perPage) =>
      navigate({ search: (previous) => ({ ...previous, perPage, page: 1 }) }),
  };

  // A new filter always starts on the first page; the page size is the user's choice, so it stays.
  const applyFilters = (filters: Omit<ExampleFilter, 'page' | 'perPage'>) =>
    navigate({ search: { ...filters, page: 1, perPage: params.perPage } });

  return (
    <>
      <PageHeader title={t('example.title')} description={t('example.description')}>
        <CreateExample />
      </PageHeader>
      <FilterExample search={params} onApply={applyFilters} />
      <ListExample
        items={data?.items ?? []}
        pagination={pagination}
        isFetching={isFetching}
        isLoading={isLoading}
        isError={isError}
        onRetry={refetch}
      />
    </>
  );
}
