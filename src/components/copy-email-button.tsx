'use client';

import { Check, Mail } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { toast } from './ui/toast';

const EMAIL = 'me@alexanderkonietzko.com';

export function CopyEmailButton() {
  const t = useTranslations('pages.home');
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      toast.add({
        type: 'success',
        title: t('email-copied'),
        description: EMAIL,
      });
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={t('copy-email')}
      className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border/80 bg-card/60 px-2.5 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground">
      {copied ? (
        <Check className="size-3.5 text-primary" />
      ) : (
        <Mail className="size-3.5" />
      )}
      <span className="font-mono">{EMAIL}</span>
    </button>
  );
}
