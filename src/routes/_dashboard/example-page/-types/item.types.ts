import type { Page } from '@/shared/lib/http/http-client';

type ItemStatus = 'active' | 'inactive';

export interface Item {
  id: string;
  name: string;
  description: string;
  status: ItemStatus;
  createdAt: string;
}

export type ItemListResponse = Page<Item>;

export interface ItemInput {
  name: string;
  description: string;
  status: ItemStatus;
}
