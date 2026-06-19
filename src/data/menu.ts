// Menú de Pinup's. Fuente: 26_PINUPS/03_CONTENIDO/menu_fuente.md
// Comida = PLACEHOLDER (en hold). Bebidas / cócteles / postres / kids = datos reales.
// price: número en MXN, o null cuando el precio aplica a la categoría / varía.

export type Locale = "es" | "en";

export interface MenuItem {
  id: string;
  name: { es: string; en: string };
  desc?: { es: string; en: string };
  price: number | null;
  priceNote?: { es: string; en: string };
}

export interface MenuCategory {
  id: string;
  name: { es: string; en: string };
  note?: { es: string; en: string };
  placeholder?: boolean;
  items: MenuItem[];
}

const ph = (es: string) => ({ es, en: es }); // helper placeholder bilingüe

export const MENU: MenuCategory[] = [
  // ───────────────────────── COMIDA (placeholders, en hold) ─────────────────────────
  {
    id: "burgers",
    name: { es: "Hamburguesas", en: "Burgers" },
    placeholder: true,
    items: [
      { id: "burger-1", name: ph("Burger 1"), desc: ph("Descripción pendiente"), price: null },
      { id: "burger-2", name: ph("Burger 2"), desc: ph("Descripción pendiente"), price: null },
      { id: "burger-3", name: ph("Burger 3"), desc: ph("Descripción pendiente"), price: null },
      { id: "burger-4", name: ph("Burger 4"), desc: ph("Descripción pendiente"), price: null },
    ],
  },
  {
    id: "papicar",
    name: { es: "Pa'picar", en: "Starters" },
    placeholder: true,
    items: [
      { id: "starter-1", name: ph("Entrada 1"), price: null },
      { id: "starter-2", name: ph("Entrada 2"), price: null },
      { id: "starter-3", name: ph("Entrada 3"), price: null },
    ],
  },
  {
    id: "mariscos",
    name: { es: "Mariscos", en: "Seafood" },
    placeholder: true,
    items: [
      { id: "seafood-1", name: ph("Marisco 1"), price: null },
      { id: "seafood-2", name: ph("Marisco 2"), price: null },
      { id: "seafood-3", name: ph("Marisco 3"), price: null },
    ],
  },
  {
    id: "cortes",
    name: { es: "Cortes / Grill", en: "Grill" },
    placeholder: true,
    items: [
      { id: "grill-1", name: ph("Corte 1"), price: null },
      { id: "grill-2", name: ph("Corte 2"), price: null },
    ],
  },
  {
    id: "pastas",
    name: { es: "Pastas", en: "Pasta" },
    placeholder: true,
    items: [
      { id: "pasta-1", name: ph("Pasta 1"), price: null },
      { id: "pasta-2", name: ph("Pasta 2"), price: null },
    ],
  },
  {
    id: "ensaladas",
    name: { es: "Ensaladas", en: "Salads" },
    placeholder: true,
    items: [
      { id: "salad-1", name: ph("Ensalada 1"), price: null },
      { id: "salad-2", name: ph("Ensalada 2"), price: null },
    ],
  },

  // ───────────────────────── CÓCTELES — PINUP RITAS ─────────────────────────
  {
    id: "ritas-autor",
    name: { es: "Pinup Ritas · De autor", en: "Pinup Ritas · Signature" },
    note: { es: "Tamaño GRANDE +$39", en: "GRANDE size +$39" },
    items: [
      { id: "campari-sunrise", name: ph("Campari Sunrise"), desc: { es: "Licor de hierbas, frutas, especias y tequila oro.", en: "Herbal liqueur, fruit, spices and gold tequila." }, price: 135 },
      { id: "granada-sunset", name: ph("Granada Sunset"), desc: { es: "Licor de granada, tequila oro, miel de agave y arándano.", en: "Pomegranate liqueur, gold tequila, agave honey and cranberry." }, price: 135 },
      { id: "candy-pop-rita", name: ph("Candy Pop Rita"), desc: { es: "Licor de mandarina, sandía, tequila oro y paleta de caramelo.", en: "Tangerine liqueur, watermelon, gold tequila, caramel lollipop." }, price: 135 },
      { id: "apperol-coco", name: ph("Apperol-Coco"), desc: { es: "Ron Malibú y Apperol; refrescante.", en: "Malibu rum and Aperol; refreshing." }, price: 135 },
    ],
  },
  {
    id: "ritas-tropicales",
    name: { es: "Pinup Ritas · Tropicales", en: "Pinup Ritas · Tropical" },
    note: { es: "Tamaño GRANDE +$39", en: "GRANDE size +$39" },
    items: [
      { id: "pasion-rita", name: ph("Pasión Rita"), desc: { es: "Maracuyá con mango.", en: "Passion fruit with mango." }, price: 119 },
      { id: "pina-colada-rita", name: ph("Piña-Colada Rita"), desc: { es: "Piña con crema de coco.", en: "Pineapple with coconut cream." }, price: 119 },
      { id: "pepino-hierbabuena", name: ph("Pepino-Hierbabuena"), desc: { es: "Pepino, hierbabuena y miel de agave.", en: "Cucumber, mint and agave honey." }, price: 119 },
      { id: "tropical-rita", name: ph("Tropical Rita"), desc: { es: "Mango, fresa y licor de naranja.", en: "Mango, strawberry and orange liqueur." }, price: 119 },
      { id: "cantarito-rita", name: ph("Cantarito Rita"), desc: { es: "Tequila, mezcal, naranja, agave y soda de toronja.", en: "Tequila, mezcal, orange, agave and grapefruit soda." }, price: 119 },
      { id: "coco-loco-rita", name: ph("Coco Loco Rita"), desc: { es: "Crema de coco, tequila reposado y ron de coco.", en: "Coconut cream, reposado tequila and coconut rum." }, price: 119 },
    ],
  },
  {
    id: "ritas-clasicas",
    name: { es: "Pinup Ritas · Clásicas", en: "Pinup Ritas · Classic" },
    note: { es: "Hazla Spicy +$15", en: "Make it Spicy +$15" },
    items: [
      { id: "clasica-limon", name: ph("Limón"), price: 99 },
      { id: "clasica-fresa", name: ph("Fresa"), price: 99 },
      { id: "clasica-jamaica", name: ph("Jamaica"), price: 99 },
      { id: "clasica-pepino", name: ph("Pepino"), price: 99 },
      { id: "clasica-mango", name: ph("Mango"), price: 99 },
      { id: "clasica-sandia", name: ph("Sandía"), price: 99 },
      { id: "clasica-pina", name: ph("Piña"), price: 99 },
      { id: "clasica-tamarindo", name: ph("Tamarindo"), price: 99 },
    ],
  },
  {
    id: "chabelitas",
    name: { es: "Chabelitas (sin alcohol)", en: "Chabelitas (non-alcoholic)" },
    items: [
      { id: "chab-pina-coco", name: ph("Piña Coco"), price: 89 },
      { id: "chab-fresa", name: ph("Fresa"), price: 89 },
      { id: "chab-naranjada", name: ph("Naranjada"), price: 89 },
      { id: "chab-limon-pepino", name: ph("Limón Pepino"), price: 89 },
      { id: "chab-naranja-agave", name: ph("Naranja Agave"), price: 89 },
      { id: "chab-pina-hierba", name: ph("Piña Hierbabuena"), price: 89 },
      { id: "chab-frutos-rojos", name: ph("Frutos Rojos"), price: 89 },
      { id: "chab-coco-horchata", name: ph("Coco Horchata"), price: 89 },
      { id: "chab-sandia", name: ph("Sandía"), price: 89 },
      { id: "chab-tamarindo-limon", name: ph("Tamarindo Limón"), price: 89 },
      { id: "chab-mango-tango", name: ph("Mango Tango"), price: 89 },
      { id: "chab-limonada", name: ph("Limonada"), price: 89 },
    ],
  },

  // ───────────────────────── CAFÉ Y DIGESTIVOS ─────────────────────────
  {
    id: "cafe",
    name: { es: "Café", en: "Coffee" },
    note: { es: "Tostado recién molido", en: "Freshly ground roast" },
    items: [
      { id: "americano", name: ph("Americano"), price: 69 },
      { id: "expresso", name: ph("Expresso"), price: 69 },
      { id: "latte", name: ph("Latte"), price: 79 },
      { id: "capuchinno", name: ph("Capuchinno"), desc: { es: "Vainilla / Caramelo / Chocolate", en: "Vanilla / Caramel / Chocolate" }, price: 89 },
    ],
  },
  {
    id: "carajillo",
    name: { es: "Carajillo", en: "Carajillo" },
    items: [
      { id: "carajillo-original", name: ph("Original"), desc: { es: "Clásico y refrescante.", en: "Classic and refreshing." }, price: 89 },
      { id: "mezcalillo", name: ph("Mezcalillo"), desc: { es: "Ahumado e intenso.", en: "Smoky and intense." }, price: 89 },
      { id: "carajillo-bailey", name: ph("Carajillo LS Bailey tequila"), desc: { es: "Audaz y dulce.", en: "Bold and sweet." }, price: 89 },
      { id: "horchatillo", name: ph("Horchatillo"), desc: { es: "Cremoso y exótico.", en: "Creamy and exotic." }, price: 89 },
      { id: "carajillo-martini", name: ph("Carajillo Martini"), desc: { es: "Potente y sofisticado.", en: "Strong and sophisticated." }, price: 89 },
      { id: "mezcal-expresso", name: ph("Mezcal Expresso"), desc: { es: "Profundo y vibrante.", en: "Deep and vibrant." }, price: 89 },
      { id: "hershey-martini", name: ph("Hershey Martini"), desc: { es: "Chocolatoso y tentador.", en: "Chocolatey and tempting." }, price: 89 },
    ],
  },
  {
    id: "digestivos",
    name: { es: "Digestivos", en: "After-dinner" },
    items: [
      { id: "old-expresso", name: ph("Old Expresso Fashion"), price: 149 },
      { id: "baileys-latte", name: ph("Baileys Latte"), price: 129 },
      { id: "shakerato", name: ph("Shakerato Baileys"), price: 129 },
      { id: "sugar-daddy", name: ph("Sugar Daddy"), price: 129 },
      { id: "mint-royale", name: ph("Mint Royale"), price: 115 },
      { id: "creme-brulee-martini", name: ph("Creme Brulee Martini"), price: 129 },
    ],
  },

  // ───────────────────────── BEBIDAS Y CERVEZAS ─────────────────────────
  {
    id: "bebidas",
    name: { es: "Bebidas", en: "Drinks" },
    items: [
      { id: "refresco", name: { es: "Refresco", en: "Soda" }, price: 50 },
      { id: "agua", name: { es: "Agua embotellada", en: "Bottled water" }, price: 45 },
      { id: "cafe-regular", name: { es: "Café regular", en: "Regular coffee" }, price: 48 },
      { id: "cafe-premium", name: { es: "Café premium", en: "Premium coffee" }, price: 65 },
    ],
  },
  {
    id: "cervezas",
    name: { es: "Cervezas", en: "Beer" },
    items: [
      { id: "cerveza-nacional", name: { es: "Cerveza nacional", en: "Domestic beer" }, price: 50 },
      { id: "cerveza-importada", name: { es: "Importada y Bohemia", en: "Imported & Bohemia" }, price: 60 },
      { id: "tarro-michelado", name: { es: "Tarro michelado de litro", en: "1L michelada mug" }, desc: { es: "Clamato, salseado, cubano o salado.", en: "Clamato, sauced, cubano or salted." }, price: 50, priceNote: { es: "+$50", en: "+$50" } },
    ],
  },

  // ───────────────────────── POSTRES ─────────────────────────
  {
    id: "postres",
    name: { es: "Postres", en: "Desserts" },
    note: { es: "Hecho en casa, 100% homemade", en: "100% homemade" },
    items: [
      { id: "cheesecake", name: ph("Cheese Cake"), desc: { es: "Choco Ferrero · Banana Caramel · Apple Caramel · Strawberry. +Baileys $59", en: "Choco Ferrero · Banana Caramel · Apple Caramel · Strawberry. +Baileys $59" }, price: 180, priceNote: { es: "para compartir", en: "to share" } },
      { id: "flan-brulee", name: ph("Flan Brulée"), price: null },
      { id: "besitos-manzana", name: { es: "Besitos de Manzana", en: "Apple Kisses" }, desc: { es: "4 empanaditas de hojaldre rellenas de manzana.", en: "4 puff pastry pockets filled with apple." }, price: null },
      { id: "nieve-fancy", name: { es: "Nieve Fancy", en: "Fancy Ice Cream" }, desc: { es: "Artesanal con topping de ferrero, fresa o vainilla.", en: "Artisan, topped with ferrero, strawberry or vanilla." }, price: null },
    ],
  },

  // ───────────────────────── KIDS ─────────────────────────
  {
    id: "kids",
    name: { es: "Pinbox Kids", en: "Kids Pinbox" },
    note: { es: "Incluye hoja, crayolas y 1 Coolkie", en: "Includes coloring sheet, crayons and 1 Coolkie" },
    items: [
      { id: "kids-burger", name: { es: "Burger Kids", en: "Kids Burger" }, desc: { es: "100% top sirloin, queso amarillo, pepinillo y papas sonrisas.", en: "100% top sirloin, american cheese, pickle and smiley fries." }, price: 129 },
      { id: "kids-deditos", name: { es: "Deditos de Pollo", en: "Chicken Tenders" }, desc: { es: "Pechuga de pollo de libre pastoreo empanizada y papas sonrisas.", en: "Breaded free-range chicken breast with smiley fries." }, price: 129 },
      { id: "kids-pizzadillas", name: ph("Pizzadillas"), desc: { es: "2 pizzadillas con papas sonrisas.", en: "2 pizzadillas with smiley fries." }, price: 129 },
    ],
  },
  {
    id: "kids-bebidas",
    name: { es: "Cócteles Kids", en: "Kids Mocktails" },
    items: [
      { id: "pitufo", name: ph("Pitufo"), desc: { es: "Limonada con naranja y jarabe azul.", en: "Lemonade with orange and blue syrup." }, price: 89 },
      { id: "pantera-rosa", name: ph("Pantera Rosa"), desc: { es: "Leche con caramelo y fresa, crema batida.", en: "Caramel-strawberry milk with whipped cream." }, price: 89 },
      { id: "choco-mm", name: ph("Choco M&M"), desc: { es: "Chocolate Hershey's, leche y vainilla, crema batida y M&M's.", en: "Hershey's chocolate, milk and vanilla, whipped cream and M&M's." }, price: 89 },
    ],
  },
];
