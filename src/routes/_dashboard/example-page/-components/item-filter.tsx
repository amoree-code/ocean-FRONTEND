import { useEffect, useState } from 'react';
import { Input } from '@/shared/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select';
import type { ItemSearch } from '../-schemas/item-search.schema';

interface ItemFilterProps {
  search: ItemSearch;
  onChange: (patch: Partial<ItemSearch>) => void;
}

export function ItemFilter({ search, onChange }: ItemFilterProps) {
  const [text, setText] = useState(search.search);

  // Keep the box in sync when the URL changes (back/forward, reset).
  useEffect(() => setText(search.search), [search.search]);

  // Debounce typing into the URL; any filter change returns to page 1.
  useEffect(() => {
    if (text === search.search) return;
    const timer = setTimeout(() => onChange({ search: text, page: 1 }), 300);
    return () => clearTimeout(timer);
  }, [text, search.search, onChange]);

  return (
    <div className="flex flex-wrap gap-4">
      <Input
        className="w-full sm:w-64"
        value={text}
        placeholder="Search by name…"
        aria-label="Search"
        onChange={(event) => setText(event.target.value)}
      />
      <Select
        value={search.status}
        onValueChange={(status) => onChange({ status: status as ItemSearch['status'], page: 1 })}
      >
        <SelectTrigger className="w-40" aria-label="Status">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All</SelectItem>
          <SelectItem value="active">Active</SelectItem>
          <SelectItem value="inactive">Inactive</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
