'use client';

import { FolderGit2, House, NotebookPen, UserRound } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { LanguageToggle } from './lang-toggle';
import { ModeToggle } from './mode-toggle';
import SocialIcons from './social-icons';

const navLinks = [
  { href: '/', label: 'home', icon: House },
  { href: '/projects', label: 'projects', icon: FolderGit2 },
  { href: '/about', label: 'about', icon: UserRound },
  { href: '/guestbook', label: 'guestbook', icon: NotebookPen },
] as const;

function Wordmark() {
  return (
    <Link href="/" className="text-[15px] font-semibold tracking-[-0.03em]">
      alexander<span className="text-muted-foreground">konietzko</span>
    </Link>
  );
}

function NavLinks({ className }: { className: string }) {
  const t = useTranslations('layout.navigation');
  const pathname = usePathname();

  return navLinks.map(({ href, label, icon: Icon }) => (
    <Link
      key={href}
      href={href}
      aria-current={pathname === href ? 'page' : undefined}
      className={className}>
      <Icon className="size-4 shrink-0" />
      {t(label)}
    </Link>
  ));
}

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh flex-col border-r bg-sidebar px-3 pt-5 pb-3 md:flex">
      <div className="px-2.5">
        <Wordmark />
      </div>
      <nav className="mt-6 flex flex-col gap-0.5">
        <NavLinks className="flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm text-muted-foreground transition-colors hover:bg-foreground/4 hover:text-foreground aria-[current=page]:bg-foreground/6 aria-[current=page]:font-medium aria-[current=page]:text-foreground" />
      </nav>
      <div className="mt-auto flex items-center justify-between border-t pt-3">
        <SocialIcons />
        <div className="flex">
          <LanguageToggle />
          <ModeToggle />
        </div>
      </div>
    </aside>
  );
}

export function MobileHeader() {
  return (
    <header className="sticky top-0 z-40 flex h-13 items-center justify-between border-b bg-background/85 pr-2 pl-4 backdrop-blur-sm md:hidden">
      <Wordmark />
      <div className="flex">
        <LanguageToggle />
        <ModeToggle />
      </div>
    </header>
  );
}

export function MobileTabs() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t bg-sidebar pb-[env(safe-area-inset-bottom)] md:hidden">
      <NavLinks className="flex h-14 flex-col items-center justify-center gap-1 text-[11px] text-muted-foreground aria-[current=page]:font-medium aria-[current=page]:text-brand" />
    </nav>
  );
}
