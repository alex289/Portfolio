import { ExternalLink, Star } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { Project } from '@/lib/github';
import { Button } from '../ui/button';

export function ProjectLanguage({ language }: Pick<Project, 'language'>) {
  return (
    <span className="flex items-center gap-1.5">
      {language.color && (
        <span
          className="size-2 shrink-0 rounded-full"
          style={{ backgroundColor: language.color }}
        />
      )}
      {language.name}
    </span>
  );
}

export function ProjectStars({ count }: { count: number }) {
  const t = useTranslations('pages.projects');
  if (count === 0) return null;
  return (
    <span className="flex items-center gap-1 tabular-nums">
      <Star aria-hidden className="size-3.5" />
      <span aria-hidden>{count}</span>
      <span className="sr-only">{t('stars', { count })}</span>
    </span>
  );
}

// Sits above the link that covers the whole card or row.
export function ProjectHomepage({ project }: { project: Project }) {
  const t = useTranslations('pages.projects');
  if (!project.homepage) return null;
  const label = t('website', { name: project.name });
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      className="relative z-10 -my-2"
      nativeButton={false}
      render={
        <a
          href={project.homepage}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
        />
      }>
      <ExternalLink />
    </Button>
  );
}
