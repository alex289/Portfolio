import { PageHeader } from '@/components/page-header';
import { ProjectRow } from '@/components/projects/project-row';
import { StatStrip, TopLanguages } from '@/components/projects/stats';
import { Button } from '@/components/ui/button';
import { routing } from '@/i18n/routing';
import { getProjects, getStats } from '@/lib/github';
import { ArrowRight } from 'lucide-react';
import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('pages.projects');
  return { title: t('title') };
}

export default async function Projects() {
  const [stats, projects, t] = await Promise.all([
    getStats(),
    getProjects(),
    getTranslations('pages.projects'),
  ]);

  return (
    <>
      <PageHeader title={t('title')} description={t('description')} />

      {stats && <StatStrip stats={stats} />}

      <div className="mt-4 grid items-start gap-4 @4xl:grid-cols-[minmax(0,1fr)_17rem]">
        <section className="overflow-hidden rounded-xl border bg-card shadow-xs">
          {projects.length > 0 ? (
            <ul className="divide-y">
              {projects.map((project, index) => (
                <ProjectRow
                  key={project.name}
                  project={project}
                  index={index}
                />
              ))}
            </ul>
          ) : (
            <p className="py-12 text-center text-sm text-muted-foreground">
              {t('no-projects')}
            </p>
          )}
          <div className="border-t bg-muted/40 px-3 py-2">
            <Button
              variant="ghost"
              size="sm"
              nativeButton={false}
              render={
                <a
                  href="https://github.com/alex289?tab=repositories"
                  target="_blank"
                  rel="noreferrer noopener"
                />
              }>
              {t('all-repos')}
              <ArrowRight />
            </Button>
          </div>
        </section>

        {stats && stats.topLanguages.length > 0 && (
          <TopLanguages languages={stats.topLanguages} />
        )}
      </div>
    </>
  );
}
