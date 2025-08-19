import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import WebApp from '@twa-dev/sdk';
import { authApi } from '@/shared/api/client';
import { useIsTelegram } from './useIsTelegram';
import { t } from 'i18next';

export function useTelegramAuth() {
  const navigate = useNavigate();
  const isTelegram = useIsTelegram();

  useEffect(() => {
    const initData = WebApp.initData || import.meta.env.VITE_TG_INIT_DATA;
    const token = localStorage.getItem('accessToken');

    if (!isTelegram && !token) {
      navigate('/login');
      return;
    }

    if (!token && initData) {
      authApi.authenticateWithTelegram({ initData }).then(({ data }) => {
        localStorage.setItem('accessToken', data.accessToken);
        // имя из Telegram
        const user = WebApp.initDataUnsafe?.user;
        const name =
          (user?.first_name && user?.last_name && `${user.first_name} ${user.last_name}`) ||
          user?.first_name ||
          user?.username ||
          t('common.guest');
        localStorage.setItem('username', name);
      });
    }
  }, [isTelegram, navigate]);
}
