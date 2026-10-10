import { itemSearchSchema } from '../-schemas/item-search.schema';

describe('itemSearchSchema', () => {
  it('fills defaults for an empty URL', () => {
    expect(itemSearchSchema.parse({})).toEqual({
      page: 1,
      pageSize: 25,
      search: '',
      status: 'all',
      sort: 'createdAt',
      order: 'desc',
    });
  });

  it('falls back instead of throwing on bad values', () => {
    const result = itemSearchSchema.parse({ page: -4, pageSize: 5000, status: 'nope', order: 'x' });
    expect(result).toMatchObject({ page: 1, pageSize: 25, status: 'all', order: 'desc' });
  });

  it('keeps valid values', () => {
    expect(itemSearchSchema.parse({ page: '3', status: 'active', sort: 'name' })).toMatchObject({
      page: 3,
      status: 'active',
      sort: 'name',
    });
  });
});
