import Image from 'next/image'
import Link from 'next/link'
import { BookOpen, Camera, ChevronRight, MapPin, MessageCircle, type LucideIcon } from 'lucide-react'
import { LanguageSwitcher } from '@/components/language-switcher'
import { t, withLang, type Lang } from '@/lib/i18n'
import { LanguageContent } from '@/components/language-content'
import { CONTACT } from '@/lib/menu-data'

function HubLink({
  href,
  icon: Icon,
  title,
  subtitle,
  external,
  primary,
}: {
  href: string
  icon: LucideIcon
  title: string
  subtitle: string
  external?: boolean
  primary?: boolean
}) {
  const className = `group flex items-center gap-3 rounded-2xl border px-4 py-3 transition-colors md:gap-4 md:px-5 md:py-4 ${
    primary
      ? 'border-primary bg-primary text-primary-foreground hover:opacity-95'
      : 'border-border bg-card text-card-foreground hover:border-primary'
  }`
  const content = (
    <>
      <span
        className={`flex size-9 shrink-0 items-center justify-center rounded-full md:size-11 ${
          primary ? 'bg-primary-foreground/15' : 'bg-secondary text-primary'
        }`}
      >
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <span className="flex flex-1 flex-col">
        <strong className="font-serif text-lg font-semibold leading-tight md:text-xl">{title}</strong>
        <small className={`text-sm ${primary ? 'opacity-85' : 'text-muted-foreground'}`}>{subtitle}</small>
      </span>
      <ChevronRight className="size-5 opacity-60 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </>
  )
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {content}
    </a>
  ) : (
    <Link href={href} className={className}>
      {content}
    </Link>
  )
}

function Hub({ lang }: { lang: Lang }) {
  return (
    <main lang={lang} className="zellige flex min-h-dvh items-center justify-center px-4 py-3 md:py-14">
      <div className="w-full max-w-md overflow-hidden rounded-[1.75rem] border border-border bg-background shadow-[0_30px_80px_-40px_rgba(51,36,28,0.45)]">
        <header className="relative flex flex-col items-center bg-primary px-5 pb-4 pt-3 text-center text-primary-foreground md:px-6 md:pb-10 md:pt-6">
          <div className="flex w-full justify-end">
            <LanguageSwitcher lang={lang} path="/" tone="dark" />
          </div>
          <Image
            src="/images/brand/emblem-terracotta.webp"
            alt="Dar Al Bahr emblem"
            width={565}
            height={594}
            priority
            className="mt-1 h-auto w-16 md:mt-4 md:w-24"
          />
          <h1 className="mt-2 font-serif text-2xl font-semibold tracking-[0.16em] md:mt-5 md:text-5xl md:tracking-[0.22em]">DAR AL BAHR</h1>
          <p className="mt-1 text-xs font-semibold tracking-[0.42em] opacity-90 md:mt-2">{t('restaurant', lang)}</p>
          <div className="my-3 flex items-center gap-3 opacity-70 md:my-5" aria-hidden="true">
            <span className="h-px w-10 bg-primary-foreground" />
            <span className="size-2 rotate-45 border border-primary-foreground" />
            <span className="h-px w-10 bg-primary-foreground" />
          </div>
          <p className="text-sm tracking-[0.08em]">{t('kicker', lang)}</p>
        </header>

        <div className="flex flex-col gap-4 px-4 py-4 md:gap-6 md:px-5 md:py-8">
          <p className="text-balance px-2 text-center font-serif text-lg leading-snug text-foreground md:text-2xl">
            {t('welcome', lang)}
          </p>
          <nav aria-label="Dar Al Bahr" className="flex flex-col gap-2 md:gap-3">
            <HubLink href={withLang('/menu', lang)} icon={BookOpen} title={t('exploreMenu', lang)} subtitle={t('menuDescription', lang)} primary />
            <HubLink href={CONTACT.whatsapp} icon={MessageCircle} title="WhatsApp" subtitle={t('reserve', lang)} external />
            <HubLink href={CONTACT.instagram} icon={Camera} title="Instagram" subtitle={t('instagram', lang)} external />
            <HubLink href={CONTACT.maps} icon={MapPin} title={t('location', lang)} subtitle={t('maps', lang)} external />
          </nav>
        </div>

        <footer className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-t border-border bg-secondary px-4 py-3 text-xs text-secondary-foreground md:px-5 md:py-4 md:text-sm">
          <span>{t('closed', lang)}</span>
          <span aria-hidden="true">·</span>
          <span>{t('hours', lang)}</span>
        </footer>
      </div>
    </main>
  )
}

export default function Page() {
  return <LanguageContent content={{ en: <Hub lang="en" />, es: <Hub lang="es" />, fr: <Hub lang="fr" /> }} />
}
