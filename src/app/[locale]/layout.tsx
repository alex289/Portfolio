import type { Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import '../globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import AnalyticsWrapper from '@/components/analytics';
import { NextIntlClientProvider } from 'next-intl';
import { routing } from '@/i18n/routing';
import { Navbar } from '@/components/navbar';
import { getLocale, getTranslations } from 'next-intl/server';
import { Metadata } from 'next';
import { Footer } from '@/components/footer';
import { EasterEgg } from '@/components/easter-egg';
import { Toaster } from '@/components/ui/toast';
import { SecretsProvider } from '@/components/secrets/secrets-provider';
import { CommandPalette } from '@/components/command-palette';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const viewport: Viewport = {
  initialScale: 1,
  width: 'device-width',
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fbfbfa' },
    { media: '(prefers-color-scheme: dark)', color: '#0f0f13' },
  ],
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations('metadata');
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_WEBSITE_URL as string),
    title: {
      default: 'Alexander Konietzko',
      template: '%s | Alexander Konietzko',
    },
    authors: [{ name: 'Alexander Konietzko' }],
    applicationName: 'Alexander Konietzko',
    description: t('description'),
    openGraph: {
      title: 'Alexander Konietzko',
      description: t('description'),
      url: process.env.NEXT_PUBLIC_WEBSITE_URL,
      siteName: 'Alexander Konietzko',
      locale: locale === 'en' ? 'en-US' : 'de-DE',
      type: 'website',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    twitter: {
      title: 'Alexander Konietzko',
      card: 'summary_large_image',
      description: t('description'),
    },
    icons: {
      shortcut: '/favicon.ico',
      apple: '/static/icon/apple-touch-icon.png',
      other: [
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '32x32',
          url: '/static/icon/favicon-32x32.png',
        },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '16x16',
          url: '/static/icon/favicon-16x16.png',
        },
      ],
    },
    manifest: '/static/site.webmanifest',
    verification: {
      google: 'Ix7FlAE1lxVsGj4EhSc23niVmi9-sLS9MKa0seaDdog',
    },
    alternates: {
      canonical: process.env.NEXT_PUBLIC_WEBSITE_URL,
      languages: {
        en: `${process.env.NEXT_PUBLIC_WEBSITE_URL}/en`,
        de: `${process.env.NEXT_PUBLIC_WEBSITE_URL}/de`,
      },
    },
  };
}

export default async function LocaleLayout({
  children,
}: LayoutProps<'/[locale]'>) {
  const locale = await getLocale();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange>
          <NextIntlClientProvider>
            <SecretsProvider>
              <EasterEgg />
              <CommandPalette />
              <div className="flex min-h-screen flex-col">
                <Navbar />
                <main className="flex-1">{children}</main>
                <Footer />
              </div>
            </SecretsProvider>
          </NextIntlClientProvider>
          <AnalyticsWrapper />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
