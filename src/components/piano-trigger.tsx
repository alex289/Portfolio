'use client';

import { useTranslations } from 'next-intl';

export const OPEN_PIANO_EVENT = 'portfolio:open-piano';

export function PianoTrigger() {
  const t = useTranslations('layout.footer');

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_PIANO_EVENT))}
      aria-label={t('piano-hint')}
      title="♪"
      className="group inline-flex size-7 items-center justify-center rounded-md text-muted-foreground/45 transition-colors hover:bg-muted/60 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
      <svg
        width="15"
        height="13"
        viewBox="0 0 15 13"
        fill="none"
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:scale-105">
        <rect
          x="0.75"
          y="0.75"
          width="13.5"
          height="11.5"
          rx="1.75"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <line
          x1="5.25"
          y1="1"
          x2="5.25"
          y2="12"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        <line
          x1="9.75"
          y1="1"
          x2="9.75"
          y2="12"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        <rect
          x="3.8"
          y="1"
          width="2.6"
          height="6.5"
          rx="0.6"
          fill="currentColor"
        />
        <rect
          x="8.6"
          y="1"
          width="2.6"
          height="6.5"
          rx="0.6"
          fill="currentColor"
        />
      </svg>
    </button>
  );
}
