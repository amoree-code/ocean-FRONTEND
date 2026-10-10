import { faker } from '@faker-js/faker';
import { HttpResponse, http } from 'msw';
import { apiConfig } from '@/shared/lib/http/api-config';

interface MockItem {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

faker.seed(42);
let items: MockItem[] = Array.from({ length: 53 }, (_, index) => ({
  id: String(index + 1),
  name: faker.commerce.productName(),
  description: faker.commerce.productDescription(),
  status: faker.helpers.arrayElement(['active', 'inactive'] as const),
  createdAt: faker.date.past({ years: 1 }).toISOString(),
}));
let nextId = items.length + 1;

const url = `${apiConfig.baseURL}/items`;

export function resetItems() {
  faker.seed(42);
  nextId = 54;
  items = Array.from({ length: 53 }, (_, index) => ({
    id: String(index + 1),
    name: faker.commerce.productName(),
    description: faker.commerce.productDescription(),
    status: faker.helpers.arrayElement(['active', 'inactive'] as const),
    createdAt: faker.date.past({ years: 1 }).toISOString(),
  }));
}

export const itemHandlers = [
  http.get(url, ({ request }) => {
    const params = new URL(request.url).searchParams;
    const page = Number(params.get('page') ?? 1);
    const pageSize = Number(params.get('pageSize') ?? 25);
    const search = (params.get('search') ?? '').toLowerCase();
    const status = params.get('status') ?? 'all';
    const sort = (params.get('sort') ?? 'createdAt') as 'name' | 'createdAt';
    const direction = params.get('order') === 'asc' ? 1 : -1;

    const filtered = items
      .filter((item) => item.name.toLowerCase().includes(search))
      .filter((item) => status === 'all' || item.status === status)
      .sort((a, b) => (a[sort] < b[sort] ? -1 : a[sort] > b[sort] ? 1 : 0) * direction);

    return HttpResponse.json({
      items: filtered.slice((page - 1) * pageSize, page * pageSize),
      total: filtered.length,
    });
  }),
  http.get(`${url}/:id`, ({ params }) => {
    const item = items.find((candidate) => candidate.id === params.id);
    return item ? HttpResponse.json(item) : new HttpResponse(null, { status: 404 });
  }),
  http.post(url, async ({ request }) => {
    const body = (await request.json()) as Omit<MockItem, 'id' | 'createdAt'>;
    const item = { ...body, id: String(nextId++), createdAt: new Date().toISOString() };
    items = [item, ...items];
    return HttpResponse.json(item, { status: 201 });
  }),
  http.put(`${url}/:id`, async ({ params, request }) => {
    const body = (await request.json()) as Omit<MockItem, 'id' | 'createdAt'>;
    const index = items.findIndex((candidate) => candidate.id === params.id);
    const current = items[index];
    if (!current) return new HttpResponse(null, { status: 404 });
    const updated = { ...current, ...body };
    items[index] = updated;
    return HttpResponse.json(updated);
  }),
  http.delete(`${url}/:id`, ({ params }) => {
    items = items.filter((candidate) => candidate.id !== params.id);
    return new HttpResponse(null, { status: 204 });
  }),
];
