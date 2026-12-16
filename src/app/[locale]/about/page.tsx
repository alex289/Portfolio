import NetgoIcon from '@/components/icons/netgo';
import WestfaelischeHochschuleIcon from '@/components/icons/westfaelische-hochschule';
import { skillLabels, skills } from '@/components/skills';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('pages.about');
  return { title: t('title') };
}

export default async function About() {
  'use cache';
  const t = await getTranslations('pages.about');

  const birthDate = new Date(2002, 1, 1);
  const today = new Date();
  const hasHadBirthday =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() &&
      today.getDate() >= birthDate.getDate());
  const age =
    today.getFullYear() - birthDate.getFullYear() - (hasHadBirthday ? 0 : 1);

  const skillGroups = [
    { label: t('languages'), items: skills.languages },
    { label: t('frameworks'), items: skills.frameworks },
    { label: t('tools'), items: skills.tools },
  ];

  return (
    <section className="animate-fade-up mx-auto max-w-3xl px-6 pt-12 pb-8 sm:pt-16">
      <header>
        <h1 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">
          {t('title')}
        </h1>
      </header>

      <p className="mt-6 max-w-2xl text-[15px] leading-7 text-muted-foreground">
        {t.rich('bio', {
          age,
          br: () => <br />,
          netgo: (chunks) => (
            <HoverCard>
              <HoverCardTrigger
                delay={100}
                closeDelay={100}
                render={
                  <a
                    href="https://netgo.de"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer font-medium text-foreground underline decoration-primary/45 decoration-dotted underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
                  />
                }>
                {chunks}
              </HoverCardTrigger>
              <HoverCardContent className="w-72">
                <div className="space-y-2">
                  <NetgoIcon className="h-5 w-auto text-foreground" />
                  <span className="sr-only">netgo</span>
                  <p className="text-sm text-muted-foreground">
                    {t('netgo-description')}
                  </p>
                  <a
                    href="https://netgo.de"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs font-medium text-primary hover:underline">
                    {t('netgo-link')} →
                  </a>
                </div>
              </HoverCardContent>
            </HoverCard>
          ),
          wh: (chunks) => (
            <HoverCard>
              <HoverCardTrigger
                delay={100}
                closeDelay={100}
                render={
                  <a
                    href="https://w-hs.de"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer font-medium text-foreground underline decoration-primary/45 decoration-dotted underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
                  />
                }>
                {chunks}
              </HoverCardTrigger>
              <HoverCardContent className="w-72">
                <div className="space-y-2">
                  <WestfaelischeHochschuleIcon className="h-10 w-auto text-foreground" />
                  <span className="sr-only">Westfälische Hochschule</span>
                  <p className="text-sm text-muted-foreground">
                    {t('wh-description')}
                  </p>
                  <a
                    href="https://w-hs.de"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs font-medium text-primary hover:underline">
                    {t('wh-link')} →
                  </a>
                </div>
              </HoverCardContent>
            </HoverCard>
          ),
        })}
      </p>

      {/* At a glance */}
      <div className="mt-10 divide-y divide-border/60 border-y border-border/60">
        <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[140px_1fr] sm:gap-4">
          <span className="font-mono text-[11px] tracking-wider text-muted-foreground/80 uppercase">
            {t('glance.work')}
          </span>
          <div className="text-sm">
            <span className="font-medium text-foreground">
              {t('glance.work-role')}
            </span>
            <span className="text-muted-foreground"> · netgo</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[140px_1fr] sm:gap-4">
          <span className="font-mono text-[11px] tracking-wider text-muted-foreground/80 uppercase">
            {t('glance.education')}
          </span>
          <div className="text-sm">
            <span className="font-medium text-foreground">
              {t('glance.education-degree')}
            </span>
            <span className="text-muted-foreground">
              {' '}
              · Westfälische Hochschule
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[140px_1fr] sm:gap-4">
          <span className="font-mono text-[11px] tracking-wider text-muted-foreground/80 uppercase">
            {t('glance.beyond')}
          </span>
          <p className="text-sm text-muted-foreground">
            {t('glance.beyond-list')}
          </p>
        </div>
      </div>

      {/* Skills */}
      <div className="mt-12">
        <h2 className="flex items-center gap-2 text-sm font-medium tracking-tight text-foreground">
          <span className="font-mono text-xs text-primary/80">01</span>
          <span>{t('skillsTitle')}</span>
        </h2>

        <div className="mt-6 space-y-6">
          {skillGroups.map((group) => (
            <div key={group.label}>
              <h3 className="mb-3 font-mono text-[11px] tracking-wider text-muted-foreground/80 uppercase">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => {
                  const key = String(skill.key ?? '');
                  const label = skillLabels[key] ?? key;
                  return (
                    <span
                      key={key}
                      className="group inline-flex items-center gap-2 rounded-lg border border-border/70 bg-card/50 px-2.5 py-1.5 text-xs font-medium text-foreground/90 transition-colors hover:border-primary/40 hover:bg-accent/50 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:opacity-85 [&_svg]:transition-opacity group-hover:[&_svg]:opacity-100">
                      {skill}
                      <span>{label}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 border-t border-border/60 pt-6">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary">
          <span>{t('my-projects')}</span>
          <ArrowRight className="size-3.5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
        </Link>
      </div>
    </section>
  );
}
