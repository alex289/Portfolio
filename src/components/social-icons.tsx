import { Mail } from 'lucide-react';
import GitHubIcon from './icons/github';
import LinkedInIcon from './icons/linkedin';

const socialLinks = [
  { href: 'https://github.com/alex289', label: 'GitHub', Icon: GitHubIcon },
  {
    href: 'https://www.linkedin.com/in/alexander-konietzko/',
    label: 'LinkedIn',
    Icon: LinkedInIcon,
  },
  { href: 'mailto:me@alexanderkonietzko.com', label: 'Email', Icon: Mail },
];

export default function SocialIcons({ labels = false }: { labels?: boolean }) {
  return (
    <div
      className={labels ? 'flex items-center sm:gap-6' : 'flex items-center'}>
      {socialLinks.map(({ href, label, Icon }) => (
        <a
          key={label}
          aria-label={label}
          title={label}
          href={href}
          target={href.startsWith('https') ? '_blank' : undefined}
          rel="noopener noreferrer"
          className={`inline-flex h-10 items-center justify-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary ${labels ? 'w-10 sm:w-auto' : 'w-10'}`}>
          <Icon className="size-[18px]" />
          {labels && <span className="hidden sm:inline">{label}</span>}
        </a>
      ))}
    </div>
  );
}
