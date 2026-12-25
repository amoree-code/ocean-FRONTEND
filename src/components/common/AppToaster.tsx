import { Toaster } from '@/components/ui/sonner';
import { useLocale } from '@/provider/locale-provider';
import { useIsMobile } from '@/shared/hooks/use-mobile';

/** An error stays up longer than a success (Sonner's 4s): it is read, not glanced at. Pass it to `toast.error`. */
export const ERROR_TOAST_DURATION = 6000;

/**
 * The app's toasts: the official `Toaster`, placed for the reader. Sonner's `position` is physical,
 * so the bottom corner follows the language's direction (the end side: right in English, left in
 * Arabic); on a phone they drop from the top, clear of a dialog's buttons at the bottom.
 * Their colours are the theme's (`--success`, `--warning`, `--destructive`), set in `layout.css`.
 */
export function AppToaster() {
  const { dir } = useLocale();
  const isMobile = useIsMobile();
  const position = isMobile ? 'top-center' : dir === 'rtl' ? 'bottom-left' : 'bottom-right';

  return <Toaster richColors closeButton dir={dir} position={position} visibleToasts={3} />;
}
