import { ThemeProvider as NextThemesProvider } from 'next-themes';
import type { ReactNode } from 'react';

// next-themes renders an inline script for server-rendered pages. It never runs in this app, and React
// logs an error for it; as a data block it is ignored. The theme itself is set by an effect.
const SCRIPT_PROPS = { type: 'application/json' };

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      scriptProps={SCRIPT_PROPS}
    >
      {children}
    </NextThemesProvider>
  );
}
