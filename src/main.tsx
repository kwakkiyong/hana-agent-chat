import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';

import { ROUTER } from '@app/router/Router.tsx';
import '@app/styles/index.css';

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
    <Toaster position='top-center' />
    <RouterProvider router={ROUTER} />
  </QueryClientProvider>,
);