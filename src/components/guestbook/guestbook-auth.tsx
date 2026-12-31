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
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">{t('sign-in-prompt')}</p>
      <div className="flex flex-col gap-2">
        <Button
          variant={lastMethod === 'github' ? 'default' : 'outline'}
          onClick={async () =>
            await authClient.signIn.social({
              provider: 'github',
              callbackURL: '/guestbook',
            })
          }>
          <GitHubIcon />
          {t('sign-in-github')}
          {lastMethod === 'github' && (
            <Badge className="ml-1" variant="secondary">
              Last used
            </Badge>
          )}
        </Button>
        <Button
          variant={lastMethod === 'google' ? 'default' : 'outline'}
          onClick={async () =>
            await authClient.signIn.social({
              provider: 'google',
              callbackURL: '/guestbook',
            })
          }>
          <GoogleIcon />
          {t('sign-in-google')}
          {lastMethod === 'google' && (
            <Badge className="ml-1" variant="secondary">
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
    <div className="mb-4 flex items-center justify-between gap-2">
      <div className="flex min-w-0 items-center gap-2.5 text-sm text-muted-foreground">
        <Blobatar
          name={user.name}
          animate="always"
          className="size-10 shrink-0"
        />
        <span>
          {t('signed-in-as')}{' '}
          <strong className="block font-medium text-foreground">
            {user.name}
          </strong>
        </span>
      </div>
      <Button variant="ghost" size="sm" onClick={async () => await logOut()}>
        <LogOut />
        {t('sign-out')}
      </Button>
    </div>
  );
}
