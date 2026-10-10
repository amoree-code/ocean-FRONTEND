import { itemSearchSchema } from '../-schemas/item-search.schema';
import { listItems } from '../-services/list-items.service';

describe('listItems', () => {
  it('returns a normalized page from the backend', async () => {
    const result = await listItems(itemSearchSchema.parse({ pageSize: 10 }));
    expect(result.items).toHaveLength(10);
    expect(result.total).toBe(53);
    expect(result.pageCount).toBe(6);
  });

  it('applies the status filter', async () => {
    const result = await listItems(itemSearchSchema.parse({ status: 'active', pageSize: 100 }));
    expect(result.items.every((item) => item.status === 'active')).toBe(true);
  });
});
