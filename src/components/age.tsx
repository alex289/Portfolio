'use client';

import { useFormatter, useTranslations } from 'next-intl';
import { useEffect, useState, type ReactNode } from 'react';

const BIRTH_DATE = new Date(2002, 1, 1);

/** Age in the bio. Hover or focus it to watch the seconds tick. */
export function Age({ children }: { children: ReactNode }) {
  const t = useTranslations('pages.about');
  const format = useFormatter();
  const [seconds, setSeconds] = useState<number | null>(null);

  useEffect(() => {
    const tick = () =>
      setSeconds(Math.floor((Date.now() - BIRTH_DATE.getTime()) / 1000));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span
      tabIndex={0}
      className="group relative border-b border-dotted border-primary text-foreground outline-none">
      {children}
      {seconds !== null && (
        <span
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-0 mb-2 rounded-lg bg-foreground px-2.5 py-1 font-mono text-xs whitespace-nowrap text-background tabular-nums opacity-0 transition-opacity group-hover:opacity-100 group-focus:opacity-100">
          {t('age-seconds', { seconds: format.number(seconds) })}
        </span>
      )}
    </span>
  );
}
