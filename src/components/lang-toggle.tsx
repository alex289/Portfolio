'use client';

import { Globe, ChevronDown, Check } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { type Locale, useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

export function LanguageToggle() {
  const current = useLocale();
  const t = useTranslations('layout.navigation');
  const pathname = usePathname();
  const router = useRouter();

  function setLanguage(language: Locale) {
    router.push(pathname, { locale: language, scroll: false });
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" aria-label={t('language')}>
            <Globe className="size-4.5" />
            {current.toUpperCase()}
            <ChevronDown className="size-3.5" />
          </Button>
        }
      />
      <DropdownMenuContent align="end">
        {routing.locales.map((locale) => (
          <DropdownMenuItem
            key={locale}
            onClick={() => setLanguage(locale)}
            data-umami-event="language-switcher-click">
            {locale === 'de' ? 'Deutsch' : 'English'}
            {locale === current && <Check className="ml-auto" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
