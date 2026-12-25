import { useEffect, useState } from 'react';
import { FilterBar } from '@/components/common/FilterBar';
import { Field, FieldLabel } from '@/components/ui/field';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLocale } from '@/provider/locale-provider';
import { ALL } from '@/shared/schemas/querySchema';
import type { ExampleFilter } from '../../schema';
import { EXAMPLE_STATUSES } from '../../type';

type ExampleFilterValues = Pick<ExampleFilter, 'name' | 'status'>;

type Draft = { name: string; status: string };

const EMPTY: Draft = { name: '', status: ALL };

const toDraft = ({ name, status }: ExampleFilterValues): Draft => ({
  name: name ?? '',
  status: status ?? ALL,
});

const toFilters = (draft: Draft): ExampleFilterValues => ({
  name: draft.name.trim() || undefined,
  status: EXAMPLE_STATUSES.find((status) => status === draft.status),
});

export function FilterExample({
  search,
  onApply,
}: {
  search: ExampleFilterValues;
  onApply: (filters: ExampleFilterValues) => void;
}) {
  const { t } = useLocale();
  const { name, status } = search;
  const [draft, setDraft] = useState<Draft>(() => toDraft(search));

  // The URL owns the filters: a back/forward navigation writes them back into the form.
  useEffect(() => {
    setDraft(toDraft({ name, status }));
  }, [name, status]);

  const activeCount = status ? 1 : 0;

  return (
    <FilterBar
      search={{
        id: 'filter-name',
        label: t('example.fields.name'),
        placeholder: t('example.placeholders.search'),
        value: draft.name,
        onChange: (next) => setDraft((current) => ({ ...current, name: next })),
      }}
      activeCount={activeCount}
      isFiltered={activeCount > 0 || Boolean(name)}
      onApply={() => onApply(toFilters(draft))}
      onReset={() => {
        setDraft(EMPTY);
        onApply(toFilters(EMPTY));
      }}
      onDiscard={() => setDraft(toDraft(search))}
    >
      <Field>
        <FieldLabel htmlFor="filter-status">{t('example.fields.status')}</FieldLabel>
        <Select
          value={draft.status}
          onValueChange={(next) => setDraft((current) => ({ ...current, status: next }))}
        >
          <SelectTrigger id="filter-status">
            <SelectValue placeholder={t('example.placeholders.status')} />
          </SelectTrigger>
          <SelectContent position="popper">
            <SelectItem value={ALL}>{t('example.filters.all_statuses')}</SelectItem>
            {EXAMPLE_STATUSES.map((value) => (
              <SelectItem key={value} value={value}>
                {t(`example.status.${value}`)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
    </FilterBar>
  );
}
