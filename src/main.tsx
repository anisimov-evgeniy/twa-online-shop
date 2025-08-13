import React from 'react';
import ReactDOM from 'react-dom/client';
import AppRouter from '@/app/router';
import QueryProvider from '@/app/providers/QueryProvider';
import ThemeProvider from '@/app/providers/ThemeProvider';
import '@/shared/i18n';

import '@/shared/styles/global.scss';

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
          <AppRouter />
        </QueryProvider>
      </ThemeProvider>
    </React.StrictMode>,
  );
});
