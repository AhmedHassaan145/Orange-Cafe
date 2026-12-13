'use client';

import { useEffect } from 'react';
import { Leaf, ArrowUpRight } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { MenuBrowser } from '@/components/menu/menu-browser';
import { Branches } from '@/components/branches/branches';
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '@/components/language-provider';

export default function Home() {
  const { language, t } = useLanguage();

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        
        <section className="relative overflow-hidden bg-gradient-to-br from-secondary/60 via-background to-background">
          <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,hsl(var(--accent)/0.18),transparent)]" />
          <div className="relative mx-auto grid max-w-6xl grid-cols-[1.1fr_0.9fr] items-center gap-2 px-3 py-8 sm:grid-cols-[1fr_0.9fr] sm:gap-8 sm:px-6 sm:py-14 lg:gap-8 lg:px-8 lg:py-16">
            <div
              className={
                'min-w-0 max-w-2xl ' +
                (language === 'ar' ? 'text-right' : 'text-left')
              }
            >
              {/* <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-border bg-background/70 px-2 py-1.5 text-[8px] font-medium uppercase tracking-[0.08em] text-muted-foreground backdrop-blur sm:gap-2 sm:px-4 sm:text-xs sm:tracking-wider">
                <Leaf className="h-3 w-3 shrink-0 text-success sm:h-3.5 sm:w-3.5" />
                {t('heroBadge')}
              </span> */}
              <h1 className="mt-3 font-display text-[clamp(1.25rem,6.5vw,4.5rem)] font-semibold leading-[1.02] tracking-tight text-balance sm:mt-6 sm:text-5xl md:text-6xl lg:text-7xl">
                <span className="block sm:whitespace-nowrap">{t('heroFreshness')}</span>
                <span className="block sm:whitespace-nowrap">{t('heroInEvery')}</span>
                <span className="block text-primary">{t('heroSip')}</span>
              </h1>
              <p className="mt-3 max-w-xl text-xs leading-5 text-muted-foreground text-balance sm:mt-5 sm:text-lg sm:leading-normal">
                {t('heroDescription')}
              </p>
              <div className="mt-4 flex w-full flex-col gap-2 sm:mt-8 sm:w-auto sm:flex-row sm:gap-3">
                <a
                  href="#menu"
                  className="inline-flex h-9 w-full items-center justify-center whitespace-nowrap rounded-md bg-primary px-2 text-[10px] font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 sm:h-11 sm:w-auto sm:px-8 sm:text-sm"
                >
                  {t('browseMenu')}
                </a>
                <a
                  href="#visit"
                  className="inline-flex h-9 w-full items-center justify-center whitespace-nowrap rounded-md border border-input bg-background px-2 text-[10px] font-medium transition-colors hover:bg-accent/10 sm:h-11 sm:w-auto sm:px-8 sm:text-sm"
                >
                  {t('findCafe')}
                </a>
              </div>
              <div className="mt-4 sm:mt-6">
                <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted-foreground sm:text-[10px]">
                  {t('followCafe')}
                </p>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <a
                    href="https://www.instagram.com/orangecafe_eg?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw=="
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background/70 text-muted-foreground transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary sm:h-9 sm:w-9"
                  >
                    <FaInstagram className="h-4 w-4" />
                  </a>
                  <a
                    href="https://www.facebook.com/share/1bqupEgij5/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background/70 text-muted-foreground transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary sm:h-9 sm:w-9"
                  >
                    <FaFacebookF className="h-4 w-4" />
                  </a>
                  <a
                    href="https://www.tiktok.com/@orange.cafe.eg?is_from_webapp=1&sender_device=pc"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background/70 text-muted-foreground transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary sm:h-9 sm:w-9"
                  >
                    <FaTiktok className="h-4 w-4" />
                  </a>
                  <a
                    href="https://wa.me/+201005104205"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background/70 text-muted-foreground transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary sm:h-9 sm:w-9"
                  >
                    <FaWhatsapp className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
            <div className="relative mx-auto flex h-[200px] w-full min-w-0 items-center justify-center sm:h-[340px] sm:max-w-[420px] lg:h-[470px] lg:max-w-none">
              <div className="absolute h-3/4 w-3/4 rounded-full bg-primary/10 blur-3xl" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/orange-cup-hand.png"
                alt={t('heroImageAlt')}
                className="relative h-full w-full object-contain drop-shadow-[0_18px_24px_rgba(35,20,10,0.12)]"
              />
            </div>
          </div>
        </section>

        {/* Menu */}
        <section id="menu" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {t('ourMenu')}
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
              {t('menuDescription')}
            </p>
          </div>

        <MenuBrowser />
        </section>

        {/* About */}
        <section
          id="about"
          className="relative isolate overflow-hidden border-y border-border bg-primary"
        >
          <div className="absolute -right-32 -top-40 -z-10 h-[28rem] w-[28rem] rounded-full border-[3rem] border-white/10" />
          <div className="absolute -bottom-48 -left-32 -z-10 h-[30rem] w-[30rem] rounded-full border-[4rem] border-black/5" />
          <div className="mx-auto grid max-w-6xl grid-cols-[1.12fr_0.88fr] items-center gap-2 px-3 py-10 sm:grid-cols-[1fr_0.9fr] sm:gap-8 sm:px-6 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-8 lg:py-24">
            <div className="min-w-0 max-w-xl">
              <span className="inline-flex items-center rounded-full bg-black/10 px-2 py-1.5 text-[8px] font-bold uppercase tracking-[0.08em] text-primary-foreground sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.18em]">
                <span className="sm:hidden">{t('aboutMobileBadge')}</span>
                <span className="hidden sm:inline">{t('aboutBadge')}</span>
              </span>
              <h2 className="mt-3 font-display text-[clamp(1.125rem,6vw,3rem)] font-black leading-[0.95] tracking-tight text-primary-foreground sm:mt-6 sm:text-4xl md:text-5xl lg:text-7xl">
                <span className="block text-balance">{t('aboutGoodDrinks')}</span>
                <span className="block text-balance text-white">{t('aboutGoodMood')}</span>
              </h2>
              <p className="mt-3 max-w-lg text-[11px] leading-4 text-primary-foreground/80 sm:mt-6 sm:text-lg sm:leading-7">
                {t('aboutDescription')}
              </p>

              <div className="mt-5 flex flex-col gap-2 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3">
                <a
                  href="#menu"
                  className="inline-flex h-9 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-foreground px-2 text-[10px] font-semibold text-background shadow-lg transition-transform hover:-translate-y-0.5 sm:h-12 sm:gap-3 sm:px-6 sm:text-sm"
                >
                  {t('exploreMenu')}
                  <ArrowUpRight className="h-3 w-3 sm:h-4 sm:w-4" />
                </a>
                <a
                  href="#visit"
                  className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-full border border-primary-foreground/30 bg-white/10 px-2 text-[10px] font-semibold text-primary-foreground transition-colors hover:bg-white/20 sm:h-12 sm:px-6 sm:text-sm"
                >
                  {t('findCafe')}
                </a>
              </div>
            </div>

            <div className="relative mx-auto flex aspect-square w-full max-w-2xl items-center justify-center">
              <div className="absolute h-3/4 w-3/4 rounded-full bg-white/10 blur-3xl" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/orange-cafe-customer.png"
                alt={t('aboutImageAlt')}
                className="relative h-full w-full object-contain drop-shadow-xl"
              />
            </div>
          </div>
        </section>

        {/* Branches */}
        <section id="visit" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <Branches />
        </section>
      </main>








      
      <footer className="relative isolate overflow-hidden bg-black text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(233,128,21,0.14),transparent_55%)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto grid max-w-5xl items-center gap-4 sm:grid-cols-[1fr_260px] sm:gap-10">
            <div
              className={
                'text-center ' + (language === 'ar' ? 'sm:text-right' : 'sm:text-left')
              }
            >
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">
                Orange Café
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {t('footerHeading')}
              </h2>
            </div>
            <div className="relative mx-auto w-[72%] max-w-[260px] sm:w-full">
              <div className="absolute bottom-8 left-1/4 right-1/4 h-10 rounded-full bg-primary/20 blur-2xl" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/orange-container.png"
                alt={t('footerImageAlt')}
                className="relative mx-auto block h-auto w-full opacity-95 drop-shadow-[0_24px_40px_rgba(233,128,21,0.16)]"
              />
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-8 border-y border-white/10 py-7 sm:flex-row">
            <div
              className={
                'flex flex-col items-center gap-3 text-center ' +
                (language === 'ar'
                  ? 'sm:items-start sm:text-right'
                  : 'sm:items-start sm:text-left')
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/orange-logo-navbar.webp"
                alt={t('brandAlt')}
                className="h-10 w-auto object-contain"
              />
              <p className="text-sm text-white/60">
                {t('footerSlogan')}
              </p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
                {t('followCafe')}
              </p>
              <div className="flex items-center gap-2">
                <a
                  href="https://www.instagram.com/orangecafe_eg?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                >
                  <FaInstagram className="h-4 w-4" />
                </a>
                <a
                  href="https://www.facebook.com/share/1bqupEgij5/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                >
                  <FaFacebookF className="h-4 w-4" />
                </a>
                <a
                  href="https://www.tiktok.com/@orange.cafe.eg?is_from_webapp=1&sender_device=pc"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                >
                  <FaTiktok className="h-4 w-4" />
                </a>
                <a
                  href="https://wa.me/+201005104205"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                >
                  <FaWhatsapp className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div
            className={
              'flex flex-col items-center justify-between gap-4 pt-6 text-center sm:flex-row ' +
              (language === 'ar' ? 'sm:text-right' : 'sm:text-left')
            }
          >
            <div>
              <p className="text-sm font-medium text-white/80">
                {t('designedBy')}
              </p>
              <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-2 sm:justify-start">
                <a
                  href="https://wa.me/AhmedHassaan145"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-white/50 transition-colors hover:text-primary"
                >
                  <FaWhatsapp className="h-3.5 w-3.5" />
                  +20 12 10119475
                </a>
                <a
                  href="https://www.instagram.com/_ahmd__hassaan_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-white/50 transition-colors hover:text-primary"
                >
                  <FaInstagram className="h-3.5 w-3.5" />
                  @_ahmd__hassaan_
                </a>
              </div>
            </div>
            <p className="text-xs text-white/45">
              {t('copyright').replace(
                '{year}',
                String(new Date().getFullYear()),
              )}
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
