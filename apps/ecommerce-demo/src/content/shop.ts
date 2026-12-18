import { formatMxn } from "@/lib/format";

/**
 * Fictional specialty roastery used by the portfolio demo.
 * The shop, products, prices, address, and phone number are invented.
 */

export const shop = {
  name: "Tostadora Monte Alba",
  shortName: "Monte Alba",
  eyebrow: "Tostadora",
  city: "Ciudad de México",
  neighborhood: "Roma Norte",
  addressLines: ["Tonalá 118", "Roma Norte, Cuauhtémoc", "Ciudad de México, C.P. 06700"],
  pickupNote: "Tonalá 118, Roma Norte. Te avisamos cuando la bolsa esté lista.",
  phoneDisplay: "+52 55 4810 2290",
  phoneHref: "tel:+525548102290",
  whatsappE164: "525548102290",
  email: "hola@montealba.example",
  hours: [
    { id: "weekdays", days: "Lunes a viernes", hours: "8:00 a 19:00" },
    { id: "saturday", days: "Sábado", hours: "9:00 a 18:00" },
    { id: "sunday", days: "Domingo", hours: "10:00 a 15:00" },
  ],
} as const;

export const navigation = [
  { href: "#catalogo", label: "Catálogo" },
  { href: "#origenes", label: "Orígenes" },
  { href: "#preguntas", label: "Preguntas" },
  { href: "#contacto", label: "Contacto" },
] as const;

export const FREE_SHIPPING_AT = 699;
export const SHIPPING_FEE = 89;

export const grindOptions = [
  { id: "whole", label: "Grano entero" },
  { id: "espresso", label: "Espresso" },
  { id: "french-press", label: "Prensa francesa" },
  { id: "filter", label: "Cafetera de filtro" },
] as const;

export type GrindId = (typeof grindOptions)[number]["id"];

export const bagSizes = [
  { id: "250", label: "250 g", factor: 1 },
  { id: "500", label: "500 g", factor: 1.9 },
  { id: "1000", label: "1 kg", factor: 3.55 },
] as const;

export type BagSizeId = (typeof bagSizes)[number]["id"];

export const categories = [
  { id: "all", label: "Todo" },
  { id: "coffee", label: "Café en grano" },
  { id: "gear", label: "Métodos y accesorios" },
  { id: "bundle", label: "Paquetes" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];
export type ProductCategory = Exclude<CategoryId, "all">;

export const roasts = [
  { id: "light", label: "Claro" },
  { id: "medium", label: "Medio" },
  { id: "dark", label: "Oscuro" },
] as const;

export type RoastId = (typeof roasts)[number]["id"];

export const sortOptions = [
  { id: "featured", label: "Destacados" },
  { id: "price-asc", label: "Precio: menor a mayor" },
  { id: "price-desc", label: "Precio: mayor a menor" },
] as const;

export type SortId = (typeof sortOptions)[number]["id"];

export type ArtId =
  | "bag-chiapas"
  | "bag-oaxaca"
  | "bag-veracruz"
  | "bag-blend"
  | "bag-dark"
  | "dripper"
  | "press"
  | "filters"
  | "tasting-kit"
  | "morning-combo";

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  origin: string;
  roast: RoastId | null;
  notes: readonly string[];
  summary: string;
  description: string;
  includes: readonly string[];
  price: number;
  featured: boolean;
  art: ArtId;
  grindOptions: boolean;
  sizeOptions: boolean;
  catalogOrder: number;
};

