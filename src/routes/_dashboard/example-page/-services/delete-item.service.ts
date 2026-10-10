import { httpClient } from '@/shared/lib/http/http-client';

export async function deleteItem(id: string): Promise<void> {
  await httpClient.delete(`/items/${id}`);
}
