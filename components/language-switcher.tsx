import Link from 'next/link'
import { LANGS, LANG_LABELS, t, withLang, type Lang } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export function LanguageSwitcher({
  lang,
  path,
  tone = 'light',
}: {
  lang: Lang
  path: string
  tone?: 'light' | 'dark'
}) {
  return (
    <nav aria-label={t('chooseLanguage', lang)}>
      <ul
        className={cn(
          'flex items-center rounded-full border p-0.5 text-xs font-semibold tracking-[0.14em]',
          tone === 'dark' ? 'border-primary-foreground/30' : 'border-border bg-card',
        )}
      >
        {LANGS.map((l) => (
          <li key={l}>
            <Link
              href={withLang(path, l)}
              hrefLang={l}
              lang={l}
              aria-label={LANG_LABELS[l]}
              aria-current={l === lang ? 'page' : undefined}
              scroll={false}
              className={cn(
                'block rounded-full px-3 py-1.5 transition-colors',
                l === lang
                  ? tone === 'dark'
                    ? 'bg-primary-foreground text-primary'
                    : 'bg-primary text-primary-foreground'
                  : tone === 'dark'
                    ? 'text-primary-foreground/80 hover:text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {l.toUpperCase()}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
