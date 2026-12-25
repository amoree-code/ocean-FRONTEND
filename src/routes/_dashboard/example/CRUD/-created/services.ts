import { exampleStore } from '../../-data';
import type { ExampleItem } from '../-list/type';
import type { CreateExampleValues } from './schema';

/** With a backend: `(await axios.post<ExampleItem>('/example', body)).data`. */
export async function createExample(body: CreateExampleValues): Promise<ExampleItem> {
  const item: ExampleItem = {
    id: crypto.randomUUID(),
    name: body.name,
    status: 'ACTIVE',
    createdAt: new Date().toISOString(),
  };
  exampleStore.items = [item, ...exampleStore.items];
  return item;
}
