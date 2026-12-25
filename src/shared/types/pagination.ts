/**
 * The envelope every list endpoint answers, with the page's own item type:
 * `Paginated<Item>`. Field names are the backend's.
 */
export interface Paginated<TItem> {
  items: TItem[];
  page: number;
  perPage: number;
  totalPages: number;
  totalItems: number;
}
