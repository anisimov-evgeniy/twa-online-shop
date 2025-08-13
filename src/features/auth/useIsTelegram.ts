import WebApp from '@twa-dev/sdk';

export function useIsTelegram() {
  return Boolean(WebApp.initDataUnsafe?.user);
}
