import type { Project } from '@/lib/github';
import { ProjectCover } from './project-cover';
import { ProjectHomepage, ProjectLanguage, ProjectStars } from './project-meta';

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border bg-card shadow-xs transition-shadow hover:shadow-md has-[a:focus-visible]:ring-3 has-[a:focus-visible]:ring-ring/50">
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="outline-none after:absolute after:inset-0">
        <ProjectCover name={project.name} index={index} />
      </a>
      <div className="flex flex-1 flex-col gap-4 p-5 pt-4">
        <p className="text-sm text-muted-foreground">{project.description}</p>
        <div className="mt-auto flex h-4 items-center gap-4 text-xs text-muted-foreground">
          <ProjectLanguage language={project.language} />
          <ProjectStars count={project.stargazerCount} />
          <span className="ml-auto">
            <ProjectHomepage project={project} />
          </span>
        </div>
      </div>
    </article>
  );
}
