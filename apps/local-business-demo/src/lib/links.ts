import { clinic } from "@/content/clinic";

export function readPublicUrl(value: string | undefined): string | null {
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

export const portfolioUrl = readPublicUrl(process.env.NEXT_PUBLIC_PORTFOLIO_URL);

export function whatsappHref(message?: string): string {
  const base = `https://wa.me/${clinic.whatsappE164}`;

  if (!message) {
    return base;
  }

  return `${base}?text=${encodeURIComponent(message)}`;
}

export function mapsHref(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.mapsQuery)}`;
}
