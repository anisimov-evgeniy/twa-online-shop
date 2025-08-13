import { createContext, useCallback, useEffect, useMemo, useState, useContext } from 'react';
import type { PropsWithChildren } from 'react';
import { ConfigProvider, theme as antdTheme } from 'antd';
import ThemeVars from '@/app/providers/ThemeVars.tsx';

export type ThemeMode = 'light' | 'dark';
const THEME_KEY = 'themeMode';

export const ThemeCtx = createContext<{
  mode: ThemeMode;
  toggle: () => void;
  set: (m: ThemeMode) => void;
}>({
  mode: 'light',
  toggle: () => {},
  set: () => {},
});

export function useTheme() {
  return useContext(ThemeCtx);
}

export default function ThemeProvider({ children }: PropsWithChildren) {
  const [mode, setMode] = useState<ThemeMode>(
    () => (localStorage.getItem(THEME_KEY) as ThemeMode) || 'light',
  );

  useEffect(() => {
    localStorage.setItem(THEME_KEY, mode);
    document.documentElement.setAttribute('data-theme', mode);
  }, [mode]);

  const algo = useMemo(
    () => (mode === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm),
    [mode],
  );

  const toggle = useCallback(() => setMode((m) => (m === 'dark' ? 'light' : 'dark')), []);
  const set = useCallback((m: ThemeMode) => setMode(m), []);

  return (
    <ThemeCtx.Provider value={{ mode, toggle, set }}>
      <ConfigProvider theme={{ algorithm: algo }}>
        <ThemeVars />
        {children}
      </ConfigProvider>
    </ThemeCtx.Provider>
  );
}
