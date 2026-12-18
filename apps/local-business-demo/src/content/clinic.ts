/**
 * Fictional clinic content for the local-business demo.
 * Names, license numbers, prices, reviews, and contact details are invented.
 */

export const clinic = {
  name: "Clínica Dental Sonrisa Clara",
  shortName: "Sonrisa Clara",
  eyebrow: "Clínica dental",
  neighborhood: "Del Valle",
  city: "Ciudad de México",
  addressLines: [
    "Calle Jardín de las Rosas 128",
    "Col. Del Valle, Benito Juárez",
    "Ciudad de México, C.P. 03100",
  ],
  directions:
    "Entre Av. Coyoacán y Av. Insurgentes Sur, a unos minutos del Parque Tlacoquemécatl.",
  mapsQuery: "Calle Jardín de las Rosas 128, Del Valle, Benito Juárez, Ciudad de México",
  phoneDisplay: "+52 55 0000 2184",
  phoneHref: "tel:+525500002184",
  whatsappE164: "525500002184",
  ratingScore: "4.9",
  ratingCount: "186 reseñas",
} as const;

export const navigation = [
  { href: "#servicios", label: "Servicios" },
  { href: "#agendar", label: "Agendar cita" },
  { href: "#especialistas", label: "Especialistas" },
  { href: "#resenas", label: "Reseñas" },
  { href: "#ubicacion", label: "Ubicación" },
] as const;

export const openingHours = [
  {
    id: "weekdays",
    days: "Lunes a viernes",
    hours: "9:00 a.m. – 2:00 p.m. y 4:00 p.m. – 7:00 p.m.",
  },
  { id: "saturday", days: "Sábado", hours: "9:00 a.m. – 2:00 p.m." },
  { id: "sunday", days: "Domingo", hours: "Cerrado" },
] as const;

export const trustHighlights = [
  {
    id: "hours",
    title: "Horario amplio",
    body: "Lunes a viernes hasta las 7:00 p.m. y sábados por la mañana.",
  },
  {
    id: "rating",
    title: "4.9 de calificación",
    body: "Pacientes que vuelven y nos recomiendan en la colonia.",
  },
  {
    id: "tech",
    title: "Tecnología moderna",
    body: "Escáner digital y radiografías de baja dosis, explicadas en el momento.",
  },
] as const;

export const serviceCategoryIds = ["prevention", "cosmetic", "orthodontics", "emergency"] as const;

export type ServiceCategory = (typeof serviceCategoryIds)[number];

export type ServiceFilter = "all" | ServiceCategory;

export const categoryFilters: readonly { id: ServiceFilter; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "prevention", label: "Prevención" },
  { id: "cosmetic", label: "Estética" },
  { id: "orthodontics", label: "Ortodoncia" },
  { id: "emergency", label: "Urgencias" },
];

export const categoryLabels: Record<ServiceCategory, string> = {
  prevention: "Prevención",
  cosmetic: "Estética",
  orthodontics: "Ortodoncia",
  emergency: "Urgencias",
};

export type ClinicService = {
  id: string;
  category: ServiceCategory;
  name: string;
  summary: string;
  priceMxn: number;
  priceSuffix?: string;
  durationMinutes: number;
};

