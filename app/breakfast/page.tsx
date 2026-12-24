import type { Metadata } from 'next'
import { MenuPage } from '@/components/menu/menu-page'
import { LanguageContent } from '@/components/language-content'
import { breakfastMenu } from '@/lib/menu-data'

export const metadata: Metadata = {
  title: 'Breakfast Menu · Dar Al Bahr',
  description: 'Tanjaoui, Beldi, Fassi and international breakfasts, crêpes, juices and hot drinks by the sea at Dar Al Bahr, Tangier.',
}

export default function Page() {
  return <LanguageContent content={{
    en: <MenuPage variant="breakfast" lang="en" categories={breakfastMenu} />,
    es: <MenuPage variant="breakfast" lang="es" categories={breakfastMenu} />,
    fr: <MenuPage variant="breakfast" lang="fr" categories={breakfastMenu} />,
  }} />
}
