'use client';

import { useTheme } from 'next-themes';
import { useTranslations } from 'next-intl';
import { useRef, useState } from 'react';
import { toast } from '@/components/ui/toast';
import { useSecrets } from './secrets/secrets-provider';

const FLICKS_FOR_TAKEOVER = 5;
const FLICK_WINDOW_MS = 3000;

/** Theme toggle drawn as a wall light switch. Flick it fast enough and the smart home takes over. */
export function LightSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  const t = useTranslations('palette');
  const tSecrets = useTranslations('secrets');
  const { unlock } = useSecrets();
  const flicks = useRef<number[]>([]);
  const [flickering, setFlickering] = useState(false);

  function handleClick() {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');

    const now = Date.now();
    flicks.current = [
      ...flicks.current.filter((time) => now - time < FLICK_WINDOW_MS),
      now,
    ];

    if (flicks.current.length >= FLICKS_FOR_TAKEOVER) {
      flicks.current = [];
      setFlickering(true);
      toast.add({ type: 'warning', title: tSecrets('lights-takeover') });
      unlock('lights');
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      onAnimationEnd={() => setFlickering(false)}
      aria-label={t('toggle-theme')}
      data-umami-event="theme-switcher-click"
      className="flex size-8 items-center justify-center rounded-lg border bg-card transition-colors hover:border-primary/40 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      style={
        flickering
          ? { animation: 'lights-flicker 0.8s ease-in-out' }
          : undefined
      }>
      <span
        aria-hidden="true"
        className="flex h-[18px] w-3 justify-center rounded-[3px] border-[1.5px] border-foreground p-[2px]">
        <span className="h-1.5 w-1 rounded-[1px] bg-foreground transition-transform duration-150 dark:translate-y-[6px]" />
      </span>
    </button>
  );
}