export const services: readonly ClinicService[] = [
  {
    id: "checkup",
    category: "prevention",
    name: "Consulta de valoración",
    summary:
      "Revisamos tu boca con calma, te explicamos lo que vemos y te entregamos un plan con precios antes de decidir cualquier tratamiento.",
    priceMxn: 550,
    durationMinutes: 40,
  },
  {
    id: "cleaning",
    category: "prevention",
    name: "Limpieza dental",
    summary:
      "Profilaxis con ultrasonido y pulido. Ideal si tienes sarro, sangrado al cepillarte o quieres llegar a una revisión con la boca fresca.",
    priceMxn: 950,
    durationMinutes: 50,
  },
  {
    id: "fluoride",
    category: "prevention",
    name: "Aplicación de flúor",
    summary:
      "Un refuerzo rápido para niños y adultos con sensibilidad. Se aplica en consultorio y te decimos cuánto esperar para comer.",
    priceMxn: 400,
    durationMinutes: 20,
  },
  {
    id: "whitening",
    category: "cosmetic",
    name: "Blanqueamiento en consultorio",
    summary:
      "Aclarado profesional en una visita, con protección de encías y pausas si sientes sensibilidad. El tono se elige contigo.",
    priceMxn: 3400,
    durationMinutes: 80,
  },
  {
    id: "resin-veneer",
    category: "cosmetic",
    name: "Carilla de resina",
    summary:
      "Corregimos forma, borde o color de una pieza con resina estética. Te mostramos el tono antes de fijarla.",
    priceMxn: 2200,
    priceSuffix: "por pieza",
    durationMinutes: 60,
  },
  {
    id: "smile-design",
    category: "cosmetic",
    name: "Diseño de sonrisa",
    summary:
      "Fotos y un boceto de cómo podría verse tu sonrisa. Sales con opciones, tiempos y costos, sin compromiso de empezar.",
    priceMxn: 700,
    durationMinutes: 45,
  },
  {
    id: "ortho-consult",
    category: "orthodontics",
    name: "Valoración de ortodoncia",
    summary:
      "Revisamos mordida, espacio y hábitos. Te decimos si conviene brackets, alineadores o solo vigilar, y cuánto costaría.",
    priceMxn: 850,
    durationMinutes: 50,
  },
  {
    id: "braces-monthly",
    category: "orthodontics",
    name: "Control de brackets",
    summary:
      "Visita de ajuste mensual. El costo del aparato inicial se cotiza en la valoración y no está incluido en esta mensualidad.",
    priceMxn: 1600,
    priceSuffix: "al mes",
    durationMinutes: 30,
  },
  {
    id: "aligners-start",
    category: "orthodontics",
    name: "Inicio de alineadores",
    summary:
      "Escaneo digital y arranque del plan de alineadores. El precio total del tratamiento se confirma por escrito en la valoración.",
    priceMxn: 4800,
    priceSuffix: "pago inicial",
    durationMinutes: 60,
  },
  {
    id: "emergency-visit",
    category: "emergency",
    name: "Urgencia dental",
    summary:
      "Dolor, pieza fracturada o corona caída. Te recibimos el mismo día cuando hay espacio. Si hay hinchazón que cierra el ojo o dificultad para respirar, acude a urgencias del hospital.",
    priceMxn: 950,
    durationMinutes: 40,
  },
  {
    id: "simple-extraction",
    category: "emergency",
    name: "Extracción simple",
    summary:
      "Retiro de una pieza con anestesia local, indicaciones por escrito y una gasa para el camino. Las muelas del juicio complejas se valoran aparte.",
    priceMxn: 1450,
    durationMinutes: 45,
  },
  {
    id: "crown-recement",
    category: "emergency",
    name: "Recementado",
    summary:
      "Si se te cayó una corona, un puente o un bracket, lo revisamos y lo dejamos firme de nuevo cuando la pieza lo permite.",
    priceMxn: 700,
    durationMinutes: 30,
  },
];

export type Specialist = {
  id: string;
  name: string;
  specialty: string;
  credentials: string;
  bio: string;
  portrait: "mariana" | "emiliano" | "regina";
};

export const specialists: readonly Specialist[] = [
  {
    id: "mariana-solis",
    name: "Dra. Mariana Solís",
    specialty: "Rehabilitación y estética",
    credentials: "Cédula profesional 1029384 · 12 años de práctica",
    bio: "Explica cada paso antes de tocar y prefiere el tratamiento más conservador que resuelva el problema. Le gusta que salgas sabiendo exactamente qué se hizo y por qué.",
    portrait: "mariana",
  },
  {
    id: "emiliano-prado",
    name: "Dr. Emiliano Prado",
    specialty: "Ortodoncia",
    credentials: "Cédula profesional 5647382 · 9 años de práctica",
    bio: "Trabaja con brackets y alineadores, y cuida que cada control sea corto y claro. Si un mes no hay que mover nada, te lo dice y no te cobra una visita de más.",
    portrait: "emiliano",
  },
  {
    id: "regina-navarro",
    name: "Dra. Regina Navarro",
    specialty: "Odontología general y urgencias",
    credentials: "Cédula profesional 9182736 · 15 años de práctica",
    bio: "Es quien te recibe cuando algo duele. Atiende con calma, hace pausas si se lo pides y no te deja ir sin el plan y los cuidados por escrito.",
    portrait: "regina",
  },
];

export const anySpecialistOption = {
  id: "any",
  name: "Cualquier especialista disponible",
  description: "Te asignamos a la persona adecuada según el servicio y el horario que elijas.",
} as const;

