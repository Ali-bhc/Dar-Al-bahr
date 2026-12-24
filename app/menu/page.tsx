import type { Metadata } from 'next'
import { MenuPage } from '@/components/menu/menu-page'
import { LanguageContent } from '@/components/language-content'
import { restaurantMenu } from '@/lib/menu-data'

export const metadata: Metadata = {
  title: 'Restaurant Menu · Dar Al Bahr',
  description: 'Moroccan tagines, couscous, pastilla, skewers, pasta, desserts and drinks at Dar Al Bahr, Medina of Tangier.',
}

export default function Page() {
  return <LanguageContent content={{
    en: <MenuPage variant="main" lang="en" categories={restaurantMenu} />,
    es: <MenuPage variant="main" lang="es" categories={restaurantMenu} />,
    fr: <MenuPage variant="main" lang="fr" categories={restaurantMenu} />,
  }} />
}
