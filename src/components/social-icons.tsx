import GitHubIcon from './icons/github';
import LinkedInIcon from './icons/linkedin';
import { Button } from './ui/button';

const socialLinks = [
  {
    href: 'https://github.com/alex289',
    label: 'GitHub',
    icon: <GitHubIcon />,
  },
  {
    href: 'https://www.linkedin.com/in/alexander-konietzko/',
    label: 'LinkedIn',
    icon: <LinkedInIcon />,
  },
] as const;

export default function SocialIcons({ labels }: { labels?: boolean }) {
  return (
    <div className={labels ? 'flex gap-2' : 'flex'}>
      {socialLinks.map(({ href, label, icon }) => (
        <Button
          key={label}
          size={labels ? 'default' : 'icon-sm'}
          variant={labels ? 'outline' : 'ghost'}
          className={labels ? 'bg-card px-3 dark:bg-card' : undefined}
          nativeButton={false}
          render={
            <a
              aria-label={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            />
          }>
          {icon}
          {labels && label}
        </Button>
      ))}
    </div>
  );
}
