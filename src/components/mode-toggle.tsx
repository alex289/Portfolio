'use client';

import { Check, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const themes = ['light', 'dark', 'system'] as const;

export function ModeToggle() {
  const { theme, setTheme } = useTheme();
  const t = useTranslations('layout.theme');

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={t('toggle')}
            className="text-muted-foreground hover:text-foreground">
            <Sun className="size-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
            <Moon className="absolute size-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
            <span className="sr-only">{t('toggle')}</span>
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="min-w-32">
        {themes.map((item) => (
          <DropdownMenuItem
            key={item}
            onClick={() => setTheme(item)}
            data-umami-event="theme-switcher-click"
            className="flex items-center justify-between text-xs">
            <span>{t(item)}</span>
            {theme === item && <Check className="size-3.5 text-primary" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