export const products: readonly Product[] = [
  {
    slug: "chiapas-montebello",
    name: "Chiapas Montebello",
    category: "coffee",
    origin: "Chiapas",
    roast: "light",
    notes: ["Mandarina", "Flor de café", "Panela"],
    summary: "Lavado de los Altos, tueste claro.",
    description:
      "Un lavado de los Altos de Chiapas, cultivado entre 1,500 y 1,700 metros. Lo tostamos claro para que la mandarina y la flor de café se queden al frente. En V60 queda luminoso, y en taza fría también se defiende.",
    includes: [],
    price: 289,
    featured: true,
    art: "bag-chiapas",
    grindOptions: true,
    sizeOptions: true,
    catalogOrder: 1,
  },
  {
    slug: "oaxaca-pluma",
    name: "Oaxaca Pluma Hidalgo",
    category: "coffee",
    origin: "Oaxaca",
    roast: "medium",
    notes: ["Manzana roja", "Cacao", "Nuez"],
    summary: "Sierra Sur, cuerpo sedoso.",
    description:
      "De la Sierra Sur de Oaxaca, con un cuerpo sedoso y una manzana roja que se nota desde el primer sorbo. El tueste medio deja el cacao y la nuez en equilibrio. Sirve igual en filtro que en prensa.",
    includes: [],
    price: 329,
    featured: true,
    art: "bag-oaxaca",
    grindOptions: true,
    sizeOptions: true,
    catalogOrder: 2,
  },
  {
    slug: "veracruz-coatepec",
    name: "Veracruz Coatepec",
    category: "coffee",
    origin: "Veracruz",
    roast: "medium",
    notes: ["Miel de caña", "Cáscara de naranja", "Chocolate con leche"],
    summary: "El clásico dulce de Coatepec.",
    description:
      "El clásico de Coatepec: miel de caña, cáscara de naranja y un chocolate con leche amable. Tueste medio, fácil de tomar todos los días, solo o con un chorrito de leche.",
    includes: [],
    price: 279,
    featured: true,
    art: "bag-veracruz",
    grindOptions: true,
    sizeOptions: true,
    catalogOrder: 3,
  },
  {
    slug: "blend-casa",
    name: "Blend de la Casa",
    category: "coffee",
    origin: "Blend de la casa",
    roast: "medium",
    notes: ["Caramelo", "Avellana", "Cacao"],
    summary: "Chiapas y Veracruz, para la mañana.",
    description:
      "Mezclamos Chiapas y Veracruz para una taza dulce de caramelo, avellana y cacao. Es el café de la barra y el que más se pide para arrancar la mañana. Perdona bien si el molido no quedó perfecto.",
    includes: [],
    price: 239,
    featured: false,
    art: "bag-blend",
    grindOptions: true,
    sizeOptions: true,
    catalogOrder: 4,
  },
  {
    slug: "veracruz-noche",
    name: "Veracruz Noche",
    category: "coffee",
    origin: "Veracruz",
    roast: "dark",
    notes: ["Chocolate amargo", "Ciruela pasa", "Piloncillo"],
    summary: "Tueste oscuro, sin sabor a quemado.",
    description:
      "Un tueste oscuro, sin quemar, para quien quiere chocolate amargo y piloncillo. Aguanta la leche y queda redondo en espresso. Lo desarrollamos un poco más, pero el grano sigue sabiendo a Veracruz.",
    includes: [],
    price: 259,
    featured: false,
    art: "bag-dark",
    grindOptions: true,
    sizeOptions: true,
    catalogOrder: 5,
  },
  {
    slug: "dripper-v60",
    name: "Dripper V60 de cerámica",
    category: "gear",
    origin: "Métodos",
    roast: null,
    notes: ["1 a 2 tazas", "Cerámica", "Tamaño 02"],
    summary: "Cono de cerámica para una taza limpia.",
    description:
      "Cono de cerámica tamaño 02, con la espiral interior que deja salir el aire y empareja la extracción. Para una o dos tazas. Los filtros se venden por separado.",
    includes: ["Dripper de cerámica", "Medida de plástico"],
    price: 489,
    featured: false,
    art: "dripper",
    grindOptions: false,
    sizeOptions: false,
    catalogOrder: 6,
  },
  {
    slug: "prensa-francesa",
    name: "Prensa francesa 600 ml",
    category: "gear",
    origin: "Métodos",
    roast: null,
    notes: ["Acero y vidrio", "4 tazas", "Molienda gruesa"],
    summary: "Cuatro tazas, sin complicaciones.",
    description:
      "Prensa de vidrio y marco de acero, de 600 ml. Salen cuatro tazas con cuerpo y poca complicación. Pide molienda gruesa: si el polvo queda fino, la taza se enturbia.",
    includes: ["Prensa de 600 ml", "Cuchara medidora"],
    price: 749,
    featured: false,
    art: "press",
    grindOptions: false,
    sizeOptions: false,
    catalogOrder: 7,
  },
  {
    slug: "filtros-v60",
    name: "Filtros de papel V60",
    category: "gear",
    origin: "Métodos",
    roast: null,
    notes: ["100 piezas", "Tamaño 02", "Sin sabor a papel"],
    summary: "Cien filtros para el dripper 02.",
    description:
      "Cien filtros de papel tamaño 02, para el dripper V60. Si los enjuagas con agua caliente antes de servir, el papel no se mete en la taza.",
    includes: ["100 filtros tamaño 02"],
    price: 129,
    featured: false,
    art: "filters",
    grindOptions: false,
    sizeOptions: false,
    catalogOrder: 8,
  },
  {
    slug: "kit-degustacion",
    name: "Kit degustación",
    category: "bundle",
    origin: "Paquete",
    roast: null,
    notes: ["3 orígenes", "100 g cada uno", "Para regalo"],
    summary: "Tres orígenes para comparar en casa.",
    description:
      "Tres bolsas de 100 g: Chiapas Montebello, Oaxaca Pluma Hidalgo y Veracruz Coatepec. La molienda es la misma en las tres, para que la diferencia que pruebes sea el origen y no el molino.",
    includes: [
      "100 g de Chiapas Montebello, tueste claro",
      "100 g de Oaxaca Pluma Hidalgo, tueste medio",
      "100 g de Veracruz Coatepec, tueste medio",
    ],
    price: 549,
    featured: true,
    art: "tasting-kit",
    grindOptions: true,
    sizeOptions: false,
    catalogOrder: 9,
  },
  {
    slug: "combo-mananero",
    name: "Combo mañanero",
    category: "bundle",
    origin: "Paquete",
    roast: null,
    notes: ["250 g de blend", "Taza de 300 ml", "Listo para hoy"],
    summary: "El blend de la casa y una taza.",
    description:
      "El Blend de la Casa en bolsa de 250 g y una taza de cerámica color crema, de 300 ml. El desayuno queda resuelto: mueles, viertes y te sientas.",
    includes: ["250 g de Blend de la Casa, tueste medio", "Taza de cerámica de 300 ml"],
    price: 869,
    featured: false,
    art: "morning-combo",
    grindOptions: true,
    sizeOptions: false,
    catalogOrder: 10,
  },
];

