import { useMemo } from 'react';
import { TableSkeleton } from '@/components/common/AppSkeleton';
import { ErrorState } from '@/components/common/AppState';
import { DataTable } from '@/components/common/DataTable';
import { StatusBadge } from '@/components/common/StatusBadge';
import { createColumns, type DataTableColumn } from '@/components/common/tableFeatures';
import type { PaginationState } from '@/components/common/tableTypes';
import { useLocale } from '@/provider/locale-provider';
import { ExampleRowActions } from './-components/RowActions';
import type { ExampleItem } from './type';

const column = createColumns<ExampleItem>();

interface ListExampleProps {
  items: ExampleItem[];
  pagination: PaginationState;
  /** A page or filter change keeps the previous rows on screen: dim them while they are stale. */
  isFetching: boolean;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}

export function ListExample({
  items,
  pagination,
  isFetching,
  isLoading,
  isError,
  onRetry,
}: ListExampleProps) {
  const { t, locale } = useLocale();

  const columns: DataTableColumn<ExampleItem>[] = useMemo(
    () =>
      column.columns([
        column.display({
          id: 'name',
          header: t('example.fields.name'),
          cell: ({ row }) => <span className="font-medium">{row.original.name}</span>,
        }),
        column.display({
          id: 'status',
          header: t('example.fields.status'),
          cell: ({ row }) => (
            <StatusBadge variant={row.original.status === 'ACTIVE' ? 'success' : 'secondary'}>
              {t(`example.status.${row.original.status}`)}
            </StatusBadge>
          ),
        }),
        column.display({
          id: 'createdAt',
          header: t('example.columns.created_at'),
          cell: ({ row }) => (
            <span className="text-muted-foreground">
              {new Date(row.original.createdAt).toLocaleDateString(locale)}
            </span>
          ),
        }),
        column.display({
          id: 'actions',
          header: () => <span className="sr-only">{t('example.columns.actions')}</span>,
          cell: ({ row }) => (
            <div className="flex justify-end">
              <ExampleRowActions item={row.original} />
            </div>
          ),
        }),
      ]),
    [t, locale],
  );

  if (isLoading) return <TableSkeleton rows={pagination.pageSize} />;
  if (isError) return <ErrorState onRetry={onRetry} />;

  return (
    <div className={isFetching ? 'opacity-60 transition-opacity' : undefined}>
      <DataTable
        columns={columns}
        data={items}
        pagination={pagination}
        empty={t('example.empty')}
      />
    </div>
  );
}
