import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, FileText } from 'lucide-react'
import { LanguageSwitcher } from '@/components/language-switcher'
import { MenuView } from '@/components/menu/menu-view'
import { t, withLang, type Lang } from '@/lib/i18n'
import type { MenuCategory } from '@/lib/menu-data'
import { findMenuPdf } from '@/lib/pdf'
import { cn } from '@/lib/utils'

type Variant = 'main' | 'breakfast'

export function MenuPage({
  variant,
  lang,
  categories,
}: {
  variant: Variant
  lang: Lang
  categories: MenuCategory[]
}) {
  const path = variant === 'main' ? '/menu' : '/breakfast'
  const pdf = findMenuPdf(variant, lang)
  const intro =
    variant === 'main'
      ? { eyebrow: t('kicker', lang), t1: t('menuIntroTitle1', lang), t2: t('menuIntroTitle2', lang), note: t('menuIntroNote', lang) }
      : { eyebrow: t('breakfastKicker', lang), t1: t('breakfastTitle1', lang), t2: t('breakfastTitle2', lang), note: t('breakfastNote', lang) }

  return (
    <main lang={lang} className="min-h-dvh">
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-8">
          <Link
            href={withLang('/', lang)}
            className="flex items-center gap-3 rounded-full py-1 pr-2"
          >
            <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
            <span className="sr-only">{t('backHome', lang)}</span>
            <Image src="/images/brand/emblem-terracotta.webp" alt="" width={36} height={36} className="size-9 rounded-md" />
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-serif text-lg font-semibold tracking-[0.2em]">DAR AL BAHR</span>
              <span className="text-[10px] font-semibold tracking-[0.3em] opacity-80">
                {variant === 'main' ? t('menuWord', lang) : t('breakfastWord', lang)}
              </span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <LanguageSwitcher lang={lang} path={path} tone="dark" />
            {pdf && (
              <a
                href={pdf}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 rounded-full border border-primary-foreground/30 px-3 py-2 text-xs font-semibold tracking-[0.14em] hover:bg-primary-foreground/10"
              >
                <FileText className="size-3.5" aria-hidden="true" />
                <span>PDF</span>
                <span className="sr-only">{t('pdf', lang)}</span>
              </a>
            )}
          </div>
        </div>
      </header>

      <section className="zellige border-b border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14 md:flex-row md:items-end md:justify-between md:px-8 md:py-20">
          <div className="flex max-w-2xl flex-col gap-5">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">{intro.eyebrow}</p>
            <h1 className="font-serif text-5xl font-medium leading-[0.95] text-foreground text-balance md:text-7xl">
              {intro.t1} <em className="font-medium text-primary">{intro.t2}</em>
            </h1>
            <p className="max-w-lg leading-relaxed text-muted-foreground text-pretty">{intro.note}</p>
            <p className="text-xs text-muted-foreground">{t('illustrativeNote', lang)}</p>
          </div>
          <nav aria-label={t('chooseMenu', lang)}>
            <ul className="inline-flex rounded-full border border-border bg-card p-1">
              {(['main', 'breakfast'] as const).map((v) => (
                <li key={v}>
                  <Link
                    href={withLang(v === 'main' ? '/menu' : '/breakfast', lang)}
                    aria-current={v === variant ? 'page' : undefined}
                    className={cn(
                      'block rounded-full px-5 py-2.5 text-sm font-semibold transition-colors',
                      v === variant ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {v === 'main' ? t('restaurantMenu', lang) : t('breakfastMenu', lang)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <MenuView
        key={`${variant}-${lang}`}
        categories={categories}
        lang={lang}
        searchLabel={variant === 'main' ? t('searchDishes', lang) : t('searchBreakfast', lang)}
      />

      <footer className="border-t border-border bg-secondary">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-secondary-foreground md:flex-row md:items-center md:justify-between md:px-8">
          <Link href={withLang('/', lang)} className="font-semibold hover:text-primary">
            {t('backLinks', lang)}
          </Link>
          <p className="text-muted-foreground">
            {t('closed', lang)} · {t('hours', lang)}
          </p>
        </div>
      </footer>
    </main>
  )
}
