import type { DemoKey } from "@/config/site";

export const hero = {
  kicker: "Páginas web para negocios locales",
  title: "Más clientes, citas en línea y ventas desde el celular.",
  lede: "Soy Alejandro López Almeida, ingeniero en sistemas computacionales y desarrollador web freelance. Trabajo con dueños de clínicas, restaurantes, cafeterías, estudios y comercios que quieren una página moderna para atraer clientes, recibir citas o vender en línea.",
  primaryCta: "Quiero mi página",
  secondaryCta: "Ver proyectos",
  outcomesTitle: "Lo que tu página puede lograr",
  outcomes: [
    {
      title: "Que te encuentren",
      body: "Una página rápida, fácil de leer en el celular y lista para que te escriban.",
    },
    {
      title: "Que agenden",
      body: "Citas en línea para clínicas, barberías, estudios y consultorios.",
    },
    {
      title: "Que compren",
      body: "Un catálogo claro, con carrito y una compra que se entiende.",
    },
  ],
} as const;

export const servicesIntro =
  "Tres trabajos concretos. Cada uno resuelve algo que hoy te quita tiempo o te deja clientes en el camino.";

export const services = [
  {
    number: "01",
    title: "Sitios web profesionales",
    summary:
      "Una página rápida, pensada para el celular, con WhatsApp y Google Maps a la vista.",
    points: [
      "Se lee bien en el teléfono, sin hacer zoom",
      "Botón de WhatsApp para que te escriban al momento",
      "Mapa y datos para llegar a tu local",
      "Textos claros sobre lo que ofreces",
    ],
  },
  {
    number: "02",
    title: "Sistemas de reservas y citas en línea",
    summary:
      "Para clínicas, barberías, estudios y consultorios. Tus clientes eligen día y hora, y tú recibes la cita ordenada.",
    points: [
      "Horarios que se entienden de un vistazo",
      "Menos mensajes de ida y vuelta",
      "El cliente sale con su cita confirmada",
      "Menos llamadas perdidas en horario de consulta",
    ],
  },
  {
    number: "03",
    title: "Tiendas en línea",
    summary:
      "Un catálogo filtrable, con carrito y una experiencia de compra clara para que vender no dependa de fotos sueltas.",
    points: [
      "Productos con foto, precio y una descripción corta",
      "Filtros para encontrar rápido",
      "Carrito sencillo",
      "Pasos de compra que no confunden",
    ],
  },
] as const;

export const projectsIntro =
  "Dos demos para ver el tipo de página que puedo armar. Cada una resuelve un problema concreto de un negocio local.";

export type ProjectPreview = "dental-clinic" | "coffee-roastery";

export const projects: ReadonlyArray<{
  demoKey: DemoKey;
  preview: ProjectPreview;
  kicker: string;
  title: string;
  summary: string;
  problem: string;
  features: readonly string[];
  stack: string;
  pendingNote: string;
  liveNote: string;
}> = [
  {
    demoKey: "localBusiness",
    preview: "dental-clinic",
    kicker: "Citas en línea",
    title: "Clínica Dental Sonrisa Clara",
    summary:
      "Página de una clínica en Del Valle, con servicios filtrables, especialistas y cita en línea.",
    problem:
      "Quien quiere una cita solo encuentra un teléfono. Si nadie contesta en horario de consulta, se va con otra clínica.",
    features: [
      "Servicios con precio, duración y filtro por tipo de atención",
      "Cita en cuatro pasos: servicio, especialista, horario y datos",
      "Al confirmar, ese horario queda ocupado",
      "WhatsApp, mapa, reseñas y preguntas frecuentes",
    ],
    stack: "Next.js, TypeScript y Tailwind CSS",
    pendingNote: "Estoy terminando el enlace público. Pronto se podrá abrir y probar.",
    liveNote: "Ábrela y agenda una cita como lo haría un paciente.",
  },
  {
    demoKey: "ecommerce",
    preview: "coffee-roastery",
    kicker: "Tienda en línea",
    title: "Tostadora Monte Alba",
    summary:
      "Tienda de una tostadora en Roma Norte: catálogo filtrable, carrito que se guarda y compra de demostración.",
    problem:
      "Vender por mensaje deja al cliente sin comparar orígenes, elegir la molienda o ver cuánto cuesta el envío.",
    features: [
      "Búsqueda, filtro por tueste y orden por precio",
      "Ficha con molienda y tamaño de bolsa",
      "El carrito se conserva al recargar la página",
      "Compra simulada, con envío a domicilio o recoger en tienda",
    ],
    stack: "Next.js, TypeScript y Tailwind CSS",
    pendingNote: "Estoy terminando el enlace público. Pronto se podrá abrir y probar.",
    liveNote: "Ábrela y arma un pedido como lo haría un cliente.",
  },
];

export const processIntro =
  "Un camino corto y claro. Tú me cuentas el negocio; yo me encargo de que la página quede lista para usarse.";

export const processSteps = [
  {
    number: "01",
    title: "Platicamos tu negocio",
    body: "Me cuentas qué ofreces, quiénes son tus clientes y qué quieres que hagan en la página: escribirte, agendar o comprar. Sin cuestionarios eternos.",
  },
  {
    number: "02",
    title: "Propuesta y diseño",
    body: "Te muestro la estructura, los textos y cómo se va a ver. Ajustamos lo que no te represente antes de construir.",
  },
  {
    number: "03",
    title: "Desarrollo",
    body: "Construyo el sitio para que abra rápido en el celular y haga lo que acordamos: WhatsApp, mapa, citas o tienda.",
  },
  {
    number: "04",
    title: "Lanzamiento y acompañamiento",
    body: "Publicamos la página, revisamos que todo funcione y te explico cómo pedir cambios después. No te dejo solo con un archivo.",
  },
] as const;
