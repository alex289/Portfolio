import type { Project } from '@/lib/github';
import { LanguageDot } from './language-dot';

/** Compact project entry used in the home page list. */
export function ProjectRow({ project }: { project: Project }) {
  return (
    <li className="border-b">
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group grid grid-cols-[minmax(0,1fr)_auto] gap-6 py-6">
        <div className="min-w-0">
          <p className="text-lg font-medium transition-colors group-hover:text-primary">
            {project.name}
          </p>
          {project.description && (
            <p className="mt-1 text-[15px] text-muted-foreground">
              {project.description}
            </p>
          )}
        </div>
        <div className="flex items-start gap-5 pt-1 font-mono text-[13px] whitespace-nowrap text-muted-foreground">
          <LanguageDot language={project.language} />
          {project.stargazerCount > 0 && (
            <span>★ {project.stargazerCount}</span>
          )}
        </div>
      </a>
    </li>
  );
}
