'use client'

import { Suspense, type ReactNode } from 'react'
import { useSearchParams } from 'next/navigation'
import { resolveLang, type Lang } from '@/lib/i18n'

function SelectedLanguage({ content }: { content: Record<Lang, ReactNode> }) {
  const searchParams = useSearchParams()
  return content[resolveLang(searchParams.get('lang') ?? undefined)]
}

export function LanguageContent({ content }: { content: Record<Lang, ReactNode> }) {
  return (
    <Suspense fallback={content.en}>
      <SelectedLanguage content={content} />
    </Suspense>
  )
}
