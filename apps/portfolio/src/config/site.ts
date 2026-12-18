/**
 * Public site configuration.
 *
 * Contact details are placeholders. Replace them before sharing the site.
 * WhatsApp expects digits only: country code plus the local number, no plus
 * sign and no spaces (Mexico example: 525512345678).
 *
 * Demo URLs are public. In development, an unset variable falls back to the
 * local app (`http://localhost:3001` and `http://localhost:3002`) so `pnpm dev`
 * links the three apps. In production, a missing, blank, or non-http(s) value
 * stays unpublished and the card shows "Demo en construcción". An invalid
 * value never falls back to localhost.
 */

const localBusinessDevUrl = "http://localhost:3001";
const ecommerceDevUrl = "http://localhost:3002";

function readPublicUrl(value: string | undefined): string | null {
  const trimmed = value?.trim();

  if (!trimmed) {
    return null;
  }

  try {
    const url = new URL(trimmed);

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return null;
    }

    return url.toString();
  } catch {
    return null;
  }
}

function resolvePublicUrl(value: string | undefined, developmentFallback: string): string | null {
  const configured = readPublicUrl(value);

  if (configured) {
    return configured;
  }

  if (value?.trim()) {
    return null;
  }

  if (process.env.NODE_ENV === "development") {
    return readPublicUrl(developmentFallback);
  }

  return null;
}

export const siteConfig = {
  owner: {
    fullName: "Alejandro López Almeida",
    shortName: "Alejandro López",
    discipline: "Ingeniero en Sistemas Computacionales",
    practice: "Desarrollador web freelance",
  },
  contact: {
    email: "contacto@example.com",
    whatsappE164: "525500000000",
    whatsappDisplay: "+52 55 0000 0000",
  },
  copyrightYear: 2026,
} as const;

export const navigation = [
  { href: "#services", label: "Servicios" },
  { href: "#projects", label: "Proyectos" },
  { href: "#process", label: "Proceso" },
  { href: "#contact", label: "Contacto" },
] as const;

export const demoUrls = {
  localBusiness: resolvePublicUrl(process.env.NEXT_PUBLIC_LOCAL_BUSINESS_DEMO_URL, localBusinessDevUrl),
  ecommerce: resolvePublicUrl(process.env.NEXT_PUBLIC_ECOMMERCE_DEMO_URL, ecommerceDevUrl),
} as const;

export type DemoKey = keyof typeof demoUrls;

export function whatsappHref(message?: string): string {
  const phone = siteConfig.contact.whatsappE164.replace(/\D/g, "");
  const base = `https://wa.me/${phone}`;

  if (!message) {
    return base;
  }

  return `${base}?text=${encodeURIComponent(message)}`;
}

export function mailtoHref(subject?: string, body?: string): string {
  const address = siteConfig.contact.email;

  if (!subject && !body) {
    return `mailto:${address}`;
  }

  const params: string[] = [];

  if (subject) {
    params.push(`subject=${encodeURIComponent(subject)}`);
  }

  if (body) {
    params.push(`body=${encodeURIComponent(body)}`);
  }

  return `mailto:${address}?${params.join("&")}`;
}
