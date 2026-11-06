import { FlexRender, type RowData, type SortingState, useTable } from '@tanstack/react-table';
import { ArrowDown, ArrowUp } from 'lucide-react';
import type { ReactNode } from 'react';
import { useLocale } from '@/app/providers/locale-provider';
import { EmptyState } from '@/shared/components/feedback/empty-state';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/components/ui/table';
import type { PaginationState, SortState } from './data-table.types';
import { DataTablePagination } from './data-table-pagination';
import { type DataTableColumn, dataTableFeatures } from './table-features';

interface DataTableProps<TData extends RowData> {
  columns: DataTableColumn<TData>[];
  data: TData[];
  pagination: PaginationState;
  sort?: SortState;
  onSortChange?: (sort: SortState) => void;
  empty?: ReactNode;
}

/** Server-side table: the page supplies columns; paging and sorting are driven by the URL. */
export function DataTable<TData extends RowData>({
  columns,
  data,
  pagination,
  sort,
  onSortChange,
  empty,
}: DataTableProps<TData>) {
  const { t } = useLocale();
  const sorting: SortingState = sort ? [sort] : [];

  const table = useTable({
    features: dataTableFeatures,
    data,
    columns,
    manualSorting: true,
    enableSortingRemoval: false,
    state: { sorting },
    onSortingChange: (updater) => {
      const next = typeof updater === 'function' ? updater(sorting) : updater;
      const first = next[0];
      if (first) onSortChange?.(first);
    },
  });

  return (
    <div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id}>
                {group.headers.map((header) => {
                  const direction = header.column.getIsSorted();
                  const sortable = header.column.getCanSort();
                  return (
                    <TableHead
                      key={header.id}
                      aria-sort={
                        direction === 'asc'
                          ? 'ascending'
                          : direction === 'desc'
                            ? 'descending'
                            : undefined
                      }
                    >
                      {header.isPlaceholder ? null : sortable ? (
                        <button
                          type="button"
                          className="inline-flex items-center gap-1"
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          <FlexRender header={header} />
                          {direction === 'asc' ? <ArrowUp className="size-3" /> : null}
                          {direction === 'desc' ? <ArrowDown className="size-3" /> : null}
                        </button>
                      ) : (
                        <FlexRender header={header} />
                      )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length}>
                  <EmptyState>{empty ?? t('common.noResults')}</EmptyState>
                </TableCell>
              </TableRow>
            ) : (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      <FlexRender cell={cell} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      <DataTablePagination pagination={pagination} />
    </div>
  );
}
