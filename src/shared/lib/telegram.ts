export function getTelegramOpenLink(
  bot = import.meta.env.VITE_TG_BOT_USERNAME as string,
  startApp?: string,
) {
  if (!bot) return 'https://t.me'; // fallback
  const web = `https://t.me/${bot}${startApp ? `?startapp=${encodeURIComponent(startApp)}` : ''}`;
  const deep = `tg://resolve?domain=${bot}${startApp ? `&startapp=${encodeURIComponent(startApp)}` : ''}`;

  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  // На мобильных - deep link, в десктоп/браузере - web
  return isMobile ? deep : web;
}
