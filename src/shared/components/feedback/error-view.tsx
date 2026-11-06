import { useRouter } from '@tanstack/react-router';
import { Button } from '@/shared/components/ui/button';
import { toApiError } from '@/shared/lib/http/normalize-error';

export function ErrorView({ error }: { error: unknown }) {
  const router = useRouter();
  const { message, requestId } = toApiError(error);
  return (
    <div
      role="alert"
      className="flex min-h-[50vh] flex-col items-center justify-center gap-3 p-6 text-center"
    >
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="text-muted-foreground">{message}</p>
      {requestId ? <p className="text-muted-foreground text-xs">Reference: {requestId}</p> : null}
      <Button onClick={() => router.invalidate()}>Try again</Button>
    </div>
  );
}
