import { Toaster } from '@/components/ui/sonner';
import { useIsMobile } from '@/lib/use-mobile';
import { useLocale } from '@/provider/locale-provider';

const belowHeader = { top: 'calc(var(--layout-header-height) + 1rem)' };

/**
 * The app's toasts: the official `Toaster`, placed for the reader. Sonner's `position` is physical,
 * so the top corner follows the language's direction (the end side: right in English, left in
 * Arabic); on a phone they are centred. Both start below the header, so its buttons stay reachable.
 * Their colours are the theme's (`--success`, `--warning`, `--destructive`), set in `layout.css`.
 */
export function AppToaster() {
  const { dir } = useLocale();
  const isMobile = useIsMobile();
  const position = isMobile ? 'top-center' : dir === 'rtl' ? 'top-left' : 'top-right';

  return (
    // A click on a toast is not a click outside an open dialog, which would close it and lose the form.
    <div role="presentation" onPointerDown={(event) => event.stopPropagation()}>
      <Toaster
        richColors
        closeButton
        dir={dir}
        position={position}
        offset={belowHeader}
        mobileOffset={belowHeader}
        visibleToasts={3}
      />
    </div>
  );
}
