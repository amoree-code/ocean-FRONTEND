import { createFileRoute } from '@tanstack/react-router';
import { Table2 } from 'lucide-react';
import { ItemPage } from './-components/item-page';
import { itemListOptions } from './-queries/item.queries';
import { itemSearchSchema } from './-schemas/item-search.schema';

// The page declares how it appears in the sidebar.

export const Route = createFileRoute('/_dashboard/example-page/')({
  staticData: { nav: { labelKey: 'navigation:items', icon: Table2 } },
  validateSearch: itemSearchSchema,
  loaderDeps: ({ search }) => ({ search }),
  loader: ({ context, deps }) => context.queryClient.ensureQueryData(itemListOptions(deps.search)),
  component: ItemRoute,
});

function ItemRoute() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <ItemPage
      search={search}
      onSearchChange={(patch) => navigate({ search: (prev) => ({ ...prev, ...patch }) })}
    />
  );
}
