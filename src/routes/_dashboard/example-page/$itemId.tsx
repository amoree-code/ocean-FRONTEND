import { createFileRoute } from '@tanstack/react-router';
import { roles } from '@/app/config/roles';
import { requireRole } from '@/shared/lib/guards/require-role';
import { ItemDetails } from './-components/item-details';
import { itemDetailOptions } from './-queries/item.queries';

export const Route = createFileRoute('/_dashboard/example-page/$itemId')({
  staticData: { roles: [roles.admin, roles.user], titleKey: 'items:detailsTitle' },
  beforeLoad: ({ context }) => requireRole(context.user, [roles.admin, roles.user]),
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(itemDetailOptions(params.itemId)),
  component: () => <ItemDetails itemId={Route.useParams().itemId} />,
});
