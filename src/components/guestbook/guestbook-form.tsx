'use client';

import { useTranslations } from 'next-intl';
import { useRef } from 'react';
import { createMessage } from '@/app/[locale]/guestbook/actions';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { toast } from '../ui/toast';

export function GuestbookForm() {
  const t = useTranslations('pages.guestbook.form');
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    try {
      await createMessage(formData);
      formRef.current?.reset();
    } catch (error) {
      const message = (error as Error).message;
      toast.add({
        type: 'error',
        title: t('error.title'),
        description:
          message === 'RATE_LIMIT_EXCEEDED' ? t('error.rate-limit') : message,
        priority: 'high',
      });
    }
  }

  return (
    <form ref={formRef} action={handleSubmit} className="flex flex-col gap-3">
      <label htmlFor="guestbook-message" className="sr-only">
        {t('label')}
      </label>
      <Textarea
        id="guestbook-message"
        name="message"
        placeholder={t('placeholder')}
        required
        maxLength={500}
        rows={3}
        className="min-h-24 rounded-[10px] bg-background px-3.5 py-3 text-base shadow-none md:text-base"
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs text-muted-foreground">
          {t('rate-hint')}
        </span>
        <Button
          type="submit"
          className="h-11 rounded-[10px] px-4.5 text-[15px]">
          {t('submit')}
        </Button>
      </div>
    </form>
  );
}
