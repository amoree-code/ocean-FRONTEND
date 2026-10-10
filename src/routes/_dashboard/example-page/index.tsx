import { createFileRoute } from '@tanstack/react-router';
import { Table2 } from 'lucide-react';
import { roles } from '@/app/config/roles';
import { requireRole } from '@/shared/lib/guards/require-role';
import { ItemPage } from './-components/item-page';
import { itemListOptions } from './-queries/item.queries';
import { itemSearchSchema } from './-schemas/item-search.schema';

// The page declares who may open it and how it appears in the sidebar.
const allowedRoles = [roles.admin, roles.user] as const;

export const Route = createFileRoute('/_dashboard/example-page/')({
  staticData: { roles: allowedRoles, nav: { labelKey: 'navigation:items', icon: Table2 } },
  validateSearch: itemSearchSchema,
  beforeLoad: ({ context }) => requireRole(context.user, allowedRoles),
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
