import { cn } from 'cn';
import type { ComponentProps } from 'react';
import { Badge } from '@/components/ui/badge';

type BadgeProps = ComponentProps<typeof Badge>;
export type StatusVariant = NonNullable<BadgeProps['variant']> | 'success' | 'warning';

/* The official Badge has no success or warning variant; these two tones are the only addition. */
const TONES = {
  success: 'bg-success/15 text-success dark:bg-success/20 [a]:hover:bg-success/25',
  warning: 'bg-warning/15 text-warning dark:bg-warning/20 [a]:hover:bg-warning/25',
} as const;

/** The official Badge, plus a success and a warning tone for statuses. */
export function StatusBadge({
  variant,
  className,
  ...props
}: Omit<BadgeProps, 'variant'> & { variant?: StatusVariant }) {
  if (variant === 'success' || variant === 'warning') {
    return <Badge variant="secondary" className={cn(TONES[variant], className)} {...props} />;
  }
  return <Badge variant={variant} className={className} {...props} />;
}
