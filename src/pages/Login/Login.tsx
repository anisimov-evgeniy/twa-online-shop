import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Form, Input, Card, Typography, Divider } from 'antd';
import { useTranslation } from 'react-i18next';
import { getTelegramOpenLink } from '@/shared/lib/telegram';
import styles from './Login.module.scss';

export default function Login() {
  const { t, i18n } = useTranslation();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = (values: { username: string; password: string }) => {
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem('accessToken', 'mock_token_123');
      localStorage.setItem('username', values.username);
      navigate('/');
    }, 800);
  };

  return (
    <div className={styles.wrapper}>
      {/* key — чтобы обновить плейсхолдеры/валидацию при смене языка */}
      <Card className={styles.card} key={i18n.language}>
        <Typography.Title level={3} className={styles.title}>
          {t('login.title')}
        </Typography.Title>

        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item
            label={t('login.username')}
            name="username"
            rules={[{ required: true, message: t('login.username_placeholder') }]}
          >
            <Input placeholder={t('login.username_placeholder')} />
          </Form.Item>

          <Form.Item
            label={t('login.password')}
            name="password"
            rules={[{ required: true, message: t('login.password_placeholder') }]}
          >
            <Input.Password placeholder={t('login.password_placeholder')} />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              {t('login.submit')}
            </Button>
          </Form.Item>
        </Form>

        <Divider>{t('login.or')}</Divider>

        <Button
          block
          type="default"
          onClick={() => {
            const url = getTelegramOpenLink();
            window.location.href = url;
          }}
        >
          {t('login.with_telegram')}
        </Button>
      </Card>
    </div>
  );
}
