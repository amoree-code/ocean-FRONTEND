import type { Paginated } from '@/shared/types/pagination';
import { exampleStore } from '../../-data';
import type { ExampleFilter } from './schema';
import type { ExampleItem } from './type';

/** With a backend: `(await axios.get<Paginated<ExampleItem>>('/example', { params })).data`. */
export async function listExample(params: ExampleFilter): Promise<Paginated<ExampleItem>> {
  const name = params.name?.toLowerCase();
  const found = exampleStore.items.filter(
    (item) =>
      (!name || item.name.toLowerCase().includes(name)) &&
      (!params.status || item.status === params.status),
  );
  const totalPages = Math.max(1, Math.ceil(found.length / params.perPage));
  const page = Math.min(params.page, totalPages);
  const start = (page - 1) * params.perPage;
  return {
    items: found.slice(start, start + params.perPage),
    page,
    perPage: params.perPage,
    totalPages,
    totalItems: found.length,
  };
}
