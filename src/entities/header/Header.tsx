import { Switch, Space, Typography, Button } from 'antd';
import { useTranslation } from 'react-i18next';
import i18n from '@/shared/i18n';
import { useTheme } from '@/app/providers/ThemeProvider';
import { useLocation, useNavigate } from 'react-router-dom';
import WebApp from '@twa-dev/sdk';
import { useIsTelegram } from '@/features/auth/useIsTelegram';
import { PoweroffOutlined, TranslationOutlined, LeftOutlined } from '@ant-design/icons';
import styles from './Header.module.scss';

export default function Header() {
  const { t } = useTranslation();
  const { mode, toggle } = useTheme();
  const isTelegram = useIsTelegram();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const token = localStorage.getItem('accessToken');

  const fullName = localStorage.getItem('username') || t('common.guest');

  const handleExit = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('username');
    navigate('/login');
  };

  const toggleLang = () => {
    const next = i18n.language === 'ru' ? 'en' : 'ru';
    i18n.changeLanguage(next);
  };

  const showBack = pathname !== '/' && pathname !== '/login';

  return (
    <header key={fullName} className={styles.topbar}>
      <div className={styles.left}>
        {showBack ? (
          <Button className={styles.backBtn} icon={<LeftOutlined />} onClick={() => navigate(-1)} />
        ) : (
          <Typography.Text className={styles.title} strong>
            {fullName}
          </Typography.Text>
        )}
      </div>

      <Space className={styles.controls} size={8} align="center" wrap>
        <span className={styles.label}>{t('common.theme')}</span>
        <Switch checked={mode === 'dark'} onChange={toggle} />

        <Button icon={<TranslationOutlined />} onClick={toggleLang}>
          {t('common.language').toUpperCase()}
        </Button>

        {(token || isTelegram) &&
          (isTelegram ? (
            <Button danger icon={<PoweroffOutlined />} onClick={() => WebApp.close()}>
              {t('common.close')}
            </Button>
          ) : (
            <Button danger icon={<PoweroffOutlined />} onClick={handleExit}>
              {t('common.logout')}
            </Button>
          ))}
      </Space>
    </header>
  );
}
