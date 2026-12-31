'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { createMessage } from '@/app/[locale]/guestbook/actions';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { toast } from '../ui/toast';

export function GuestbookForm() {
  const t = useTranslations('pages.guestbook.form');
  const [draft, setDraft] = useState('');
  const [pending, setPending] = useState(false);

  async function handleSubmit(formData: FormData) {
    if (pending || !draft.trim()) return;
    setPending(true);
    try {
      const result = await createMessage(formData);
      if (result?.error) {
        toast.add({
          type: 'error',
          title: t('error.title'),
          description: t(`error.${result.error}`),
        });
        return;
      }
      setDraft('');
      toast.add({ type: 'success', title: t('success') });
    } catch {
      toast.add({
        type: 'error',
        title: t('error.title'),
        description: t('error.failed'),
        priority: 'high',
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      aria-busy={pending}
      onSubmit={(event) => {
        event.preventDefault();
        void handleSubmit(new FormData(event.currentTarget));
      }}>
      <Textarea
        className="max-h-64 min-h-28 bg-background p-3"
        name="message"
        aria-label={t('placeholder')}
        placeholder={t('placeholder')}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        required
        readOnly={pending}
        maxLength={500}
      />
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground tabular-nums">
          {draft.length} / 500
        </span>
        <Button
          type="submit"
          className="px-5"
          disabled={pending || !draft.trim()}>
          {pending ? t('pending') : t('submit')}
        </Button>
      </div>
    </form>
  );
}
