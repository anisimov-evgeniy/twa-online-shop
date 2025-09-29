import React from 'react';
import ReactDOM from 'react-dom/client';
import AppRouter from '@/app/router';
import QueryProvider from '@/app/providers/QueryProvider';
import ThemeProvider from '@/app/providers/ThemeProvider';
import '@/shared/i18n';

import '@/shared/styles/global.scss';
import { LogProvider } from '@/entities/debug/context/LogContext.tsx';

async function enableMocks() {
  if (import.meta.env.VITE_USE_MOCKS === 'true') {
    const { worker } = await import('@/mocks/browser');
    await worker.start({ onUnhandledRequest: 'bypass' });
  }
}

enableMocks().then(() => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <ThemeProvider>
        <QueryProvider>
          <LogProvider>
            <AppRouter />
          </LogProvider>
        </QueryProvider>
      </ThemeProvider>
    </React.StrictMode>,
  );
});
