import GitHubIcon from '@/components/icons/github';
import LinkedInIcon from '@/components/icons/linkedin';
import { Portrait } from '@/components/portrait';
import { ProjectRow } from '@/components/projects/project-row';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { getProjects } from '@/lib/github';
import { ArrowRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const outboundLink = (href: string) =>
  function OutboundLink(chunks: ReactNode) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary hover:underline">
        {chunks}
      </a>
    );
  };

const secondaryButton =
  'flex h-11 items-center gap-2 rounded-[10px] border bg-card px-4 text-[15px] transition-colors hover:border-primary/40';

export default async function Home() {
  const [projects, t] = await Promise.all([
    getProjects(3),
    getTranslations('pages.home'),
  ]);

  const now = [
    {
      label: t('work'),
      text: t.rich('work-text', { netgo: outboundLink('https://netgo.de') }),
    },
    {
      label: t('study'),
      text: t.rich('study-text', { wh: outboundLink('https://w-hs.de') }),
    },
    { label: t('off'), text: t('off-text') },
  ];

  return (
    <div className="mx-auto max-w-5xl px-6 md:px-8">
      <section className="flex flex-col-reverse items-start justify-between gap-12 pt-20 pb-20 sm:flex-row sm:items-center sm:pt-28 sm:pb-22">
        <div className="min-w-0 flex-1">
          <p className="mb-6 font-mono text-[13px] text-muted-foreground">
            {t('eyebrow')}
          </p>
          <h1 className="text-5xl leading-[1.02] font-semibold tracking-[-0.035em] sm:text-[64px]">
            {t('name')}
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-normal text-secondary-foreground/85">
            {t('tagline')}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="flex h-11 items-center gap-2 rounded-[10px] bg-foreground px-4.5 text-[15px] font-medium text-background transition-opacity hover:opacity-85">
              {t('see-projects')}
              <ArrowRight className="size-4" strokeWidth={1.75} />
            </Link>
            <a
              href="https://github.com/alex289"
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryButton}>
              <GitHubIcon className="size-4" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/alexander-konietzko/"
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryButton}>
              <LinkedInIcon className="size-4" />
              LinkedIn
            </a>
          </div>
        </div>
        <Portrait />
      </section>

      <section className="grid border-y sm:grid-cols-3 sm:divide-x">
        {now.map((item, index) => (
          <div
            key={item.label}
            className={`py-6 ${index > 0 ? 'border-t sm:border-t-0' : ''} sm:px-6 sm:first:pl-0 sm:last:pr-0`}>
            <p className="font-mono text-xs text-muted-foreground uppercase">
              {item.label}
            </p>
            <p className="mt-2 text-[15px]">{item.text}</p>
          </div>
        ))}
      </section>

      <section className="pt-22">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-[28px] font-semibold tracking-[-0.02em]">
            {t('selected-projects')}
          </h2>
          <Link
            href="/projects"
            className="text-[15px] text-primary hover:underline">
            {t('all-projects')} →
          </Link>
        </div>

        {projects.length > 0 ? (
          <ul className="mt-7 border-t">
            {projects.map((project) => (
              <ProjectRow key={project.name} project={project} />
            ))}
          </ul>
        ) : (
          <p className="mt-12 text-center text-muted-foreground">
            {t('no-projects')}
          </p>
        )}
      </section>
    </div>
  );
}
