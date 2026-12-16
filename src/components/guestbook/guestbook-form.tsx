'use client';

import { useTranslations } from 'next-intl';
import { useRef } from 'react';
import { createMessage } from '@/app/[locale]/guestbook/actions';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '../ui/input-group';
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
    <form ref={formRef} action={handleSubmit}>
      <InputGroup className="h-11 rounded-xl border-border/80 bg-card/50 transition-colors focus-within:border-primary/50">
        <InputGroupInput
          name="message"
          placeholder={t('placeholder')}
          required
          maxLength={500}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="default" size="sm" type="submit">
            {t('submit')}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </form>
  );
}
