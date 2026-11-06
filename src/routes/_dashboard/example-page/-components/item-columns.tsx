import { Link } from '@tanstack/react-router';
import { MoreHorizontal } from 'lucide-react';
import { createColumns, type DataTableColumn } from '@/shared/components/data-table/table-features';
import { Badge } from '@/shared/components/ui/badge';
import { Button } from '@/shared/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu';
import { useLocale } from '@/shared/hooks/use-locale';
import type { Item } from '../-types/item.types';

interface ItemColumnsOptions {
  onEdit: (item: Item) => void;
  onDelete: (item: Item) => void;
}

export function useItemColumns({ onEdit, onDelete }: ItemColumnsOptions): DataTableColumn<Item>[] {
  const column = createColumns<Item>();
  const { format } = useLocale();

  return column.columns([
    column.accessor('name', {
      header: 'Name',
      cell: ({ row }) => (
        <Link
          to="/example-page/$itemId"
          params={{ itemId: row.original.id }}
          className="font-medium underline-offset-4 hover:underline"
        >
          {row.original.name}
        </Link>
      ),
    }),
    column.accessor('status', {
      header: 'Status',
      enableSorting: false,
      cell: ({ row }) => (
        <Badge variant={row.original.status === 'active' ? 'default' : 'secondary'}>
          {row.original.status === 'active' ? 'Active' : 'Inactive'}
        </Badge>
      ),
    }),
    column.accessor('createdAt', {
      header: 'Created',
      cell: ({ row }) => format.date(row.original.createdAt),
    }),
    column.display({
      id: 'actions',
      enableSorting: false,
      header: () => <span className="sr-only">Actions</span>,
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Actions">
              <MoreHorizontal />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => onEdit(row.original)}>Edit</DropdownMenuItem>
            <DropdownMenuItem variant="destructive" onSelect={() => onDelete(row.original)}>
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    }),
  ]);
}