export const origins = [
  {
    id: "chiapas",
    region: "Chiapas",
    place: "Altos y lagos de Montebello",
    altitude: "1,500 a 1,700 msnm",
    process: "Lavado",
    harvest: "Diciembre a marzo",
    cup: "Mandarina, flor de café y panela. Taza luminosa, de acidez jugosa.",
  },
  {
    id: "oaxaca",
    region: "Oaxaca",
    place: "Pluma Hidalgo, Sierra Sur",
    altitude: "1,200 a 1,600 msnm",
    process: "Lavado",
    harvest: "Diciembre a marzo",
    cup: "Manzana roja, cacao y nuez. Cuerpo sedoso, final dulce.",
  },
  {
    id: "veracruz",
    region: "Veracruz",
    place: "Coatepec y la sierra",
    altitude: "1,100 a 1,500 msnm",
    process: "Lavado",
    harvest: "Noviembre a marzo",
    cup: "Miel de caña, naranja y chocolate. El más fácil de tomar a diario.",
  },
] as const;

export const faqs = [
  {
    id: "roast-date",
    question: "¿Cuándo tuestan el café?",
    answer:
      "Tostamos en Roma Norte, en lotes de 8 kilos, y la bolsa sale con la fecha impresa. Lo mejor de la taza está en las primeras cuatro a seis semanas. Si lo vas a guardar, déjalo en grano, en un frasco oscuro y bien cerrado.",
  },
  {
    id: "grind",
    question: "¿Cómo elijo la molienda?",
    answer:
      "Grano entero si tienes molino en casa: es lo que más fresco se conserva. Espresso para máquina de espresso o moka fina. Cafetera de filtro para goteo, V60 y Chemex. Prensa francesa pide la molienda más gruesa. En métodos y accesorios no hay molienda: el producto llega como está.",
  },
  {
    id: "shipping",
    question: "¿Hacen envío el mismo día y a todo México?",
    answer:
      "En la Ciudad de México, los pedidos de esta demo que se confirman antes de las 14:00 salen el mismo día; después, al día siguiente. Al resto del país el plazo estimado es de 2 a 5 días hábiles. El envío a domicilio cuesta $89 MXN y es gratis desde $699 MXN.",
  },
  {
    id: "pickup",
    question: "¿Puedo recoger mi pedido en la tienda?",
    answer:
      "Sí. Recoger en Tonalá 118, Roma Norte, no tiene costo. Si confirmas antes de las 17:00, lo dejamos listo el mismo día; si no, a la mañana siguiente a partir de las 10:00. Trae el código del pedido.",
  },
  {
    id: "payment",
    question: "¿El pago de esta página es real?",
    answer:
      "No. Esta tienda es una demostración del portafolio de Alejandro López Almeida. La tarjeta, la transferencia SPEI y el pago contra entrega son simulados: no pedimos datos bancarios, no hay cargo y nadie envía el café.",
  },
] as const;

