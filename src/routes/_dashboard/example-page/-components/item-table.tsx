import { DataTable } from '@/shared/components/data-table/data-table';
import type { ItemSearch } from '../-schemas/item-search.schema';
import type { Item, ItemListResponse } from '../-types/item.types';
import { useItemColumns } from './item-columns';

interface ItemTableProps {
  data: ItemListResponse;
  search: ItemSearch;
  onSearchChange: (patch: Partial<ItemSearch>) => void;
  onEdit: (item: Item) => void;
  onDelete: (item: Item) => void;
}

export function ItemTable({ data, search, onSearchChange, onEdit, onDelete }: ItemTableProps) {
  const columns = useItemColumns({ onEdit, onDelete });
  return (
    <DataTable
      columns={columns}
      data={data.items}
      pagination={{
        page: search.page,
        pageSize: search.pageSize,
        total: data.total,
        onPageChange: (page) => onSearchChange({ page }),
        onPageSizeChange: (pageSize) => onSearchChange({ pageSize, page: 1 }),
      }}
      sort={{ id: search.sort, desc: search.order === 'desc' }}
      onSortChange={(sort) =>
        onSearchChange({
          sort: sort.id as ItemSearch['sort'],
          order: sort.desc ? 'desc' : 'asc',
          page: 1,
        })
      }
    />
  );
}
