import {
  type ColumnDef,
  columnVisibilityFeature,
  createColumnHelper,
  type RowData,
  rowSortingFeature,
  tableFeatures,
} from '@tanstack/react-table';

// TanStack Table v9: register only the features used (the rest is tree-shaken).
// Paging and sorting are server-side, so no row models are registered.
export const dataTableFeatures = tableFeatures({
  columnVisibilityFeature,
  rowSortingFeature,
});

export type DataTableColumn<TData extends RowData> = ColumnDef<typeof dataTableFeatures, TData>;

export const createColumns = <TData extends RowData>() =>
  createColumnHelper<typeof dataTableFeatures, TData>();
