'use client';

import { useTranslations } from 'next-intl';
import { authClient, User } from '@/lib/auth-client';
import { Button } from '@/components/ui/button';
import { Blobatar } from '@blobatar/react';
import GitHubIcon from '../icons/github';
import GoogleIcon from '../icons/google';
import { LogOut } from 'lucide-react';
import { useRouter } from '@/i18n/navigation';
import { Badge } from '../ui/badge';
import { useEffect, useState } from 'react';
import 'blobatar/motion.css';

export function SignInButtons() {
  const t = useTranslations('pages.guestbook.auth');
  const [lastMethod, setLastMethod] = useState<string | null>(null);

  // Hydration error fix
  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    setLastMethod(authClient.getLastUsedLoginMethod());
  }, []);

  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border bg-card p-8 text-center">
      <p className="text-muted-foreground">{t('sign-in-prompt')}</p>
      <div className="flex flex-col gap-3 md:flex-row">
        <Button
          className="md:flex-1"
          variant={lastMethod === 'github' ? 'default' : 'outline'}
          onClick={async () =>
            await authClient.signIn.social({
              provider: 'github',
              callbackURL: '/guestbook',
            })
          }>
          <GitHubIcon className="mr-2" />
          {t('sign-in-github')}
          {lastMethod === 'github' && (
            <Badge className="ml-2" variant="secondary">
              Last used
            </Badge>
          )}
        </Button>
        <Button
          className="md:flex-1"
          variant={lastMethod === 'google' ? 'default' : 'outline'}
          onClick={async () =>
            await authClient.signIn.social({
              provider: 'google',
              callbackURL: '/guestbook',
            })
          }>
          <GoogleIcon className="mr-2" />
          {t('sign-in-google')}
          {lastMethod === 'google' && (
            <Badge className="ml-2" variant="secondary">
              Last used
            </Badge>
          )}
        </Button>
      </div>
    </div>
  );
}

export function UserInfo({ user }: { user: User }) {
  const t = useTranslations('pages.guestbook.auth');
  const router = useRouter();

  async function logOut() {
    await authClient.signOut();
    router.refresh();
  }
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
        <Blobatar
          name={user.name}
          animate="always"
          className="size-8 shrink-0"
        />
        <span>
          {t('signed-in-as')}{' '}
          <span className="font-medium text-foreground">{user.name}</span>
        </span>
      </div>
      <Button
        variant="ghost"
        size="sm"
        className="text-muted-foreground"
        onClick={async () => await logOut()}>
        <LogOut />
        {t('sign-out')}
      </Button>
    </div>
  );
}
