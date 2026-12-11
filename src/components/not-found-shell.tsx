'use client';

import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useRouter } from '@/i18n/navigation';
import { useSecrets } from './secrets/secrets-provider';

type Line = { kind: 'input' | 'output' | 'muted'; text: string };

const PAGES = ['about', 'projects', 'guestbook'] as const;
type Page = (typeof PAGES)[number];

const HELP = [
  'help        show this list',
  'ls          list pages',
  'cd <page>   go to a page',
  'cat <file>  print a file',
  'whoami      who are you?',
  'clear       clear the screen',
  'exit        go home',
];

/** A tiny fake shell on the 404 page. */
export function NotFoundShell() {
  const t = useTranslations('pages.not-found');
  const pathname = usePathname();
  const router = useRouter();
  const { unlock } = useSecrets();
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<Line[]>(() => [
    { kind: 'input', text: `cd ${pathname}` },
    { kind: 'muted', text: `cd: no such file or directory: ${pathname}` },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'nearest' });
  }, [lines]);

  function respond(command: string): Line[] | 'clear' {
    const [name = '', ...args] = command.split(/\s+/);
    const arg = args.join(' ').replace(/\/$/, '');

    switch (name) {
      case '':
        return [];
      case 'help':
        return HELP.map((text) => ({ kind: 'output', text }));
      case 'ls':
        return [
          {
            kind: 'output',
            text: 'about/  projects/  guestbook/  secrets.txt',
          },
        ];
      case 'cd':
        if (!arg || arg === '~' || arg === '/') {
          router.push('/');
          return [];
        }
        if ((PAGES as readonly string[]).includes(arg)) {
          router.push(`/${arg as Page}`);
          return [];
        }
        return [
          { kind: 'muted', text: `cd: no such file or directory: ${arg}` },
        ];
      case 'cat':
        if (arg === 'secrets.txt') {
          return [
            { kind: 'muted', text: 'cat: secrets.txt: Permission denied' },
          ];
        }
        return [{ kind: 'muted', text: `cat: ${arg || '?'}: No such file` }];
      case 'whoami':
        return [{ kind: 'output', text: 'guest (but a curious one)' }];
      case 'sudo':
        if (args.join(' ').startsWith('rm -rf')) {
          return [{ kind: 'muted', text: 'Nice try.' }];
        }
        return [
          { kind: 'output', text: '[sudo] password for guest: ********' },
          {
            kind: 'muted',
            text: 'guest is not in the sudoers file. This incident will be reported.',
          },
          { kind: 'muted', text: '(Hint: the ⌘K palette knows sudo.)' },
        ];
      case 'clear':
        return 'clear';
      case 'exit':
        router.push('/');
        return [];
      default:
        return [{ kind: 'muted', text: `command not found: ${name}` }];
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const command = input.trim();
    setInput('');
    if (command) unlock('shell');

    const output = respond(command);
    setLines((prev) =>
      output === 'clear'
        ? []
        : [...prev, { kind: 'input', text: command }, ...output],
    );
  }

  return (
    <div
      role="region"
      aria-label={t('terminal')}
      onClick={() => inputRef.current?.focus()}
      className="min-w-0 overflow-hidden rounded-2xl border border-[#16161d] bg-[#16161d] text-[#d9d9e0] dark:border-border">
      <div className="flex h-10 items-center gap-2 border-b border-[#2a2a33] px-4">
        <span className="size-2.5 rounded-full bg-[#3a3a45]" />
        <span className="size-2.5 rounded-full bg-[#3a3a45]" />
        <span className="size-2.5 rounded-full bg-[#3a3a45]" />
        <span className="ml-2 font-mono text-xs text-[#8a8a96]">
          guest@alexanderkonietzko: ~
        </span>
      </div>
      <div className="max-h-96 overflow-y-auto p-5 font-mono text-[13.5px] leading-[1.75]">
        {lines.map((line, index) => (
          <p
            key={index}
            className={`wrap-anywhere whitespace-pre-wrap ${line.kind === 'muted' ? 'text-[#8a8a96]' : ''}`}>
            {line.kind === 'input' && (
              <span className="text-[#a9acf2]">~ $ </span>
            )}
            {line.text}
          </p>
        ))}
        <form onSubmit={handleSubmit} className="flex gap-2">
          <span aria-hidden="true" className="text-[#a9acf2]">
            ~ $
          </span>
          <label htmlFor="shell-input" className="sr-only">
            {t('input')}
          </label>
          <input
            id="shell-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent caret-[#d9d9e0] outline-none"
          />
        </form>
        <div ref={endRef} />
      </div>
    </div>
  );
}
