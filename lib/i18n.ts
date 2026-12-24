export const LANGS = ['en', 'es', 'fr'] as const
export type Lang = (typeof LANGS)[number]
export type Localized = Record<Lang, string>

export const LANG_LABELS: Record<Lang, string> = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
}

export function resolveLang(value: string | string[] | undefined): Lang {
  const v = Array.isArray(value) ? value[0] : value
  return (LANGS as readonly string[]).includes(v ?? '') ? (v as Lang) : 'en'
}

export function withLang(path: string, lang: Lang) {
  return lang === 'en' ? path : `${path}?lang=${lang}`
}

const ui = {
  kicker: { en: 'Medina of Tangier · Morocco', es: 'Medina de Tánger · Marruecos', fr: 'Médina de Tanger · Maroc' },
  restaurant: { en: 'RESTAURANT', es: 'RESTAURANTE', fr: 'RESTAURANT' },
  welcome: {
    en: 'Moroccan hospitality, Mediterranean views, and a table waiting for you.',
    es: 'Hospitalidad marroquí, vistas al Mediterráneo y una mesa esperándote.',
    fr: 'L’hospitalité marocaine, la vue sur la Méditerranée et une table qui vous attend.',
  },
  exploreMenu: { en: 'Explore Our Menu', es: 'Descubre nuestra carta', fr: 'Découvrir notre carte' },
  menuDescription: { en: 'View dishes, prices and photos', es: 'Platos, precios y fotos', fr: 'Plats, prix et photos' },
  reserve: { en: 'Reserve your table', es: 'Reserva tu mesa', fr: 'Réservez votre table' },
  instagram: { en: 'Follow our moments', es: 'Sigue nuestros momentos', fr: 'Suivez nos moments' },
  location: { en: 'Location', es: 'Ubicación', fr: 'Adresse' },
  maps: { en: 'Find us on Google Maps', es: 'Encuéntranos en Google Maps', fr: 'Trouvez-nous sur Google Maps' },
  closed: { en: 'Monday closed', es: 'Lunes cerrado', fr: 'Fermé le lundi' },
  hours: { en: 'Tuesday–Sunday 09:00–23:00', es: 'Martes–domingo 09:00–23:00', fr: 'Mardi–dimanche 09:00–23:00' },
  chooseLanguage: { en: 'Choose language', es: 'Elegir idioma', fr: 'Choisir la langue' },
  backHome: { en: 'Back to home', es: 'Volver al inicio', fr: 'Retour à l’accueil' },
  backLinks: { en: '← Back to restaurant links', es: '← Volver a los enlaces del restaurante', fr: '← Retour aux liens du restaurant' },
  tangier: { en: 'Tangier', es: 'Tánger', fr: 'Tanger' },
  restaurantMenu: { en: 'Restaurant Menu', es: 'Carta del restaurante', fr: 'Carte du restaurant' },
  breakfastMenu: { en: 'Breakfast Menu', es: 'Carta de desayunos', fr: 'Carte des petits-déjeuners' },
  chooseMenu: { en: 'Choose a menu', es: 'Elige una carta', fr: 'Choisir une carte' },
  menuWord: { en: 'MENU', es: 'CARTA', fr: 'CARTE' },
  menuIntroTitle1: { en: 'From our kitchen', es: 'De nuestra cocina', fr: 'De notre cuisine' },
  menuIntroTitle2: { en: 'to your table.', es: 'a tu mesa.', fr: 'à votre table.' },
  menuIntroNote: {
    en: 'Explore the Dar Al Bahr menu. The dishes, descriptions and prices below are transcribed from the supplied menus.',
    es: 'Descubre la carta de Dar Al Bahr. Los platos, descripciones y precios proceden de nuestras cartas.',
    fr: 'Découvrez la carte de Dar Al Bahr. Les plats, descriptions et prix ci-dessous sont repris de nos cartes.',
  },
  morning: { en: 'MORNING AT DAR AL BAHR', es: 'MAÑANAS EN DAR AL BAHR', fr: 'LE MATIN À DAR AL BAHR' },
  breakfastWord: { en: 'BREAKFAST', es: 'DESAYUNO', fr: 'PETIT-DÉJEUNER' },
  breakfastKicker: { en: 'A slower start · Tangier', es: 'Un comienzo sin prisa · Tánger', fr: 'Un réveil tout en douceur · Tanger' },
  breakfastTitle1: { en: 'Good mornings', es: 'Los buenos días', fr: 'Les beaux matins' },
  breakfastTitle2: { en: 'begin here.', es: 'empiezan aquí.', fr: 'commencent ici.' },
  breakfastNote: {
    en: 'Traditional Moroccan breakfasts, familiar favourites, and fresh drinks by the sea.',
    es: 'Desayunos marroquíes tradicionales, clásicos de siempre y bebidas frescas junto al mar.',
    fr: 'Petits-déjeuners marocains traditionnels, grands classiques et boissons fraîches face à la mer.',
  },
  searchDishes: { en: 'Search dishes', es: 'Buscar platos', fr: 'Rechercher un plat' },
  searchBreakfast: { en: 'Search breakfast', es: 'Buscar desayunos', fr: 'Rechercher un petit-déjeuner' },
  categories: { en: 'Menu categories', es: 'Categorías de la carta', fr: 'Catégories de la carte' },
  illustrative: { en: 'Illustrative image', es: 'Imagen ilustrativa', fr: 'Image d’illustration' },
  illustrativeNote: {
    en: 'Some photos are illustrative',
    es: 'Algunas fotos son ilustrativas',
    fr: 'Certaines photos sont des illustrations',
  },
  noResultsTitle: { en: 'Nothing matches', es: 'Sin resultados para', fr: 'Aucun résultat pour' },
  noResultsBody: {
    en: 'Try another dish, ingredient or drink — or clear the search to see the full menu.',
    es: 'Prueba con otro plato, ingrediente o bebida, o borra la búsqueda para ver toda la carta.',
    fr: 'Essayez un autre plat, ingrédient ou boisson — ou effacez la recherche pour voir toute la carte.',
  },
  clearSearch: { en: 'Clear search', es: 'Borrar búsqueda', fr: 'Effacer la recherche' },
  close: { en: 'Close details', es: 'Cerrar detalles', fr: 'Fermer les détails' },
  viewDetails: { en: 'View details', es: 'Ver detalles', fr: 'Voir les détails' },
  pdf: { en: 'PDF menu', es: 'Carta en PDF', fr: 'Carte PDF' },
  results: { en: 'results', es: 'resultados', fr: 'résultats' },
} satisfies Record<string, Localized>

export type UIKey = keyof typeof ui

export function t(key: UIKey, lang: Lang) {
  return ui[key][lang]
}
