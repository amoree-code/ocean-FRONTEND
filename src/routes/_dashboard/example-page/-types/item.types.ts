import type { Page } from '@/shared/lib/http/normalize-pagination';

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
