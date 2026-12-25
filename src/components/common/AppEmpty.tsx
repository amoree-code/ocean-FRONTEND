import { Inbox } from 'lucide-react';
import type { ReactNode } from 'react';
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia } from '@/components/ui/empty';

/** "Nothing here" for a list or a canvas: the official Empty with an inbox icon. */
export function EmptyState({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Empty className={className}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Inbox />
        </EmptyMedia>
        <EmptyDescription>{children}</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}
