import { Badge } from '@/components/ui/badge';
import type { Project } from '@/lib/github';
import { ProjectTile } from './project-cover';
import { ProjectHomepage, ProjectLanguage, ProjectStars } from './project-meta';

export function ProjectRow({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <li className="relative flex gap-3.5 px-4 py-4 transition-colors hover:bg-foreground/3 has-[a:focus-visible]:bg-foreground/5 @3xl:px-5">
      <ProjectTile name={project.name} index={index} />
      <div className="min-w-0 flex-1">
        <h2 className="text-sm font-medium wrap-anywhere">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="outline-none after:absolute after:inset-0">
            {project.name}
          </a>
        </h2>
        <p className="mt-0.5 text-sm text-muted-foreground">
          {project.description}
        </p>
        {project.topics.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {project.topics.map((topic) => (
              <Badge key={topic} variant="secondary" className="font-normal">
                {topic}
              </Badge>
            ))}
          </div>
        )}
        <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground @2xl:hidden">
          <ProjectLanguage language={project.language} />
          <ProjectStars count={project.stargazerCount} />
        </div>
      </div>
      <div className="hidden w-24 shrink-0 pt-0.5 text-xs text-muted-foreground @2xl:block">
        <ProjectLanguage language={project.language} />
      </div>
      <div className="hidden w-10 shrink-0 pt-0.5 text-xs text-muted-foreground @2xl:block">
        <ProjectStars count={project.stargazerCount} />
      </div>
      <div className="w-8 shrink-0 pt-1.5">
        <ProjectHomepage project={project} />
      </div>
    </li>
  );
}
