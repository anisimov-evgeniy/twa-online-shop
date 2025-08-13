import { useEffect } from 'react';
import { theme } from 'antd';
import { useTheme } from '@/app/providers/ThemeProvider';

export default function ThemeVars() {
  const { token } = theme.useToken();
  const { mode } = useTheme();

  useEffect(() => {
    const root = document.documentElement;
    const set = (k: string, v: string | number) => root.style.setProperty(k, String(v));

    if (mode === 'dark') {
      // Мягкая тёмная палитра
      set('--color-bg', '#121417'); // общий фон — тёмно-синий/серый
      set('--color-bg-container', '#1d2025'); // фон карточек
      set('--color-border', 'rgba(255,255,255,0.08)');
      set('--color-text', '#f1f1f1');
      set('--color-text-secondary', 'rgba(255,255,255,0.65)');
      set('--color-primary', '#3b82f6'); // синий акцент
    } else {
      // Светлая палитра
      set('--color-bg', '#ffffff');
      set('--color-bg-container', '#ffffff');
      set('--color-border', '#d9d9d9');
      set('--color-text', '#1f1f1f');
      set('--color-text-secondary', '#595959');
      set('--color-primary', '#1677ff');
    }

    // Базовые переменные, чтобы остальной UI подхватил токены AntD
    set('--font-size', `${token.fontSize}px`);
    set('--font-size-sm', `${token.fontSizeSM}px`);
    set('--line-height', String(token.lineHeight));
  }, [token, mode]);

  return null;
}
