import { createFileRoute } from '@tanstack/react-router';
import { ItemDetails } from './-components/item-details';
import { itemDetailOptions } from './-queries/item.queries';

export const Route = createFileRoute('/_dashboard/example-page/$itemId')({
  staticData: { titleKey: 'items:detailsTitle' },
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(itemDetailOptions(params.itemId)),
  component: () => <ItemDetails itemId={Route.useParams().itemId} />,
});
