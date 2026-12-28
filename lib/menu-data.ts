import type { Localized } from './i18n'

export type MenuItem = {
  id: string
  name: Localized
  description?: Localized
  price: number
  image?: string
  illustrative?: boolean
}

export type MenuCategory = {
  id: string
  name: Localized
  kind: 'food' | 'drink'
  items: MenuItem[]
}

type Tri = [string, string, string]
const L = ([en, es, fr]: Tri): Localized => ({ en, es, fr })

type FoodRow = [Tri, number, Tri?, string?]
type DrinkRow = [Tri, number]

function slug(s: string) {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function food(id: string, name: Tri, fallbackImage: string, rows: FoodRow[]): MenuCategory {
  return {
    id,
    name: L(name),
    kind: 'food',
    items: rows.map(([n, price, desc, image]) => ({
      id: `${id}-${slug(n[0])}`,
      name: L(n),
      description: desc ? L(desc) : undefined,
      price,
      image: image ?? fallbackImage,
      illustrative: !image,
    })),
  }
}

function drinks(id: string, name: Tri, rows: DrinkRow[]): MenuCategory {
  return {
    id,
    name: L(name),
    kind: 'drink',
    items: rows.map(([n, price]) => ({ id: `${id}-${slug(n[0])}`, name: L(n), price })),
  }
}

const IMG = {
  starters: '/images/menu/starters/starters.webp',
  tagine: '/images/menu/tagines/tagine.webp',
  couscous: '/images/menu/couscous/couscous.webp',
  signature: '/images/menu/signature/signature.webp',
  skewers: '/images/menu/skewers/skewers.webp',
  pasta: '/images/menu/pasta/pasta.webp',
  desserts: '/images/menu/desserts/desserts.webp',
  omelette: '/images/breakfast/omelettes/omelette.webp',
  pancakes: '/images/breakfast/pancakes/pancakes.webp',
}

const couscousDesc: Tri = [
  'Fine steamed semolina served with a stew of seven vegetables and caramelized onions.',
  'Sémola fina al vapor servida con un guiso de siete verduras y cebolla caramelizada.',
  'Semoule fine cuite à la vapeur, servie avec un ragoût de sept légumes et des oignons caramélisés.',
]

const dessertsCategory: MenuCategory = food('desserts', ['Desserts', 'Postres', 'Desserts'], IMG.desserts, [
    [['Natillas', 'Natillas', 'Natillas'], 30, undefined, '/images/menu/desserts/flan-cinnamon.webp'],
    [['Fine Moroccan Pastries with Mint Tea', 'Pastas finas marroquíes con té a la menta', 'Pâtisseries marocaines fines et thé à la menthe'], 55, [
      'A selection of traditional sweets with honey, nuts and spices.',
      'Selección de dulces tradicionales con miel, frutos secos y especias.',
      'Une sélection de douceurs traditionnelles au miel, aux fruits secs et aux épices.',
    ], '/images/menu/desserts/moroccan-pastries-mint-tea.webp'],
    [['Lemon Tart', 'Tarta de limón', 'Tarte au citron'], 35, [
      'Shortcrust pastry and lemon cream.',
      'Masa quebrada y crema de limón.',
      'Pâte sablée et crème au citron.',
    ], '/images/menu/desserts/lemon-tart.webp'],
    [['Tiramisu', 'Tiramisú', 'Tiramisu'], 40, [
      'Italian classic with mascarpone, coffee and cocoa.',
      'Clásico italiano con mascarpone, café y cacao.',
      'Classique italien au mascarpone, café et cacao.',
    ], '/images/menu/desserts/tiramisu.webp'],
    [['Caramel Flan', 'Flan de caramelo', 'Flan au caramel'], 30, [
      'Creamy vanilla flan topped with golden caramel.',
      'Cremoso flan de vainilla cubierto de caramelo dorado.',
      'Flan onctueux à la vanille nappé de caramel doré.',
    ], '/images/menu/desserts/flan-caramel.webp'],
    [['Oreo Tart', 'Tarta de Oreo', 'Tarte Oreo'], 40, [
      'Cream cheese, Oreo cookies, butter, cream and sugar.',
      'Queso crema, galletas Oreo, mantequilla, nata y azúcar.',
      'Fromage frais, biscuits Oreo, beurre, crème et sucre.',
    ], '/images/menu/desserts/oreo-tart.webp'],
    [['Lotus Tart', 'Tarta Lotus', 'Tarte Lotus'], 40, [
      'Cream cheese, Lotus Biscoff biscuits, Lotus spread, butter, cream and sugar.',
      'Queso crema, galletas Lotus Biscoff, crema Lotus, mantequilla, nata y azúcar.',
      'Fromage frais, biscuits Lotus Biscoff, pâte à tartiner Lotus, beurre, crème et sucre.',
    ], '/images/menu/desserts/lotus-tart.webp'],
  ])

export const restaurantMenu: MenuCategory[] = [
  food('starters', ['Starters', 'Entrantes', 'Entrées'], IMG.starters, [
    [['Moroccan Assortment - Six Flavors', 'Surtido marroquí - Seis sabores', 'Assortiment marocain - Six saveurs'], 75, [
      'Eggplant and tomato with cumin, grilled peppers with lemon, sweet pumpkin with almonds, potatoes with cheese, and carrot with lemon and cumin.',
      'Berenjena y tomate con comino, pimientos asados con limón, calabaza dulce con almendras, patatas con queso y zanahoria con limón y comino.',
      'Aubergine et tomate au cumin, poivrons grillés au citron, potiron doux aux amandes, pommes de terre au fromage et carottes au citron et cumin.',
    ], '/images/menu/starters/moroccan_salads.webp'],
    [['Moroccan Briouates Assortment', 'Surtido de briouats marroquíes', 'Assortiment de briouates marocaines'], 60, [
      'Crispy triangles filled with spiced chicken, fresh cheese, and vegetables.',
      'Triángulos crujientes rellenos de pollo especiado, queso fresco y verduras.',
      'Triangles croustillants farcis de poulet épicé, de fromage frais et de légumes.',
    ], '/images/menu/starters/briouates.webp'],
    [['Traditional Harira', 'Harira tradicional', 'Harira traditionnelle'], 50, [
      'Tomato-based soup with lentils and chickpeas, flavored with herbs and spices. Served with dates and chebakia.',
      'Sopa de tomate con lentejas y garbanzos, aromatizada con hierbas y especias. Servida con dátiles y chebakia.',
      'Soupe à base de tomate aux lentilles et pois chiches, parfumée aux herbes et épices. Servie avec dattes et chebakia.',
    ], '/images/menu/starters/harira.webp'],
    [['Arabic Salad', 'Ensalada árabe', 'Salade arabe'], 40, [
      'Tomatoes, cucumber, coriander, and olive oil.',
      'Tomate, pepino, cilantro y aceite de oliva.',
      'Tomates, concombre, coriandre et huile d’olive.',
    ], '/images/menu/starters/arabic_salad.webp'],
    [['Niçoise Salad', 'Ensalada nizarda', 'Salade niçoise'], 70, [
      'Tuna, hard-boiled egg, green beans, tomato, black olives, and anchovies, dressed with extra virgin olive oil.',
      'Atún, huevo duro, judías verdes, tomate, aceitunas negras y anchoas, aliñada con aceite de oliva virgen extra.',
      'Thon, œuf dur, haricots verts, tomate, olives noires et anchois, assaisonnés à l’huile d’olive vierge extra.',
    ], '/images/menu/starters/nicoise_salad.webp'],
    [['Caesar Salad', 'Ensalada César', 'Salade César'], 80, [
      'Fresh lettuce, breaded chicken, croutons, parmesan, and classic Caesar dressing.',
      'Lechuga fresca, pollo empanado, picatostes, parmesano y salsa César clásica.',
      'Laitue fraîche, poulet pané, croûtons, parmesan et sauce César classique.',
    ], '/images/menu/starters/caesar_salad.webp'],
    [['Avocado & Shrimp Salad', 'Ensalada de aguacate y gambas', 'Salade avocat et crevettes'], 90, [
      'Fresh avocado, poached shrimp, and classic dressing.',
      'Aguacate fresco, gambas cocidas y aliño clásico.',
      'Avocat frais, crevettes pochées et sauce classique.',
    ], '/images/menu/starters/avocado_shrimp_salad.webp'],
    [['Patatas Bravas', 'Patatas bravas', 'Patatas bravas'], 40, [
      'Crispy potatoes with house sauce.',
      'Patatas crujientes con salsa de la casa.',
      'Pommes de terre croustillantes, sauce maison.',
    ], '/images/menu/starters/patatas_bravas.webp'],
    [['Fresh Fruit Salad', 'Macedonia de frutas frescas', 'Salade de fruits frais'], 60, [
      'A selection of fresh seasonal fruit, lightly flavored.',
      'Selección de fruta fresca de temporada, ligeramente aromatizada.',
      'Une sélection de fruits frais de saison, légèrement parfumés.',
    ], '/images/menu/starters/fruit_salad.webp'],
  ]),
  food('tagines', ['Tagines', 'Tajines', 'Tajines'], IMG.tagine, [
    [['Seasonal Vegetable Tagine', 'Tajín de verduras de temporada', 'Tajine de légumes de saison'], 75, [
      'Fresh vegetables cooked with olive oil, saffron, and mild spices.',
      'Verduras frescas cocinadas con aceite de oliva, azafrán y especias suaves.',
      'Légumes frais cuits à l’huile d’olive, au safran et aux épices douces.',
    ], '/images/menu/tagines/Moroccan_Vegetable_Tagine.webp'],
    [['Chicken Tagine with Preserved Lemon & Green Olives', 'Tajín de pollo con limón confitado y aceitunas verdes', 'Tajine de poulet au citron confit et olives vertes'], 95, [
      'Free-range chicken slow-cooked with preserved lemon, green olives, turmeric, and ginger.',
      'Pollo de corral cocinado a fuego lento con limón confitado, aceitunas verdes, cúrcuma y jengibre.',
      'Poulet fermier mijoté au citron confit, olives vertes, curcuma et gingembre.',
    ], '/images/menu/tagines/Moroccan_Chicken_Tagine.webp'],
    [['Meatball & Egg Tagine', 'Tajín de albóndigas con huevo', 'Tajine de boulettes aux œufs'], 100, [
      'Beef and lamb meatballs in a spiced tomato sauce, topped with poached eggs.',
      'Albóndigas de ternera y cordero en salsa de tomate especiada, con huevos escalfados.',
      'Boulettes de bœuf et d’agneau dans une sauce tomate épicée, nappées d’œufs pochés.',
    ], '/images/menu/tagines/Moroccan_Tagine_Feast.webp'],
    [['Shrimp Tagine with Garlic or Tomato Sauce', 'Tajín de gambas al ajillo o con tomate', 'Tajine de crevettes à l’ail ou à la tomate'], 90, [
      'Fresh shrimp sautéed in olive oil or simmered in tomato sauce.',
      'Gambas frescas salteadas en aceite de oliva o guisadas en salsa de tomate.',
      'Crevettes fraîches sautées à l’huile d’olive ou mijotées en sauce tomate.',
    ], '/images/menu/tagines/shrimp-tagine.webp'],
    [['Beef Tagine with Prunes & Almonds', 'Tajín de ternera con ciruelas y almendras', 'Tajine de bœuf aux pruneaux et amandes'], 120, [
      'Slow-cooked beef with onions, cinnamon, and saffron, served with candied prunes and toasted almonds.',
      'Ternera a fuego lento con cebolla, canela y azafrán, servida con ciruelas confitadas y almendras tostadas.',
      'Bœuf mijoté aux oignons, à la cannelle et au safran, servi avec pruneaux confits et amandes grillées.',
    ], '/images/menu/tagines/Moroccan_LambTagine_Prunes_Almonds.webp'],
    [['Anchovy Tagine', 'Tajín de boquerones', 'Tajine d’anchois'], 75, [
      'Fresh anchovies simmered in tomato sauce.',
      'Boquerones frescos guisados en salsa de tomate.',
      'Anchois frais mijotés en sauce tomate.',
    ], '/images/menu/tagines/anchovy-tagine.webp'],
    [['Regamonti Tagine', 'Tajín Regamonti', 'Tajine Regamonti'], 130, [
      'Mediterranean swordfish and calamari, slowly cooked with garlic or tomato sauce.',
      'Pez espada y calamares del Mediterráneo, cocinados lentamente al ajillo o con salsa de tomate.',
      'Espadon et calamars de Méditerranée, cuits lentement à l’ail ou en sauce tomate.',
    ], '/images/menu/tagines/regamonti-tagine.webp'],
  ]),
  food('couscous', ['Couscous', 'Cuscús', 'Couscous'], IMG.couscous, [
    [['Royal Vegetarian Couscous', 'Cuscús real vegetariano', 'Couscous royal végétarien'], 75, couscousDesc, '/images/menu/couscous/vegetarian-couscous.webp'],
    [['Royal Chicken Couscous', 'Cuscús real de pollo', 'Couscous royal au poulet'], 85, couscousDesc, '/images/menu/couscous/chicken-couscous.webp'],
    [['Royal Beef Couscous', 'Cuscús real de ternera', 'Couscous royal au bœuf'], 95, couscousDesc, '/images/menu/couscous/beef-couscous.webp'],
  ]),
  food('signature', ['Signature Dishes', 'Platos de la casa', 'Plats signature'], IMG.signature, [
    [['Royal Chicken & Almond Pastilla', 'Pastela real de pollo y almendras', 'Pastilla royale au poulet et amandes'], 120, [
      'Crispy filo pastry filled with chicken, almonds, and spices, dusted with powdered sugar and cinnamon.',
      'Masa filo crujiente rellena de pollo, almendras y especias, espolvoreada con azúcar glas y canela.',
      'Feuilles de brick croustillantes farcies de poulet, amandes et épices, saupoudrées de sucre glace et cannelle.',
    ], '/images/menu/signature/chicken-almond-pastilla.webp'],
    [['Sliced Chicken with Mushrooms', 'Tiras de pollo con champiñones', 'Émincé de poulet aux champignons'], 95, [
      'Sautéed chicken strips with light cream, mushrooms, and a touch of aromatic herbs.',
      'Tiras de pollo salteadas con nata ligera, champiñones y un toque de hierbas aromáticas.',
      'Lanières de poulet sautées à la crème légère, aux champignons et aux herbes aromatiques.',
    ], '/images/menu/signature/chicken-mushroom-platter.webp'],
    [['Grilled Chicken / Breaded Chicken', 'Pollo a la plancha / Pollo empanado', 'Poulet grillé / Poulet pané'], 95, [
      'Grilled or breaded chicken breast, served with the chef’s daily side and house sauce.',
      'Pechuga de pollo a la plancha o empanada, con la guarnición del día del chef y salsa de la casa.',
      'Blanc de poulet grillé ou pané, servi avec l’accompagnement du jour du chef et la sauce maison.',
    ], '/images/menu/signature/grilled-chicken-platter.webp'],
    [['Sliced Beef', 'Tiras de ternera', 'Émincé de bœuf'], 120, [
      'Sautéed beef strips with herbs and mild spices, served with sautéed vegetables.',
      'Tiras de ternera salteadas con hierbas y especias suaves, servidas con verduras salteadas.',
      'Lanières de bœuf sautées aux herbes et épices douces, servies avec des légumes sautés.',
    ], '/images/menu/signature/beef-mushroom-platter.webp'],
  ]),
  food('skewers', ['Skewers', 'Brochetas', 'Brochettes'], IMG.skewers, [
    [['Chicken Skewers', 'Brochetas de pollo', 'Brochettes de poulet'], 85, [
      'Chicken marinated with lemon, garlic, and turmeric, served with sautéed vegetables.',
      'Pollo marinado con limón, ajo y cúrcuma, servido con verduras salteadas.',
      'Poulet mariné au citron, à l’ail et au curcuma, servi avec des légumes sautés.',
    ], '/images/menu/skewers/chicken-skewers.webp'],
    [['Minced Meat Skewers', 'Brochetas de carne picada', 'Brochettes de viande hachée'], 90, [
      'Spiced minced beef skewers, served with sautéed vegetables.',
      'Brochetas de ternera picada especiada, servidas con verduras salteadas.',
      'Brochettes de bœuf haché épicé, servies avec des légumes sautés.',
    ], '/images/menu/skewers/minced-meat-skewers.webp'],
    [['Beef Skewers', 'Brochetas de ternera', 'Brochettes de bœuf'], 95, [
      'Marinated beef pieces, grilled and served with pasta in a mushroom sauce.',
      'Trozos de ternera marinada a la parrilla, servidos con pasta en salsa de champiñones.',
      'Morceaux de bœuf marinés et grillés, servis avec des pâtes sauce champignons.',
    ], '/images/menu/skewers/beef-skewers.webp'],
    [['Mixed Skewers', 'Brochetas mixtas', 'Brochettes mixtes'], 90, [
      'An assortment of chicken, beef, and minced meat skewers, served with sautéed vegetables.',
      'Surtido de brochetas de pollo, ternera y carne picada, servido con verduras salteadas.',
      'Un assortiment de brochettes de poulet, de bœuf et de viande hachée, servi avec des légumes sautés.',
    ], '/images/menu/skewers/mixed-skewers.webp'],
  ]),
  food('pasta', ['Pasta', 'Pasta', 'Pâtes'], IMG.pasta, [
    [['Bolognese', 'Boloñesa', 'Bolognaise'], 85, [
      'Pasta served with a slow-simmered tomato sauce with minced meat and aromatic herbs.',
      'Pasta con salsa de tomate cocinada a fuego lento con carne picada y hierbas aromáticas.',
      'Pâtes servies avec une sauce tomate mijotée à la viande hachée et aux herbes aromatiques.',
    ], '/images/menu/pasta/bolognese.webp'],
    [['Chicken Alfredo', 'Alfredo con pollo', 'Alfredo au poulet'], 85, [
      'Fresh pasta coated in a creamy Parmesan and butter sauce.',
      'Pasta fresca con una cremosa salsa de parmesano y mantequilla.',
      'Pâtes fraîches nappées d’une sauce crémeuse au parmesan et au beurre.',
    ], '/images/menu/pasta/chicken-alfredo.webp'],
    [['Carbonara', 'Carbonara', 'Carbonara'], 75, [
      'Pasta in a classic carbonara-style sauce made with cream, cheese, and smoked turkey.',
      'Pasta con salsa clásica estilo carbonara de nata, queso y pavo ahumado.',
      'Pâtes dans une sauce façon carbonara à la crème, au fromage et à la dinde fumée.',
    ], '/images/menu/pasta/carbonara.webp'],
    [['Pesto', 'Pesto', 'Pesto'], 75, [
      'Fresh pasta with homemade basil pesto and Parmesan.',
      'Pasta fresca con pesto casero de albahaca y parmesano.',
      'Pâtes fraîches au pesto de basilic maison et parmesan.',
    ], '/images/menu/pasta/pesto.webp'],
    [['Seafood Pasta', 'Pasta con marisco', 'Pâtes aux fruits de mer'], 105, [
      'Fresh pasta with shrimp and calamari, gently simmered in a light white sauce.',
      'Pasta fresca con gambas y calamares, cocinada suavemente en una ligera salsa blanca.',
      'Pâtes fraîches aux crevettes et calamars, mijotées dans une sauce blanche légère.',
    ], '/images/menu/pasta/seafood-pasta.webp'],
  ]),
  dessertsCategory,
  drinks('mocktails', ['Mocktails', 'Cócteles sin alcohol', 'Mocktails'], [
    [['Classic Mojito', 'Mojito clásico', 'Mojito classique'], 40],
    [['Flavored Mojito (Strawberry, Mango, Pineapple)', 'Mojito de sabores (fresa, mango, piña)', 'Mojito aromatisé (fraise, mangue, ananas)'], 50],
    [['Dar al Bahr Mojito', 'Mojito Dar al Bahr', 'Mojito Dar al Bahr'], 50],
    [['Red Bull Mojito', 'Mojito Red Bull', 'Mojito Red Bull'], 80],
    [['Virgin Piña Colada', 'Piña colada sin alcohol', 'Piña colada sans alcool'], 40],
  ]),
  drinks('drinks', ['Drinks', 'Bebidas', 'Boissons'], [
    [['Moroccan Mint Tea', 'Té marroquí a la menta', 'Thé marocain à la menthe'], 25],
    [['Black Tea', 'Té negro', 'Thé noir'], 25],
    [['American Tea', 'Té americano', 'Thé américain'], 30],
    [['Espresso', 'Café solo', 'Expresso'], 25],
    [['Americano Coffee', 'Café americano', 'Café américain'], 25],
    [['Double Espresso', 'Café doble', 'Double expresso'], 35],
    [['Coffee with Milk', 'Café con leche', 'Café au lait'], 30],
    [['Cappuccino', 'Capuchino', 'Cappuccino'], 35],
    [['Hot Chocolate', 'Chocolate caliente', 'Chocolat chaud'], 30],
    [['Hot Milk', 'Leche caliente', 'Lait chaud'], 20],
    [['Mineral Water', 'Agua mineral', 'Eau minérale'], 30],
    [['Sparkling Water', 'Agua con gas', 'Eau gazeuse'], 35],
    [['Soft Drinks', 'Refrescos', 'Sodas'], 25],
    [['Red Bull', 'Red Bull', 'Red Bull'], 50],
  ]),
  drinks('juices', ['Fresh Juices', 'Zumos naturales', 'Jus frais'], [
    [['Fresh Orange Juice', 'Zumo de naranja natural', 'Jus d’orange frais'], 30],
    [['Lemon & Mint Juice', 'Zumo de limón y menta', 'Jus citron-menthe'], 25],
    [['Mango Juice', 'Zumo de mango', 'Jus de mangue'], 40],
    [['Strawberry Juice', 'Zumo de fresa', 'Jus de fraise'], 40],
    [['Avocado & Dried Fruit Juice', 'Zumo de aguacate y frutos secos', 'Jus avocat et fruits secs'], 40],
    [['Banana Juice', 'Zumo de plátano', 'Jus de banane'], 30],
    [['Pineapple Juice', 'Zumo de piña', 'Jus d’ananas'], 45],
    [['Tropical Juice', 'Zumo tropical', 'Jus tropical'], 50],
    [['Lemon & Ginger Juice', 'Zumo de limón y jengibre', 'Jus citron-gingembre'], 35],
    [['Orange & Carrot Juice', 'Zumo de naranja y zanahoria', 'Jus orange-carotte'], 35],
  ]),
]

const hotDrink: [string, string, string] = ['and a hot drink', 'y una bebida caliente', 'et une boisson chaude']

export const breakfastMenu: MenuCategory[] = [
  food('breakfasts', ['Breakfasts', 'Desayunos', 'Petits-déjeuners'], IMG.pancakes, [
    [['Tanjaoui Breakfast', 'Desayuno tanjaoui', 'Petit-déjeuner tanjaoui'], 65, [
      `Traditional bread, 2 fried eggs, cheese, smoked turkey, olives, olive oil ${hotDrink[0]}.`,
      `Pan tradicional, 2 huevos fritos, queso, pavo ahumado, aceitunas, aceite de oliva ${hotDrink[1]}.`,
      `Pain traditionnel, 2 œufs au plat, fromage, dinde fumée, olives, huile d’olive ${hotDrink[2]}.`,
    ], '/images/breakfast/breakfasts/tanjaoui.webp'],
    [['Beldi Breakfast', 'Desayuno beldi', 'Petit-déjeuner beldi'], 65, [
      `Msemen, harcha, baghrir, amlou, cheese, olives, olive oil ${hotDrink[0]}.`,
      `Msemen, harcha, baghrir, amlou, queso, aceitunas, aceite de oliva ${hotDrink[1]}.`,
      `Msemen, harcha, baghrir, amlou, fromage, olives, huile d’olive ${hotDrink[2]}.`,
    ], '/images/breakfast/breakfasts/beldi.webp'],
    [['Fassi Breakfast', 'Desayuno fassi', 'Petit-déjeuner fassi'], 65, [
      `Bread, khlie tagine with 2 eggs, cheese, olives, olive oil ${hotDrink[0]}.`,
      `Pan, tajín de khlii con 2 huevos, queso, aceitunas, aceite de oliva ${hotDrink[1]}.`,
      `Pain, tajine de khlii aux 2 œufs, fromage, olives, huile d’olive ${hotDrink[2]}.`,
    ], '/images/breakfast/breakfasts/fassi.webp'],
    [['French Breakfast', 'Desayuno francés', 'Petit-déjeuner français'], 55, [
      `3 viennoiseries, Nutella, honey, jam, pancake ${hotDrink[0]}.`,
      `3 bollos, Nutella, miel, mermelada, tortita ${hotDrink[1]}.`,
      `3 viennoiseries, Nutella, miel, confiture, pancake ${hotDrink[2]}.`,
    ], '/images/breakfast/breakfasts/french.webp'],
    [['Spanish Breakfast', 'Desayuno español', 'Petit-déjeuner espagnol'], 60, [
      `Grilled bread, tomato, olive oil, Manchego cheese ${hotDrink[0]}.`,
      `Pan tostado, tomate, aceite de oliva, queso manchego ${hotDrink[1]}.`,
      `Pain grillé, tomate, huile d’olive, fromage manchego ${hotDrink[2]}.`,
    ], '/images/breakfast/breakfasts/spanish.webp'],
    [['Dutch Breakfast', 'Desayuno holandés', 'Petit-déjeuner hollandais'], 65, [
      `Grilled toast, 2 eggs, cheese, smoked turkey ${hotDrink[0]}.`,
      `Tostadas, 2 huevos, queso, pavo ahumado ${hotDrink[1]}.`,
      `Toasts grillés, 2 œufs, fromage, dinde fumée ${hotDrink[2]}.`,
    ], '/images/breakfast/breakfasts/mexican.webp'],
    [['Mexican Breakfast', 'Desayuno mexicano', 'Petit-déjeuner mexicain'], 75, [
      `Grilled toast, 2 scrambled eggs, cheese, avocado ${hotDrink[0]}.`,
      `Tostadas, 2 huevos revueltos, queso, aguacate ${hotDrink[1]}.`,
      `Toasts grillés, 2 œufs brouillés, fromage, avocat ${hotDrink[2]}.`,
    ], '/images/breakfast/breakfasts/dutch.webp'],
    [['Children’s Breakfast', 'Desayuno infantil', 'Petit-déjeuner enfant'], 45, [
      'Mini pancakes, Corn Flakes, Nutella, jam and yoghurt.',
      'Mini tortitas, Corn Flakes, Nutella, mermelada y yogur.',
      'Mini pancakes, Corn Flakes, Nutella, confiture et yaourt.',
    ], '/images/breakfast/breakfasts/kids.webp'],
    [['Catalan Breakfast', 'Desayuno catalán', 'Petit-déjeuner catalan'], 75, [
      'Grilled country bread, freshly grated tomato, Serrano ham, Manchego cheese, olive oil, eggs of your choice, olives and fresh fruit.',
      'Pan de payés tostado, tomate recién rallado, jamón serrano, queso manchego, aceite de oliva, huevos al gusto, aceitunas y fruta fresca.',
      'Pain de campagne grillé, tomate fraîchement râpée, jambon Serrano, fromage manchego, huile d’olive, œufs au choix, olives et fruits frais.',
    ], '/images/breakfast/breakfasts/catalan.webp'],
  ]),
  food('omelettes', ['Omelettes & Croques', 'Tortillas y croques', 'Omelettes & croques'], IMG.omelette, [
    [['Plain Omelette', 'Tortilla francesa', 'Omelette nature'], 30, undefined, '/images/breakfast/omelettes/omelette-plain.webp'],
    [['Cheese Omelette', 'Tortilla de queso', 'Omelette au fromage'], 35, undefined, '/images/breakfast/omelettes/omelette-cheese.webp'],
    [['Cheese & Smoked Turkey Omelette', 'Tortilla de queso y pavo ahumado', 'Omelette fromage et dinde fumée'], 40, undefined, '/images/breakfast/omelettes/omelette-turkey.webp'],
    [['Mushroom & Cheese Omelette', 'Tortilla de champiñones y queso', 'Omelette champignons et fromage'], 50, undefined, '/images/breakfast/omelettes/omelette-mushroom.webp'],
    [['Cheese Croque', 'Croque de queso', 'Croque au fromage'], 45, undefined, '/images/breakfast/croques/croque-cheese.webp'],
    [['Cheese & Smoked Turkey Croque', 'Croque de queso y pavo ahumado', 'Croque fromage et dinde fumée'], 50, undefined, '/images/breakfast/croques/croque-turkey.webp'],
  ]),
  drinks('hot-drinks', ['Hot Drinks', 'Bebidas calientes', 'Boissons chaudes'], [
    [['Moroccan Tea', 'Té marroquí', 'Thé marocain'], 25],
    [['Black Tea', 'Té negro', 'Thé noir'], 25],
    [['American Tea', 'Té americano', 'Thé américain'], 30],
    [['Espresso', 'Café solo', 'Expresso'], 25],
    [['Double Espresso', 'Café doble', 'Double expresso'], 35],
    [['Cappuccino', 'Capuchino', 'Cappuccino'], 35],
    [['Hot Chocolate', 'Chocolate caliente', 'Chocolat chaud'], 30],
    [['Hot Milk', 'Leche caliente', 'Lait chaud'], 20],
    [['Coffee with Milk', 'Café con leche', 'Café au lait'], 30],
  ]),
  drinks('cold-drinks', ['Cold Drinks', 'Bebidas frías', 'Boissons fraîches'], [
    [['Iced Coffee', 'Café con hielo', 'Café glacé'], 30],
    [['Mineral Water', 'Agua mineral', 'Eau minérale'], 30],
    [['Sparkling Water', 'Agua con gas', 'Eau gazeuse'], 35],
    [['Soda', 'Refresco', 'Soda'], 25],
    [['Red Bull Energy Drink', 'Bebida energética Red Bull', 'Boisson énergisante Red Bull'], 50],
  ]),
  drinks('juices', ['Fresh Juices', 'Zumos naturales', 'Jus frais'], [
    [['Orange Juice', 'Zumo de naranja', 'Jus d’orange'], 30],
    [['Lemon & Mint Juice', 'Zumo de limón y menta', 'Jus citron-menthe'], 25],
    [['Mango Juice', 'Zumo de mango', 'Jus de mangue'], 40],
    [['Strawberry Juice', 'Zumo de fresa', 'Jus de fraise'], 40],
    [['Avocado & Dried Fruit Juice', 'Zumo de aguacate y frutos secos', 'Jus avocat et fruits secs'], 40],
    [['Banana Juice', 'Zumo de plátano', 'Jus de banane'], 30],
    [['Pineapple Juice', 'Zumo de piña', 'Jus d’ananas'], 45],
    [['Tropical Juice', 'Zumo tropical', 'Jus tropical'], 50],
    [['Lemon & Ginger Juice', 'Zumo de limón y jengibre', 'Jus citron-gingembre'], 35],
    [['Orange & Carrot Juice', 'Zumo de naranja y zanahoria', 'Jus orange-carotte'], 35],
  ]),
  food('crepes', ['Crêpes & Pancakes', 'Crepes y tortitas', 'Crêpes & pancakes'], IMG.pancakes, [
    [['Nutella Crêpe', 'Crepe de Nutella', 'Crêpe Nutella'], 35, undefined, '/images/breakfast/crepes/crepe-nutella.webp'],
    [['Nutella & Banana Crêpe', 'Crepe de Nutella y plátano', 'Crêpe Nutella banane'], 40, undefined, '/images/breakfast/crepes/crepe-nutella-banana.webp'],
    [['Caramel Crêpe', 'Crepe de caramelo', 'Crêpe caramel'], 30, undefined, '/images/breakfast/crepes/crepe-caramel.webp'],
    [['Honey & Almond Crêpe', 'Crepe de miel y almendras', 'Crêpe miel et amandes'], 30, undefined, '/images/breakfast/crepes/crepe-honey-almond.webp'],
    [['Pistachio Crêpe', 'Crepe de pistacho', 'Crêpe pistache'], 40, undefined, '/images/breakfast/crepes/crepe-pistachio.webp'],
    [['Amlou Crêpe', 'Crepe de amlou', 'Crêpe amlou'], 30, undefined, '/images/breakfast/crepes/crepe-amlou.webp'],
    [['Nutella Pancake', 'Tortita de Nutella', 'Pancake Nutella'], 30, undefined, '/images/breakfast/pancakes/pancake-nutella.webp'],
    [['Banana & Honey Pancake', 'Tortita de plátano y miel', 'Pancake banane et miel'], 35, undefined, '/images/breakfast/pancakes/pancake-banana-honey.webp'],
  ]),
  drinks('mocktails', ['Mocktails', 'Cócteles sin alcohol', 'Mocktails'], [
    [['Classic Mojito', 'Mojito clásico', 'Mojito classique'], 40],
    [['Strawberry Mojito', 'Mojito de fresa', 'Mojito fraise'], 50],
    [['Virgin Piña Colada', 'Piña colada sin alcohol', 'Piña colada sans alcool'], 40],
    [['Virgin Mojito', 'Mojito sin alcohol', 'Mojito sans alcool'], 50],
    [['Virgin Pineapple', 'Piña sin alcohol', 'Ananas sans alcool'], 50],
    [['Virgin Cranberry', 'Arándano sin alcohol', 'Cranberry sans alcool'], 50],
    [['Tropical Cocktail', 'Cóctel tropical', 'Cocktail tropical'], 50],
  ]),
  {
    ...dessertsCategory,
    items: dessertsCategory.items.filter((item) => item.id !== 'desserts-fine-moroccan-pastries-with-mint-tea'),
  },
]

export const CONTACT = {
  whatsapp: 'https://wa.me/212679429354',
  instagram: 'https://www.instagram.com/daralbahrrestaurant',
  maps: 'https://www.google.com/maps/place/Dar+al+Bahr/@35.7894166,-5.8185507,959m/data=!3m2!1e3!4b1!4m6!3m5!1s0xd0c7fa8078952e3:0xbaec4069dbf7a2a4!8m2!3d35.7894123!4d-5.8136798!16s%2Fg%2F11y04g054x',
}
