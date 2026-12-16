'use client';

import { Dialog } from '@base-ui/react/dialog';
import {
  BookOpen,
  FolderGit2,
  Home,
  Languages,
  Lightbulb,
  Lock,
  Mail,
  Music,
  SquareTerminal,
  SunMoon,
  User,
  type LucideIcon,
} from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { useEffect, useState, type KeyboardEvent } from 'react';
import { usePathname, useRouter } from '@/i18n/navigation';
import { playFurElise } from '@/lib/piano';
import { useSecrets } from './secrets/secrets-provider';

export const OPEN_PALETTE_EVENT = 'open-command-palette';

type Command = {
  id: string;
  label: string;
  hint?: string;
  icon: LucideIcon;
  locked?: boolean;
  run?: () => void;
};

export function openCommandPalette() {
  window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));
}

export function CommandPalette() {
  const t = useTranslations('palette');
  const tNav = useTranslations('layout.navigation');
  const tSecrets = useTranslations('secrets');
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const { resolvedTheme, setTheme } = useTheme();
  const { found, total, unlock } = useSecrets();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((value) => !value);
      }
    };
    const onOpen = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, []);

  const navigation: Command[] = [
    {
      id: 'home',
      label: tNav('home'),
      icon: Home,
      run: () => router.push('/'),
    },
    {
      id: 'projects',
      label: tNav('projects'),
      icon: FolderGit2,
      run: () => router.push('/projects'),
    },
    {
      id: 'about',
      label: tNav('about'),
      icon: User,
      run: () => router.push('/about'),
    },
    {
      id: 'guestbook',
      label: tNav('guestbook'),
      icon: BookOpen,
      run: () => router.push('/guestbook'),
    },
    {
      id: 'theme',
      label: t('toggle-theme'),
      icon: SunMoon,
      run: () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark'),
    },
    {
      id: 'language',
      label: t('switch-language'),
      icon: Languages,
      run: () =>
        router.replace(pathname, {
          locale: locale === 'en' ? 'de' : 'en',
          scroll: false,
        }),
    },
  ];

  const secrets: Command[] = [
    {
      id: 'hire',
      label: 'sudo hire alex',
      hint: t('hire'),
      icon: Mail,
      run: () => {
        unlock('palette');
        window.location.href =
          'mailto:me@alexanderkonietzko.com?subject=sudo%20hire%20alex';
      },
    },
    {
      id: 'lights',
      label: 'sudo lights off',
      hint: t('lights'),
      icon: Lightbulb,
      run: () => {
        unlock('palette');
        setTheme('dark');
      },
    },
    found.has('piano')
      ? {
          id: 'piano',
          label: 'sudo play für-elise',
          hint: tSecrets('names.piano'),
          icon: Music,
          run: () => {
            unlock('palette');
            playFurElise();
          },
        }
      : {
          id: 'piano',
          label: 'sudo ••••• •••',
          hint: t('locked-piano'),
          icon: Lock,
          locked: true,
        },
    found.has('konami')
      ? {
          id: 'konami',
          label: 'sudo terminal',
          hint: tSecrets('names.konami'),
          icon: SquareTerminal,
          run: () => {
            unlock('palette');
            document.documentElement.classList.toggle('terminal');
          },
        }
      : {
          id: 'konami',
          label: 'sudo ••••',
          hint: t('locked-konami'),
          icon: Lock,
          locked: true,
        },
  ];

  const normalized = query.trim().toLowerCase();
  const isSudo = normalized.startsWith('sudo');
  const results = (isSudo ? secrets : navigation).filter(
    (command) =>
      command.locked ||
      normalized === '' ||
      command.label.toLowerCase().includes(normalized) ||
      (isSudo && 'sudo'.startsWith(normalized)),
  );
  const runnable = results.filter((command) => !command.locked);
  const activeIndex = Math.min(active, Math.max(runnable.length - 1, 0));

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (!next) {
      setQuery('');
      setActive(0);
    }
  }

  function run(command: Command | undefined) {
    if (!command?.run) return;
    handleOpenChange(false);
    command.run();
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((activeIndex + 1) % Math.max(runnable.length, 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive(
        (activeIndex - 1 + runnable.length) % Math.max(runnable.length, 1),
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      run(runnable[activeIndex]);
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-foreground/30 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 dark:bg-black/60" />
        <Dialog.Popup className="fixed top-[15vh] left-1/2 z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-2xl border bg-popover text-popover-foreground shadow-2xl transition duration-150 data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0">
          <Dialog.Title className="sr-only">{t('title')}</Dialog.Title>
          <label className="flex h-14 items-center gap-3 border-b px-4">
            <span aria-hidden="true" className="font-mono text-primary">
              ›
            </span>
            <span className="sr-only">{t('placeholder')}</span>
            <input
              autoFocus
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder={t('placeholder')}
              spellCheck={false}
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent font-mono text-base outline-none placeholder:text-muted-foreground"
            />
            <kbd className="rounded-md border px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
              esc
            </kbd>
          </label>

          <div className="max-h-[50vh] overflow-y-auto p-2">
            <p className="px-2.5 pt-2 pb-1.5 font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
              {isSudo
                ? t('secret', {
                    found: found.size,
                    total,
                  })
                : t('go-to')}
            </p>
            {results.length === 0 ? (
              <p className="px-2.5 py-6 text-center text-sm text-muted-foreground">
                {t('empty')}
              </p>
            ) : (
              <ul>
                {results.map((command) => {
                  const Icon = command.icon;
                  const isActive =
                    !command.locked && runnable[activeIndex] === command;
                  return (
                    <li key={command.id}>
                      <button
                        type="button"
                        disabled={command.locked}
                        onClick={() => run(command)}
                        onMouseMove={() =>
                          !command.locked &&
                          setActive(runnable.indexOf(command))
                        }
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left disabled:cursor-default ${isActive ? 'bg-accent text-accent-foreground' : ''}`}>
                        <Icon
                          aria-hidden="true"
                          className={`size-[18px] shrink-0 ${isActive ? '' : 'text-muted-foreground'}`}
                          strokeWidth={1.75}
                        />
                        <span className="min-w-0 flex-1">
                          <span
                            className={`block text-sm ${isSudo ? 'font-mono' : ''} ${command.locked ? 'text-muted-foreground' : ''}`}>
                            {command.label}
                          </span>
                          {command.hint && (
                            <span
                              className={`block text-[13px] ${isActive ? '' : 'text-muted-foreground'}`}>
                              {command.hint}
                            </span>
                          )}
                        </span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="font-mono text-xs">
                            ↵
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="flex h-10 items-center gap-4 border-t bg-background px-4 font-mono text-[11px] text-muted-foreground">
            <span>↑↓ {t('move')}</span>
            <span>↵ {t('run')}</span>
            <span className="ml-auto tabular-nums">
              {found.size}/{total}
            </span>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
