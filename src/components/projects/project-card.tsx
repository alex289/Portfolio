import { ArrowUpRight, Star } from 'lucide-react';
import { cn } from 'cn';
import type { Project } from '@/lib/github';
import GitHubIcon from '../icons/github';

type ProjectCardProps = {
  project: Project;
  variant?: 'row' | 'card';
  index?: number;
};

export function ProjectCard({
  project,
  variant = 'card',
  index,
}: ProjectCardProps) {
  const topics = project.topics.slice(0, 4);

  if (variant === 'row') {
    const label =
      index !== undefined ? String(index + 1).padStart(2, '0') : null;

    return (
      <article className="group -mx-3 rounded-xl px-3 py-5 transition-colors hover:bg-muted/40">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-2.5">
              {label && (
                <span className="font-mono text-[11px] text-muted-foreground/70 tabular-nums transition-colors group-hover:text-primary">
                  {label}
                </span>
              )}
              <a
                href={project.homepage || project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="truncate text-base font-medium tracking-tight text-foreground transition-colors group-hover:text-primary">
                {project.name}
              </a>
            </div>

            {project.description && (
              <p className="mt-1.5 line-clamp-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
            )}

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
              {project.language.name && (
                <span className="inline-flex items-center gap-1.5">
                  {project.language.color && (
                    <span
                      aria-hidden="true"
                      className="size-2 rounded-full"
                      style={{ backgroundColor: project.language.color }}
                    />
                  )}
                  <span>{project.language.name}</span>
                </span>
              )}

              {project.stargazerCount > 0 && (
                <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                  <Star className="size-3 text-muted-foreground/70 transition-colors group-hover:text-primary" />
                  {project.stargazerCount}
                </span>
              )}

              {topics.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-md bg-muted/80 px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                      {topic}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1 pt-0.5">
            {project.homepage && (
              <a
                href={project.homepage}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} live`}
                className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-background hover:text-primary">
                <ArrowUpRight className="size-4" />
              </a>
            )}
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} GitHub`}
              className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-background hover:text-foreground">
              <GitHubIcon className="size-3.5" />
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        'group flex h-full flex-col justify-between bg-background p-5 transition-colors hover:bg-muted/35',
      )}>
      <div>
        <div className="flex items-start justify-between gap-3">
          <a
            href={project.homepage || project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="truncate text-[15px] font-medium tracking-tight text-foreground transition-colors group-hover:text-primary">
            {project.name}
          </a>

          <div className="-mt-1 -mr-1.5 flex shrink-0 items-center gap-0.5">
            {project.homepage && (
              <a
                href={project.homepage}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} live`}
                className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-primary">
                <ArrowUpRight className="size-3.5" />
              </a>
            )}
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} GitHub`}
              className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
              <GitHubIcon className="size-3.5" />
            </a>
          </div>
        </div>

        {project.description && (
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
        )}
      </div>

      <div className="mt-5 space-y-3">
        {topics.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {topics.map((topic) => (
              <span
                key={topic}
                className="rounded-md bg-muted/70 px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                {topic}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between border-t border-border/50 pt-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            {project.language.color && (
              <span
                aria-hidden="true"
                className="size-2 rounded-full"
                style={{ backgroundColor: project.language.color }}
              />
            )}
            <span>{project.language.name}</span>
          </span>

          {project.stargazerCount > 0 && (
            <span className="inline-flex items-center gap-1 font-mono tabular-nums">
              <Star className="size-3 text-muted-foreground/70 transition-colors group-hover:text-primary" />
              {project.stargazerCount}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
