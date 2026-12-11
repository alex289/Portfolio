import NetgoIcon from '@/components/icons/netgo';
import WestfaelischeHochschuleIcon from '@/components/icons/westfaelische-hochschule';
import { skills } from '@/components/skills';
import { PageTitle } from '@/components/marks';
import Image from 'next/image';
import profile from '../../../../public/static/images/konietzko_alexander.png';
import { HoloCard } from '@/components/holo-card';
import SocialIcons from '@/components/social-icons';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card';
import { Separator } from '@/components/ui/separator';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { ArrowRight } from 'lucide-react';
import { Metadata } from 'next';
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

  const today = new Date();
  const age = today.getFullYear() - 2002 - (today.getMonth() === 0 ? 1 : 0);

  return (
    <section className="site-width page-content">
      <div className="grid items-start gap-9 md:grid-cols-[1fr_12rem] md:gap-12">
        <div>
          <PageTitle>{t('title')}</PageTitle>
          <p className="mt-7 max-w-[62ch] text-[17px] leading-relaxed text-muted-foreground">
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
                        className="cursor-pointer text-foreground underline decoration-dotted underline-offset-4"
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
                        className="text-sm text-primary hover:underline">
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
                        className="cursor-pointer text-foreground underline decoration-dotted underline-offset-4"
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
                        className="text-sm text-primary hover:underline">
                        {t('wh-link')} →
                      </a>
                    </div>
                  </HoverCardContent>
                </HoverCard>
              ),
            })}
          </p>

          <Link href="/projects" className="text-link mt-7">
            {t('my-projects')} <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mx-auto flex w-44 flex-col items-center gap-5 md:w-full">
          <HoloCard className="w-full rounded-full">
            <Image
              alt="Alexander Konietzko"
              src={profile}
              placeholder="blur"
              sizes="192px"
              className="h-auto w-full"
            />
          </HoloCard>
          <SocialIcons />
        </div>
      </div>
      <Separator className="my-12" />
      <h2 className="section-title">{t('skillsTitle')}</h2>
      <div className="mt-8 grid gap-8 md:grid-cols-3">
        {(['languages', 'frameworks', 'tools'] as const).map((group) => (
          <div key={group}>
            <h3 className="mb-4 font-medium">{t(group)}</h3>
            <div className="flex flex-wrap gap-2">
              {skills[group].map((skill) => (
                <HoverCard key={skill.key}>
                  <HoverCardTrigger
                    delay={20}
                    closeDelay={100}
                    render={
                      <button
                        aria-label={String(skill.key)}
                        className="grid size-11 place-items-center rounded-lg border bg-card transition-colors hover:border-primary [&>svg]:size-7"
                      />
                    }>
                    {skill}
                  </HoverCardTrigger>
                  <HoverCardContent className="w-auto px-3 py-1.5">
                    {skill.key}
                  </HoverCardContent>
                </HoverCard>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
