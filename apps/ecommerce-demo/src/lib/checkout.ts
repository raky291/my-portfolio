import {
  FREE_SHIPPING_AT,
  SHIPPING_FEE,
  productBySlug,
  shop,
  unitPrice,
  variantLabel,
} from "@/content/shop";
import type { CartLine } from "@/lib/cart-store";
import { formatMxn } from "@/lib/format";

/**
 * Checkout validation and the order code run in the browser.
 * Nothing is charged and nothing is sent to a server.
 */

export type Fulfillment = "delivery" | "pickup";
export type PaymentMethod = "card" | "spei" | "cash";

export type CheckoutDraft = {
  fulfillment: Fulfillment;
  fullName: string;
  phone: string;
  email: string;
  street: string;
  neighborhood: string;
  city: string;
  postalCode: string;
  payment: PaymentMethod | "";
};

export type CheckoutField = Exclude<keyof CheckoutDraft, "fulfillment">;
export type CheckoutErrors = Partial<Record<CheckoutField, string>>;

export type OrderLine = {
  lineId: string;
  name: string;
  variant: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

export type PlacedOrder = {
  code: string;
  fulfillment: Fulfillment;
  payment: PaymentMethod;
  customerName: string;
  phone: string;
  email: string;
  address: string | null;
  lines: OrderLine[];
  subtotal: number;
  shipping: number;
  total: number;
  windowLabel: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const codeAlphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export const paymentMethods: readonly {
  id: PaymentMethod;
  label: string;
  detail: string;
}[] = [
  {
    id: "card",
    label: "Tarjeta de prueba",
    detail: "No escribas números de tarjeta. Aquí no hay cargo.",
  },
  {
    id: "spei",
    label: "Transferencia SPEI",
    detail: "En una tienda real verías la CLABE. En esta demo no hay cuenta.",
  },
  {
    id: "cash",
    label: "Pago contra entrega",
    detail: "Pagarías al recibir o al recoger. Aquí nadie cobra.",
  },
];

export function createCheckoutDraft(): CheckoutDraft {
  return {
    fulfillment: "delivery",
    fullName: "",
    phone: "",
    email: "",
    street: "",
    neighborhood: "",
    city: "",
    postalCode: "",
    payment: "",
  };
}

export function isMexicanPhone(value: string): boolean {
  const digits = value.replace(/\D/g, "");

  if (digits.length === 10) {
    return true;
  }

  if (digits.length === 12 && digits.startsWith("52")) {
    return true;
  }

  return digits.length === 13 && digits.startsWith("521");
}

export function validateCheckout(draft: CheckoutDraft): CheckoutErrors {
  const errors: CheckoutErrors = {};
  const name = draft.fullName.trim().replace(/\s+/g, " ");
  const words = name.split(" ").filter(Boolean);
  const nameIsValid =
    name.length <= 80 &&
    words.length >= 2 &&
    words.every((word) => word.length >= 2 && /^[\p{L}'’-]+$/u.test(word));

  if (!nameIsValid) {
    errors.fullName = "Escribe tu nombre y apellido.";
  }

  if (!isMexicanPhone(draft.phone)) {
    errors.phone = "Escribe un WhatsApp o teléfono de 10 dígitos.";
  }

  const email = draft.email.trim();
  if (!emailPattern.test(email) || email.length > 120) {
    errors.email = "Escribe un correo válido.";
  }

  if (draft.fulfillment === "delivery") {
    const street = draft.street.trim();
    const neighborhood = draft.neighborhood.trim();
    const city = draft.city.trim();

    if (street.length < 5 || street.length > 120) {
      errors.street = "Escribe la calle y el número.";
    }

    if (neighborhood.length < 3 || neighborhood.length > 80) {
      errors.neighborhood = "Escribe la colonia.";
    }

    if (city.length < 3 || city.length > 80) {
      errors.city = "Escribe la ciudad o el municipio.";
    }

    if (!/^\d{5}$/.test(draft.postalCode.trim())) {
      errors.postalCode = "El código postal tiene 5 dígitos.";
    }
  }

  if (!draft.payment) {
    errors.payment = "Elige una forma de pago de prueba.";
  }

  return errors;
}

export function hasCheckoutErrors(errors: CheckoutErrors): boolean {
  return Object.values(errors).some(Boolean);
}

export const checkoutFieldOrder: readonly CheckoutField[] = [
  "fullName",
  "phone",
  "email",
  "street",
  "neighborhood",
  "city",
  "postalCode",
  "payment",
];

export function quoteCart(lines: readonly CartLine[], fulfillment: Fulfillment) {
  const detailed = lines.flatMap((line) => {
    const product = productBySlug(line.slug);
    if (!product) {
      return [];
    }

    const price = unitPrice(product, line.size);
    return [
      {
        line,
        product,
        unitPrice: price,
        lineTotal: price * line.quantity,
        variant: variantLabel(line.grind, line.size),
      },
    ];
  });

  const subtotal = detailed.reduce((sum, item) => sum + item.lineTotal, 0);
  const shipping = shippingFor(subtotal, fulfillment);

  return { detailed, subtotal, shipping, total: subtotal + shipping };
}

export function shippingFor(subtotal: number, fulfillment: Fulfillment): number {
  if (subtotal <= 0 || fulfillment === "pickup" || subtotal >= FREE_SHIPPING_AT) {
    return 0;
  }

  return SHIPPING_FEE;
}

export function createOrderCode(): string {
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  const suffix = Array.from(bytes, (byte) => codeAlphabet[byte % codeAlphabet.length]).join("");
  return `MA-${suffix}`;
}

function hourInMexicoCity(now: Date): number {
  const hour = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    hourCycle: "h23",
    timeZone: "America/Mexico_City",
  }).format(now);

  return Number(hour);
}

export function fulfillmentWindow(fulfillment: Fulfillment, now = new Date()): string {
  const hour = hourInMexicoCity(now);

  if (fulfillment === "pickup") {
    if (hour < 10) {
      return "Listo para recoger hoy a partir de las 10:00, en Roma Norte.";
    }
    if (hour < 17) {
      return "Listo para recoger hoy, en unas 2 horas, en Roma Norte.";
    }
    return "Listo para recoger mañana a partir de las 10:00, en Roma Norte.";
  }

  if (hour < 14) {
    return "Entrega estimada hoy por la tarde en la Ciudad de México, o de 2 a 5 días hábiles al resto del país.";
  }

  return "Entrega estimada mañana en la Ciudad de México, o de 2 a 5 días hábiles al resto del país.";
}

export function paymentLabel(payment: PaymentMethod): string {
  return paymentMethods.find((method) => method.id === payment)?.label ?? payment;
}

export function fulfillmentLabel(fulfillment: Fulfillment): string {
  return fulfillment === "pickup" ? "Recoger en tienda" : "Envío a domicilio";
}

export function formatAddress(draft: CheckoutDraft): string | null {
  if (draft.fulfillment !== "delivery") {
    return null;
  }

  const street = draft.street.trim();
  const neighborhood = draft.neighborhood.trim();
  const city = draft.city.trim();
  const postalCode = draft.postalCode.trim();
  return `${street}, ${neighborhood}, ${city}, C.P. ${postalCode}`;
}

export function buildOrderSummary(order: PlacedOrder): string {
  const lines = [
    `Hola, soy ${order.customerName}. Armé un pedido de prueba en ${shop.name}.`,
    "",
    `Código: ${order.code}`,
    `Entrega: ${fulfillmentLabel(order.fulfillment)}`,
    order.address ? `Dirección: ${order.address}` : `Recolección: ${shop.addressLines.join(", ")}`,
    `Ventana: ${order.windowLabel}`,
    `Pago simulado: ${paymentLabel(order.payment)}`,
    "",
    ...order.lines.map((line) => {
      const variant = line.variant ? ` · ${line.variant}` : "";
      return `- ${line.name}${variant} × ${line.quantity} — ${formatMxn(line.lineTotal)}`;
    }),
    "",
    `Subtotal: ${formatMxn(order.subtotal)}`,
    `Envío: ${order.shipping === 0 ? "Gratis" : formatMxn(order.shipping)}`,
    `Total: ${formatMxn(order.total)}`,
    "",
    "Es una demostración del portafolio de Alejandro López Almeida. No hay que cobrar ni enviar este pedido.",
  ];

  return lines.join("\n");
}
