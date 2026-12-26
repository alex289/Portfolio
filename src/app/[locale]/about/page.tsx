import profilePic from '../../../../public/static/images/konietzko_alexander.jpg';
import NetgoIcon from '@/components/icons/netgo';
import WestfaelischeHochschuleIcon from '@/components/icons/westfaelische-hochschule';
import { HoloCard } from '@/components/holo-card';
import { PageHeader } from '@/components/page-header';
import { skillNames, skills } from '@/components/skills';
import { Button } from '@/components/ui/button';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { ArrowRight } from 'lucide-react';
import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';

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
  const age = today.getFullYear() - birthDate.getFullYear();

  return (
    <>
      <PageHeader title={t('title')} />

      <div className="grid items-start gap-4 @3xl:grid-cols-[minmax(0,1fr)_17rem]">
        <section className="rounded-xl border bg-card p-5 shadow-xs @3xl:p-7">
          <p className="max-w-[68ch] leading-relaxed text-muted-foreground">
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
                        className="text-sm text-brand hover:underline">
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
                        className="text-sm text-brand hover:underline">
                        {t('wh-link')} →
                      </a>
                    </div>
                  </HoverCardContent>
                </HoverCard>
              ),
            })}
          </p>

          <Button
            variant="outline"
            className="mt-6"
            nativeButton={false}
            render={<Link href="/projects" />}>
            {t('my-projects')}
            <ArrowRight />
          </Button>
        </section>

        <HoloCard className="w-28 rounded-full @max-3xl:-order-1 @3xl:w-full">
          <Image
            alt="Alexander Konietzko"
            src={profilePic}
            placeholder="blur"
            sizes="272px"
            className="block h-auto w-full"
          />
        </HoloCard>
      </div>

      <h2 className="mt-8 mb-3 text-lg font-semibold tracking-[-0.02em]">
        {t('skillsTitle')}
      </h2>
      <div className="grid items-start gap-4 @2xl:grid-cols-2 @4xl:grid-cols-3">
        {(['languages', 'frameworks', 'tools'] as const).map((group) => (
          <section
            key={group}
            className="rounded-xl border bg-card p-5 shadow-xs">
            <h3 className="text-sm font-medium">{t(group)}</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3 text-sm">
              {skills[group].map((icon) => (
                <li
                  key={icon.key}
                  className="flex items-center gap-2.5 [&>svg]:size-5 [&>svg]:shrink-0">
                  {icon}
                  {skillNames[icon.key as keyof typeof skillNames]}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
