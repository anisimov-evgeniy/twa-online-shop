import { useEffect } from 'react';
import { Link, Outlet } from 'react-router-dom';
import WebApp from '@twa-dev/sdk';
import Header from '@/entities/header/Header.tsx';
import { useTelegramAuth } from '@/features/auth/useTelegramAuth';
import styles from './AppLayout.module.scss';
import DebugPanel from '@/entities/debug/DebugPanel.tsx';

export default function AppLayout() {
  useTelegramAuth();

  useEffect(() => {
    WebApp.ready();
    WebApp.expand();
  }, []);

  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main} role="main">
        <div className={styles.container}>
          <Outlet />
        </div>
      </main>
      <footer className={styles.footer}>
        <Link to="/about">О компании</Link>
      </footer>
      <DebugPanel />
    </div>
  );
}
