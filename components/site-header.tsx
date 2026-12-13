'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/language-provider';

export function SiteHeader() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/orange-logo-navbar.webp"
            alt={t('brandAlt')}
            className="h-12 w-auto object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
          <Link href="/#menu" className="transition-colors hover:text-foreground">
            {t('menu')}
          </Link>
          {/* <Link
            href="/#about"
            className="transition-colors hover:text-foreground"
          >
            Our Story
          </Link> */}
          <Link
            href="/#visit"
            className="transition-colors hover:text-foreground"
          >
            {t('visit')}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
            aria-label={
              language === 'en'
                ? t('switchToArabicLabel')
                : t('switchToEnglishLabel')
            }
            aria-pressed={language === 'ar'}
            className="inline-flex h-9 items-center justify-center rounded-full border border-border bg-background px-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent/10 sm:px-4"
          >
            {language === 'en' ? t('switchToArabic') : t('switchToEnglish')}
          </button>
        </div>
      </div>
    </header>
  );
}
