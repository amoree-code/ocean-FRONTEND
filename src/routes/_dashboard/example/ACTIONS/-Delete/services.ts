import { exampleStore } from '../../-data';

/** With a backend: `await axios.delete(`/example/${id}`)`. */
export async function deleteExample(id: string): Promise<void> {
  exampleStore.items = exampleStore.items.filter((item) => item.id !== id);
}
