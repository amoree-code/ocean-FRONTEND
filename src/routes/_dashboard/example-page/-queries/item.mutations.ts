import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createItem } from '../-services/create-item.service';
import { deleteItem } from '../-services/delete-item.service';
import { updateItem } from '../-services/update-item.service';
import type { ItemInput } from '../-types/item.types';
import { itemKeys } from './item.keys';

// One policy for every write: invalidate everything under the items key.
function useInvalidateItems() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: itemKeys.all });
}

export function useCreateItem() {
  const invalidate = useInvalidateItems();
  return useMutation({ mutationFn: createItem, onSuccess: invalidate });
}

export function useUpdateItem() {
  const invalidate = useInvalidateItems();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: ItemInput }) => updateItem(id, input),
    onSuccess: invalidate,
  });
}

export function useDeleteItem() {
  const invalidate = useInvalidateItems();
  return useMutation({ mutationFn: deleteItem, onSuccess: invalidate });
}
