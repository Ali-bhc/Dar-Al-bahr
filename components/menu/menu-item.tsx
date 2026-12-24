import Image from 'next/image'
import { t, type Lang } from '@/lib/i18n'
import type { MenuItem } from '@/lib/menu-data'

export function Price({ value, className }: { value: number; className?: string }) {
  return (
    <span className={className}>
      {value}
      <span className="ml-1 text-[0.7em] font-semibold tracking-wider">DH</span>
    </span>
  )
}

export function IllustrativeBadge({ lang }: { lang: Lang }) {
  return (
    <span className="absolute bottom-2 left-2 rounded-full bg-card/90 px-2.5 py-1 text-[11px] font-medium text-muted-foreground backdrop-blur">
      {t('illustrative', lang)}
    </span>
  )
}

export function FoodCard({ item, lang, onSelect }: { item: MenuItem; lang: Lang; onSelect: () => void }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-haspopup="dialog"
      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-card text-left shadow-[0_1px_2px_rgba(51,36,28,0.06)] transition-shadow hover:shadow-[0_10px_30px_-12px_rgba(51,36,28,0.25)]"
    >
      {item.image && (
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
          <Image
            src={item.image}
            alt={item.illustrative ? '' : item.name[lang]}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {item.illustrative && <IllustrativeBadge lang={lang} />}
        </div>
      )}
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-xl font-semibold leading-snug text-foreground text-pretty">{item.name[lang]}</h3>
          <Price value={item.price} className="shrink-0 pt-0.5 font-serif text-xl font-semibold text-primary" />
        </div>
        {item.description && (
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{item.description[lang]}</p>
        )}
      </div>
    </button>
  )
}

export function DrinkRow({ item, lang, onSelect }: { item: MenuItem; lang: Lang; onSelect: () => void }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-haspopup="dialog"
      className="flex w-full items-baseline gap-3 py-3.5 text-left hover:text-primary"
    >
      <span className="text-[15px] font-medium leading-snug">{item.name[lang]}</span>
      <span className="mb-1 h-px flex-1 border-b border-dotted border-muted-foreground/40" aria-hidden="true" />
      <Price value={item.price} className="shrink-0 font-serif text-lg font-semibold text-primary" />
    </button>
  )
}
