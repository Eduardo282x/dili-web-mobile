import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClientProvider } from '@tanstack/react-query';
import { configureApiClient } from '@dili/shared';
import { BrowserRouter } from 'react-router';
import App from './App';
import { queryClient } from './lib/query-client';
import './index.css';

configureApiClient({
  baseURL: import.meta.env.VITE_API_URL ?? '/api',
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
