import { httpClient } from '@/shared/lib/http/http-client';
import { itemSearchSchema } from '../-schemas/item-search.schema';
import { listItems } from '../-services/list-items.service';

vi.mock('@/shared/lib/http/http-client');

describe('listItems', () => {
  it('sends the search as query params and returns a normalized page', async () => {
    const items = Array.from({ length: 10 }, (_, index) => ({ id: String(index) }));
    vi.mocked(httpClient.get).mockResolvedValue({ data: { items, total: 53 } });
    const search = itemSearchSchema.parse({ pageSize: 10 });

    const result = await listItems(search);

    expect(httpClient.get).toHaveBeenCalledWith('/items', { params: search });
    expect(result.items).toHaveLength(10);
    expect(result.total).toBe(53);
    expect(result.pageCount).toBe(6);
  });
});