export type FaqItem = (typeof faqs)[number];

const productMap = new Map(products.map((product) => [product.slug, product]));

export function productBySlug(slug: string): Product | undefined {
  return productMap.get(slug);
}

export function categoryLabel(category: ProductCategory): string {
  return categories.find((item) => item.id === category)?.label ?? category;
}

export function roastLabel(roast: RoastId): string {
  return roasts.find((item) => item.id === roast)?.label ?? roast;
}

export function grindLabel(grind: GrindId): string {
  return grindOptions.find((item) => item.id === grind)?.label ?? grind;
}

export function sizeLabel(size: BagSizeId): string {
  return bagSizes.find((item) => item.id === size)?.label ?? size;
}

export function priceForSize(basePrice: number, size: BagSizeId): number {
  const option = bagSizes.find((item) => item.id === size);
  if (!option) {
    return basePrice;
  }
  return Math.round(basePrice * option.factor);
}

export function unitPrice(product: Product, size: BagSizeId | null): number {
  if (product.sizeOptions && size) {
    return priceForSize(product.price, size);
  }
  return product.price;
}

export function displayPrice(product: Product): string {
  if (product.sizeOptions) {
    return `Desde ${formatMxn(product.price)}`;
  }
  return formatMxn(product.price);
}

export function variantLabel(grind: GrindId | null, size: BagSizeId | null): string {
  const parts: string[] = [];
  if (grind) {
    parts.push(grindLabel(grind));
  }
  if (size) {
    parts.push(sizeLabel(size));
  }
  return parts.join(" · ");
}

export function cardEyebrow(product: Product): string {
  if (product.category === "coffee" && product.roast) {
    return `${product.origin} · Tueste ${roastLabel(product.roast).toLowerCase()}`;
  }
  return categoryLabel(product.category);
}

export function defaultGrind(product: Product): GrindId | null {
  return product.grindOptions ? "whole" : null;
}

export function defaultSize(product: Product): BagSizeId | null {
  return product.sizeOptions ? "250" : null;
}
