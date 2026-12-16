'use client';

import { ModeToggle } from './mode-toggle';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { LanguageToggle } from './lang-toggle';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from './ui/button';
import { Menu } from 'lucide-react';
import { cn } from 'cn';

const navLinks = [
  { href: '/', label: 'home' },
  { href: '/projects', label: 'projects' },
  { href: '/about', label: 'about' },
  { href: '/guestbook', label: 'guestbook' },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const t = useTranslations('layout.navigation');

  const isActive = (href: (typeof navLinks)[number]['href']) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-14 max-w-3xl items-center justify-between px-6">
        <Link
          href="/"
          className="group inline-flex items-baseline text-sm font-medium tracking-tight">
          <span className="text-foreground">alexander</span>
          <span className="text-muted-foreground transition-colors group-hover:text-foreground">
            konietzko
          </span>
          <span
            aria-hidden="true"
            className="ml-0.5 inline-block size-1.5 rounded-full bg-primary/80 transition-transform duration-200 group-hover:scale-125"
          />
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative inline-flex h-14 items-center px-2.5 text-sm transition-colors',
                      active
                        ? 'font-medium text-foreground'
                        : 'text-muted-foreground hover:text-foreground',
                    )}>
                    {t(link.label)}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-2.5 bottom-0 h-[1.5px] rounded-full bg-primary"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div
            aria-hidden="true"
            className="mx-1.5 hidden h-3.5 w-px bg-border/80 md:block"
          />

          <div className="flex items-center gap-0.5">
            <LanguageToggle />
            <ModeToggle />

            <div className="ml-0.5 md:hidden">
              <NavigationSheet pathname={pathname} />
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

function NavigationSheet({ pathname }: { pathname: string }) {
  const t = useTranslations('layout.navigation');

  const isActive = (href: (typeof navLinks)[number]['href']) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <Sheet>
      <SheetTitle className="sr-only">{t('menu')}</SheetTitle>
      <SheetTrigger
        render={
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label={t('menu')}
            data-umami-event="mobile-menu-click">
            <Menu className="size-4" />
          </Button>
        }
      />
      <SheetContent className="px-6 py-5">
        <SheetClose
          nativeButton={false}
          render={
            <Link
              href="/"
              className="inline-flex items-baseline text-sm font-medium tracking-tight"
            />
          }>
          <span className="text-foreground">alexander</span>
          <span className="text-muted-foreground">konietzko</span>
          <span
            aria-hidden="true"
            className="ml-0.5 inline-block size-1.5 rounded-full bg-primary/80"
          />
        </SheetClose>

        <ul className="mt-8 flex flex-col gap-1">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.href}>
                <SheetClose
                  nativeButton={false}
                  render={
                    <Link
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex items-center justify-between rounded-md px-3 py-2 text-sm transition-colors',
                        active
                          ? 'bg-accent font-medium text-foreground'
                          : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground',
                      )}
                    />
                  }>
                  <span>{t(link.label)}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-primary"
                    />
                  )}
                </SheetClose>
              </li>
            );
          })}
        </ul>
      </SheetContent>
    </Sheet>
  );
}
