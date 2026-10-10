import { httpClient } from '@/shared/lib/http/http-client';
import type { Item, ItemInput } from '../-types/item.types';

export async function updateItem(id: string, input: ItemInput): Promise<Item> {
  const response = await httpClient.put<Item>(`/items/${id}`, input);
  return response.data;
}