const suggestedSpecialistIds: Record<ServiceCategory, string> = {
  cosmetic: "mariana-solis",
  orthodontics: "emiliano-prado",
  prevention: "regina-navarro",
  emergency: "regina-navarro",
};

export function serviceById(id: string): ClinicService | undefined {
  return services.find((service) => service.id === id);
}

export function specialistById(id: string): Specialist | undefined {
  return specialists.find((person) => person.id === id);
}

export function suggestedSpecialist(category: ServiceCategory): Specialist {
  const match = specialistById(suggestedSpecialistIds[category]);
  if (!match) {
    throw new Error(`Missing specialist for category ${category}`);
  }
  return match;
}

export function specialistChoiceLabel(id: string, category?: ServiceCategory): string {
  if (id === anySpecialistOption.id) {
    if (!category) {
      return anySpecialistOption.name;
    }
    return `${anySpecialistOption.name} (sugerido: ${suggestedSpecialist(category).name})`;
  }

  return specialistById(id)?.name ?? "Especialista";
}

export type Review = {
  id: string;
  name: string;
  treatment: string;
  rating: number;
  quote: string;
};

export const reviews: readonly Review[] = [
  {
    id: "laura",
    name: "Laura Méndez",
    treatment: "Limpieza dental",
    rating: 5,
    quote:
      "Llegué con miedo y salí sin dolor. Me dijeron el precio antes de empezar y no hubo sorpresas al pagar.",
  },
  {
    id: "andres",
    name: "Andrés Guillén",
    treatment: "Ortodoncia",
    rating: 5,
    quote:
      "El Dr. Prado es directo y paciente. Los controles duran lo que dicen y el consultorio siempre está impecable.",
  },
  {
    id: "sofia",
    name: "Sofía Beltrán",
    treatment: "Blanqueamiento",
    rating: 5,
    quote:
      "Me daba pena sonreír en fotos. En una visita noté el cambio y la sensibilidad fue mínima. Me fueron avisando en cada pausa.",
  },
  {
    id: "patricia",
    name: "Patricia Olmos",
    treatment: "Urgencia dental",
    rating: 4,
    quote:
      "Se me rompió una muela un sábado y me atendieron esa misma mañana. El dolor bajó antes de irme y me explicaron cómo cuidarla.",
  },
  {
    id: "diego",
    name: "Diego Armenta",
    treatment: "Carilla de resina",
    rating: 5,
    quote:
      "Quedó natural, no de comercial de pasta. Mariana me enseñó el color antes de fijarla y respetó el que yo elegí.",
  },
  {
    id: "camila",
    name: "Camila Ríos",
    treatment: "Consulta de valoración",
    rating: 5,
    quote:
      "Por fin un consultorio donde no te presionan a hacer todo el mismo día. Me dieron opciones, tiempos y el costo por escrito.",
  },
];

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqs: readonly FaqItem[] = [
  {
    id: "first-visit",
    question: "¿La primera consulta tiene costo?",
    answer:
      "Sí. La valoración cuesta $550 MXN e incluye revisión, diagnóstico y un plan por escrito con precios. Si ese mismo día haces la limpieza, descontamos la consulta del total.",
  },
  {
    id: "payments",
    question: "¿Qué formas de pago aceptan?",
    answer:
      "Efectivo, transferencia y tarjetas de débito o crédito. En ortodoncia y tratamientos largos puedes pagar por partes. Siempre confirmamos el monto antes de empezar.",
  },
  {
    id: "emergencies",
    question: "¿Atienden urgencias?",
    answer:
      "Sí, de lunes a sábado en horario de clínica. Si te duele, se te rompió una pieza o se te cayó una corona, escríbenos por WhatsApp y te ofrecemos el primer espacio del día. Si hay hinchazón que cierra el ojo, fiebre alta o dificultad para respirar, acude a urgencias del hospital.",
  },
  {
    id: "cancellations",
    question: "¿Puedo cancelar o cambiar mi cita?",
    answer:
      "Sí. Avísanos por WhatsApp con al menos 4 horas de anticipación y reprogramamos sin costo. Si faltas sin avisar, el horario se libera para otra persona.",
  },
];

export const whatsappInfoMessage =
  "Hola, quiero informes de Clínica Dental Sonrisa Clara. ¿Me pueden orientar con horarios y precios?";

export const bookingSteps = [
  { id: "service", label: "Servicio" },
  { id: "specialist", label: "Especialista" },
  { id: "schedule", label: "Horario" },
  { id: "details", label: "Tus datos" },
] as const;
