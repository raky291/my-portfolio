import { clinic } from "@/content/clinic";

const portfolioDevUrl = "http://localhost:3000";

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

/**
 * In development, an unset portfolio URL links the demo banner to the local
 * portfolio. In production, a missing, blank, or non-http(s) value leaves the
 * banner visible and unlinked. An invalid value never falls back to localhost.
 */
export const portfolioUrl = resolvePortfolioUrl(process.env.NEXT_PUBLIC_PORTFOLIO_URL);

function resolvePortfolioUrl(value: string | undefined): string | null {
  const configured = readPublicUrl(value);

  if (configured) {
    return configured;
  }

  if (value?.trim()) {
    return null;
  }

  if (process.env.NODE_ENV === "development") {
    return readPublicUrl(portfolioDevUrl);
  }

  return null;
}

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
