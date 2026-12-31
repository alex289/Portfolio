import {
  ArrowUpRight,
  CodeXml,
  FileText,
  Terminal,
  Container,
  Bell,
  GitPullRequest,
  Grid3x3,
  ExternalLink,
  Piano,
  Presentation,
  Star,
  PanelsTopLeft,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { Project } from '@/lib/github';

const projectDetails: Record<
  string,
  {
    icon: typeof CodeXml;
    description?: 'typst' | 'marp' | 'piano';
  }
> = {
  Portfolio: { icon: PanelsTopLeft },
  'marp-collab': { icon: Presentation, description: 'marp' },
  'piano-esp-mqtt': { icon: Piano, description: 'piano' },
  'whs-typst-templates': { icon: FileText, description: 'typst' },
  'piano-practice': { icon: Piano },
  dotfiles: { icon: Terminal },
  astronvim_config: { icon: Terminal },
  'docker-traefik-netcup-companion': { icon: Container },
  'docker-image-transfer-action': { icon: Container },
  'open-pull-request-creator': { icon: GitPullRequest },
  'qis-note-notifier': { icon: Bell },
  ConwaysGameOfLife: { icon: Grid3x3 },
};

export function ProjectCard({
  project,
  featured = false,
  onTopic,
}: {
  project: Project;
  featured?: boolean;
  onTopic?: (topic: string) => void;
}) {
  const t = useTranslations('pages.projects');
  const details = projectDetails[project.name];
  const Icon = details?.icon ?? CodeXml;
  return (
    <article className="group relative grid grid-cols-[auto_1fr_auto] items-start gap-x-3 gap-y-2 py-5 sm:grid-cols-[auto_1fr_auto_auto] sm:items-center sm:gap-x-5 sm:py-6">
      <div className="grid size-10 place-items-center rounded-lg bg-secondary text-primary sm:size-11">
        <Icon className="size-5 sm:size-5.5" strokeWidth={1.7} />
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-1.5">
          <h3 className="text-[17px] font-semibold tracking-tight wrap-anywhere">
            <a
              className="transition-colors after:absolute after:inset-0 hover:text-primary focus-visible:text-primary"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer">
              {featured && details?.description
                ? t(`names.${details.description}`)
                : project.name}
            </a>
          </h3>
          {!featured && project.homepage && (
            <a
              className="relative z-10 p-1 text-muted-foreground hover:text-primary"
              href={project.homepage}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('website', { project: project.name })}>
              <ExternalLink className="size-4" />
            </a>
          )}
        </div>
        <p className="mt-1 text-[15px] leading-relaxed wrap-anywhere text-muted-foreground">
          {featured && details?.description
            ? t(details.description)
            : project.description}
        </p>
        {onTopic && project.topics.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-primary">
            {project.topics.map((topic) => (
              <li key={topic} className="wrap-anywhere">
                <button
                  type="button"
                  className="relative z-10 py-1 underline-offset-2 hover:underline"
                  onClick={() => onTopic(topic)}>
                  #{topic}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="col-start-2 row-start-2 flex items-center gap-4 text-[13px] text-muted-foreground sm:col-auto sm:row-auto">
        {project.language.name && (
          <span className="flex items-center gap-2 sm:w-22">
            <span
              className="size-2 rounded-full bg-muted-foreground"
              style={{ backgroundColor: project.language.color }}
            />
            {project.language.name}
          </span>
        )}
        <span className="flex items-center gap-1.5 tabular-nums sm:w-10">
          <Star className="size-4" aria-label={t('stats.stars')} />
          {project.stargazerCount ?? '–'}
        </span>
      </div>
      <ArrowUpRight
        aria-hidden="true"
        className="mt-1 size-4.5 text-muted-foreground transition-colors group-hover:text-primary sm:mt-0"
      />
    </article>
  );
}
