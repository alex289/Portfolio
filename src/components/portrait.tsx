'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useRef, useState } from 'react';
import profilePic from '../../public/static/images/konietzko_alexander.jpg';
import { useSecrets } from './secrets/secrets-provider';

const CLICKS_FOR_IPPON = 10;

/** Profile photo. Ten clicks scores an ippon (a nod to Jiu Jitsu). */
export function Portrait() {
  const t = useTranslations('pages.home');
  const tSecrets = useTranslations('secrets');
  const { unlock } = useSecrets();
  const clicks = useRef(0);
  const [ippon, setIppon] = useState(0);

  function handleClick() {
    clicks.current += 1;
    if (clicks.current >= CLICKS_FOR_IPPON) {
      clicks.current = 0;
      setIppon((n) => n + 1);
      unlock('portrait');
    }
  }

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        onClick={handleClick}
        aria-label={t('portrait-hint')}
        className="block rounded-full transition-transform focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.97]">
        <Image
          alt="Alexander Konietzko"
          height={500}
          width={500}
          src={profilePic}
          placeholder="blur"
          sizes="184px"
          preload
          className="size-32 rounded-full border object-cover sm:size-46"
        />
      </button>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-1.5 bottom-2.5 rounded-full border bg-card px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
        {t('portrait-hint')}
      </span>
      {ippon > 0 && (
        <span
          key={ippon}
          role="status"
          className="pointer-events-none absolute -top-4 left-1/2 rounded-lg bg-foreground px-3 py-1 font-mono text-sm font-medium whitespace-nowrap text-background"
          style={{ animation: 'ippon 1.6s ease-out forwards' }}>
          {tSecrets('ippon')}
        </span>
      )}
    </div>
  );
}
