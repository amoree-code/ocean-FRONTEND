import { useSuspenseQuery } from '@tanstack/react-query';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/shared/components/ui/button';
import { useCreateItem, useDeleteItem, useUpdateItem } from '../-queries/item.mutations';
import { itemListOptions } from '../-queries/item.queries';
import type { ItemFormValues } from '../-schemas/item-form.schema';
import type { ItemSearch } from '../-schemas/item-search.schema';
import type { Item } from '../-types/item.types';
import { DeleteItemDialog } from './delete-item-dialog';
import { ItemFilter } from './item-filter';
import { ItemForm } from './item-form';
import { ItemTable } from './item-table';

interface ItemPageProps {
  search: ItemSearch;
  onSearchChange: (patch: Partial<ItemSearch>) => void;
}

type FormState = { mode: 'create' } | { mode: 'edit'; item: Item } | null;

export function ItemPage({ search, onSearchChange }: ItemPageProps) {
  const { data } = useSuspenseQuery(itemListOptions(search));
  const [formState, setFormState] = useState<FormState>(null);
  const [deleting, setDeleting] = useState<Item | null>(null);
  // A bookmarked or stale ?page beyond the last page goes back to the last page.
  useEffect(() => {
    if (data.total > 0 && search.page > data.pageCount) onSearchChange({ page: data.pageCount });
  }, [data.total, data.pageCount, search.page, onSearchChange]);
  const createMutation = useCreateItem();
  const updateMutation = useUpdateItem();
  const deleteMutation = useDeleteItem();

  // Failed mutations are reported by the global HTTP error handler (toast); only success is handled here.
  function handleSubmit(values: ItemFormValues) {
    const onSuccess = (message: string) => () => {
      toast.success(message);
      setFormState(null);
    };
    if (formState?.mode === 'edit') {
      updateMutation.mutate(
        { id: formState.item.id, input: values },
        { onSuccess: onSuccess('Item updated') },
      );
    } else {
      createMutation.mutate(values, { onSuccess: onSuccess('Item created') });
    }
  }

  function handleDelete() {
    if (!deleting) return;
    deleteMutation.mutate(deleting.id, {
      onSuccess: () => toast.success('Item deleted'),
      onSettled: () => setDeleting(null),
    });
  }

  return (
    <div className="flex flex-col gap-(--page-gap)">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Example page</h1>
          <p className="text-muted-foreground text-sm">
            Reference page: URL filters, table, form, mutations.
          </p>
        </div>
        <Button onClick={() => setFormState({ mode: 'create' })}>
          <Plus />
          New item
        </Button>
      </div>

      <ItemFilter search={search} onChange={onSearchChange} />
      <ItemTable
        data={data}
        search={search}
        onSearchChange={onSearchChange}
        onEdit={(item) => setFormState({ mode: 'edit', item })}
        onDelete={setDeleting}
      />

      {formState ? (
        <ItemForm
          open
          title={formState.mode === 'edit' ? 'Edit item' : 'New item'}
          initialValues={formState.mode === 'edit' ? formState.item : undefined}
          isSubmitting={createMutation.isPending || updateMutation.isPending}
          onSubmit={handleSubmit}
          onOpenChange={(open) => !open && setFormState(null)}
        />
      ) : null}
      <DeleteItemDialog
        itemName={deleting?.name ?? null}
        onConfirm={handleDelete}
        onOpenChange={(open) => !open && setDeleting(null)}
      />
    </div>
  );
}
