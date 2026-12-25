import { exampleStore } from '../../-data';

/** With a backend: `await axios.put(`/example/${id}`, { name })`. */
export async function updateExampleName(id: string, name: string): Promise<void> {
  exampleStore.items = exampleStore.items.map((item) =>
    item.id === id ? { ...item, name } : item,
  );
}
