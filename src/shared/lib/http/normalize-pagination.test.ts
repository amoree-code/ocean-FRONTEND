import { normalizePage } from './normalize-pagination';

describe('normalizePage', () => {
  it('reads items and total and computes page count', () => {
    const page = normalizePage<number>({ items: [1, 2], total: 53 }, { page: 2, pageSize: 25 });
    expect(page).toEqual({ items: [1, 2], total: 53, page: 2, pageSize: 25, pageCount: 3 });
  });

  it('accepts alternative field names and empty bodies', () => {
    expect(normalizePage<number>({ data: [1], count: 1 }, { page: 1, pageSize: 10 }).total).toBe(1);
    expect(normalizePage<number>(undefined, { page: 1, pageSize: 10 }).pageCount).toBe(1);
  });
});
