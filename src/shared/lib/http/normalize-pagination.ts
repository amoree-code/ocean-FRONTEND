export interface Page<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  pageCount: number;
}

export interface PageRequest {
  page: number;
  pageSize: number;
}

// Adapt this single function when a backend paginates in another shape
// (e.g. { data, meta: { total } } or { results, count }).
export function normalizePage<T>(raw: unknown, request: PageRequest): Page<T> {
  const body = (raw ?? {}) as Record<string, unknown>;
  const items = (body.items ?? body.data ?? body.results ?? []) as T[];
  const total = Number(body.total ?? body.count ?? items.length);
  return {
    items,
    total,
    page: request.page,
    pageSize: request.pageSize,
    pageCount: Math.max(1, Math.ceil(total / request.pageSize)),
  };
}
