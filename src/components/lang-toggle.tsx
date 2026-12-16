'use client';

import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';

export function LanguageToggle() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations('layout.language');

  const nextLocale = locale === 'en' ? 'de' : 'en';

  function toggleLanguage() {
    router.push(pathname, { locale: nextLocale, scroll: false });
  }

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      onClick={toggleLanguage}
      aria-label={t('toggle')}
      title={t('toggle')}
      data-umami-event="language-switcher-click"
      className="font-mono text-xs text-muted-foreground hover:text-foreground">
      {locale.toUpperCase()}
    </Button>
  );
}
