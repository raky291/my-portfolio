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

export type ProjectPreview = "dental-clinic" | "specialty-cafe";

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
    title: "Clínica Dental",
    summary:
      "Sitio web con reservas de citas en línea para un negocio local.",
    problem:
      "Los pacientes quieren una cita y solo encuentran un teléfono. Si nadie contesta en horario de consulta, se van con otra clínica.",
    features: [
      "Servicios explicados en lenguaje claro",
      "Reserva de cita en línea",
      "WhatsApp y Google Maps",
      "Horarios y ubicación a la vista, en el celular",
    ],
    stack: "Next.js, TypeScript y Tailwind CSS",
    pendingNote: "Estoy terminando esta demo. Pronto se podrá abrir y probar.",
    liveNote: "Ábrela y recórrela como lo haría un paciente.",
  },
  {
    demoKey: "ecommerce",
    preview: "specialty-cafe",
    kicker: "Tienda en línea",
    title: "Cafetería de especialidad",
    summary:
      "Tienda en línea con catálogo filtrable, carrito y proceso de compra.",
    problem:
      "El menú vive en fotos de redes sociales. El cliente no puede armar un pedido con calma ni ver precios claros.",
    features: [
      "Catálogo con filtros",
      "Carrito de compra",
      "Proceso de compra con pasos claros",
      "Ficha de cada producto, con precio",
    ],
    stack: "Next.js, TypeScript y Tailwind CSS",
    pendingNote: "Estoy terminando esta demo. Pronto se podrá abrir y probar.",
    liveNote: "Ábrela y recórrela como lo haría un cliente.",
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
