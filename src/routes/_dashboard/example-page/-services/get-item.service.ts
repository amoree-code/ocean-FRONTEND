import { httpClient } from '@/shared/lib/http/http-client';
import type { Item } from '../-types/item.types';

export async function getItem(id: string): Promise<Item> {
  const response = await httpClient.get<Item>(`/items/${id}`);
  return response.data;
}
