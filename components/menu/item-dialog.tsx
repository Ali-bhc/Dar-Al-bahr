'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import { t, type Lang } from '@/lib/i18n'
import type { MenuCategory, MenuItem } from '@/lib/menu-data'
import { IllustrativeBadge, Price } from './menu-item'

export function ItemDialog({
  selection,
  lang,
  onClose,
}: {
  selection: { item: MenuItem; kind: MenuCategory['kind'] } | null
  lang: Lang
  onClose: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (selection && !dialog.open) dialog.showModal()
    if (!selection && dialog.open) dialog.close()
  }, [selection])

  const item = selection?.item
  const showImage = selection?.kind === 'food' && item?.image

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close()
      }}
      aria-labelledby="item-dialog-title"
      className="m-auto w-[min(92vw,30rem)] overflow-hidden rounded-2xl border border-border bg-card p-0 text-card-foreground shadow-2xl"
    >
      {item && (
        <div className="flex flex-col">
          {showImage && (
            <div className="relative aspect-[4/3] w-full bg-muted">
              <Image
                src={item.image!}
                alt={item.illustrative ? '' : item.name[lang]}
                fill
                sizes="480px"
                className="object-cover"
              />
              {item.illustrative && <IllustrativeBadge lang={lang} />}
            </div>
          )}
          <div className="flex flex-col gap-4 p-6">
            <div className="flex items-start justify-between gap-4">
              <h2 id="item-dialog-title" className="font-serif text-2xl font-semibold leading-tight text-balance">
                {item.name[lang]}
              </h2>
              <button
                type="button"
                onClick={() => ref.current?.close()}
                className="-mr-2 -mt-1 flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="size-5" aria-hidden="true" />
                <span className="sr-only">{t('close', lang)}</span>
              </button>
            </div>
            {item.description && (
              <p className="leading-relaxed text-muted-foreground">{item.description[lang]}</p>
            )}
            <div className="flex items-center justify-between border-t border-border pt-4">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {item.name.en === item.name[lang] ? '' : item.name.en}
              </span>
              <Price value={item.price} className="font-serif text-3xl font-semibold text-primary" />
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
