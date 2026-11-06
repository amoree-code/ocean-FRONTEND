import { httpClient, normalizePage } from '@/shared/lib/http/http-client';
import type { ItemSearch } from '../-schemas/item-search.schema';
import type { Item, ItemListResponse } from '../-types/item.types';

export async function listItems(search: ItemSearch): Promise<ItemListResponse> {
  const response = await httpClient.get('/items', { params: search });
  return normalizePage<Item>(response.data, search);
}
