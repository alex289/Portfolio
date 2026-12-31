import { cn } from 'cn';
import GitHubIcon from './icons/github';
import LinkedInIcon from './icons/linkedin';

const socialLinks = [
  {
    href: 'https://github.com/alex289',
    label: 'GitHub',
    icon: GitHubIcon,
  },
  {
    href: 'https://www.linkedin.com/in/alexander-konietzko/',
    label: 'LinkedIn',
    icon: LinkedInIcon,
  },
] as const;

export default function SocialIcons({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-1', className)}>
      {socialLinks.map(({ href, label, icon: Icon }) => (
        <a
          key={label}
          aria-label={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground">
          <Icon className="size-3.5" />
        </a>
      ))}
    </div>
  );
}
