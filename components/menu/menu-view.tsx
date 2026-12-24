'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { t, type Lang } from '@/lib/i18n'
import type { MenuCategory, MenuItem } from '@/lib/menu-data'
import { cn } from '@/lib/utils'
import { FoodCard, DrinkRow } from './menu-item'
import { ItemDialog } from './item-dialog'

function normalize(s: string) {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export function MenuView({
  categories,
  lang,
  searchLabel,
}: {
  categories: MenuCategory[]
  lang: Lang
  searchLabel: string
}) {
  const [query, setQuery] = useState('')
  const [activeId, setActiveId] = useState(categories[0]?.id)
  const [selected, setSelected] = useState<{ item: MenuItem; kind: MenuCategory['kind'] } | null>(null)
  const navRef = useRef<HTMLDivElement>(null)

  const filtered = useMemo(() => {
    const q = normalize(query.trim())
    if (!q) return categories
    return categories
      .map((c) => ({
        ...c,
        items: c.items.filter((i) =>
          normalize(
            [i.name[lang], i.name.en, i.description?.[lang] ?? '', c.name[lang]].join(' '),
          ).includes(q),
        ),
      }))
      .filter((c) => c.items.length > 0)
  }, [categories, query, lang])

  const resultCount = filtered.reduce((n, c) => n + c.items.length, 0)

  useEffect(() => {
    const sections = filtered
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null)
    if (!sections.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-140px 0px -55% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [filtered])

  useEffect(() => {
    const chip = navRef.current?.querySelector<HTMLElement>(`[data-cat="${activeId}"]`)
    chip?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
  }, [activeId])

  return (
    <>
      <div className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:gap-6 md:px-8">
          <label className="relative block md:w-72 md:shrink-0">
            <span className="sr-only">{searchLabel}</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchLabel}
              className="h-10 w-full rounded-full border border-border bg-card pl-9 pr-9 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus-visible:outline-2"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="size-4" aria-hidden="true" />
                <span className="sr-only">{t('clearSearch', lang)}</span>
              </button>
            )}
          </label>
          <nav aria-label={t('categories', lang)} className="min-w-0 flex-1">
            <div ref={navRef} className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:px-0">
              {filtered.map((c) => (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  data-cat={c.id}
                  aria-current={activeId === c.id ? 'true' : undefined}
                  onClick={() => setActiveId(c.id)}
                  className={cn(
                    'shrink-0 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors',
                    activeId === c.id
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-foreground hover:border-primary hover:text-primary',
                  )}
                >
                  {c.name[lang]}
                </a>
              ))}
            </div>
          </nav>
        </div>
        <p className="sr-only" aria-live="polite">
          {query ? `${resultCount} ${t('results', lang)}` : ''}
        </p>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-24 pt-10 md:px-8">
        {filtered.length === 0 ? (
          <div className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center">
            <p className="font-serif text-3xl text-foreground">
              {t('noResultsTitle', lang)} {'“'}
              {query}
              {'”'}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">{t('noResultsBody', lang)}</p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              {t('clearSearch', lang)}
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-16">
            {filtered.map((c) => (
              <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-36">
                <header className="mb-6 flex items-center gap-4">
                  <h2 id={`${c.id}-title`} className="font-serif text-3xl font-semibold text-foreground md:text-4xl">
                    {c.name[lang]}
                  </h2>
                  <span className="h-px flex-1 bg-border" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    {c.items.length}
                  </span>
                </header>
                {c.kind === 'food' ? (
                  <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {c.items.map((item) => (
                      <li key={item.id}>
                        <FoodCard item={item} lang={lang} onSelect={() => setSelected({ item, kind: 'food' })} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="grid gap-x-10 rounded-2xl border border-border bg-card px-5 py-2 md:grid-cols-2 md:px-8">
                    {c.items.map((item) => (
                      <li key={item.id} className="border-b border-border/70 last:border-b-0 md:[&:nth-last-child(2):nth-child(odd)]:border-b-0">
                        <DrinkRow item={item} lang={lang} onSelect={() => setSelected({ item, kind: 'drink' })} />
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        )}
      </div>

      <ItemDialog selection={selected} lang={lang} onClose={() => setSelected(null)} />
    </>
  )
}
