import { RouterProvider } from '@tanstack/react-router';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { toast } from 'sonner';
import { AppProviders } from '@/app/providers/app-providers';
import { createAppRouter } from '@/app/router/router';
import { setHttpErrorHandler } from '@/shared/lib/http/error-handler';
import { createQueryClient } from '@/shared/lib/query/query-client';
import '@/app/styles/globals.css';

const queryClient = createQueryClient();
const router = createAppRouter(queryClient);

// What a failed request does to the user. One toast per error kind, so repeats replace each other.
// Add project rules here, e.g. on "unauthorized": queryClient.clear() and navigate to the login page.
setHttpErrorHandler((error) => {
  toast.error(error.message, { id: error.code });
});

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root element');
createRoot(root).render(
  <StrictMode>
    <AppProviders client={queryClient}>
      <RouterProvider router={router} />
    </AppProviders>
  </StrictMode>,
);
