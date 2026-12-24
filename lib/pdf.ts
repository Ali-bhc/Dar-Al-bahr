import { existsSync } from 'node:fs'
import path from 'node:path'
import type { Lang } from './i18n'

export function findMenuPdf(kind: 'main' | 'breakfast', lang: Lang): string | null {
  for (const l of [lang, 'en']) {
    const file = `/menus/dar-al-bahr-${kind}-menu-${l}.pdf`
    if (existsSync(path.join(process.cwd(), 'public', file))) return file
  }
  return null
}
