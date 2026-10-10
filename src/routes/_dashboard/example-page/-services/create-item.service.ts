import { httpClient } from '@/shared/lib/http/http-client';
import type { Item, ItemInput } from '../-types/item.types';

export async function createItem(input: ItemInput): Promise<Item> {
  const response = await httpClient.post<Item>('/items', input);
  return response.data;
}
