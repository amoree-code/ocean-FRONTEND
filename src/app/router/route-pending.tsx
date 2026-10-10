import { Skeleton } from '@/shared/components/ui/skeleton';

export function RoutePending() {
  return (
    <div className="space-y-3 p-6" aria-busy="true">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-64 w-full" />
    </div>
  );
}
