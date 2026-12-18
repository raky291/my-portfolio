import {
  bagSizes,
  defaultGrind,
  defaultSize,
  grindOptions,
  productBySlug,
  type BagSizeId,
  type GrindId,
  type Product,
} from "@/content/shop";

/**
 * Cart lines persist in localStorage. The unit price is always read from the
 * catalog, so a stored line cannot invent its own price.
 */

export type CartLine = {
  lineId: string;
  slug: string;
  grind: GrindId | null;
  size: BagSizeId | null;
  quantity: number;
};

export const CART_STORAGE_KEY = "monte-alba-cart";
const MAX_QUANTITY = 12;
const EMPTY: CartLine[] = [];

const grindIds = new Set<string>(grindOptions.map((option) => option.id));
const sizeIds = new Set<string>(bagSizes.map((option) => option.id));

let cachedRaw: string | null | undefined;
let cachedLines: CartLine[] = EMPTY;
const listeners = new Set<() => void>();

export function lineIdFor(slug: string, grind: GrindId | null, size: BagSizeId | null): string {
  return `${slug}:${grind ?? "none"}:${size ?? "none"}`;
}

function isGrind(value: unknown): value is GrindId {
  return typeof value === "string" && grindIds.has(value);
}

function isSize(value: unknown): value is BagSizeId {
  return typeof value === "string" && sizeIds.has(value);
}

function parseLine(value: unknown): CartLine | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const raw = value as Record<string, unknown>;
  if (typeof raw.slug !== "string") {
    return null;
  }

  const product = productBySlug(raw.slug);
  if (!product) {
    return null;
  }

  const grind = product.grindOptions ? (isGrind(raw.grind) ? raw.grind : null) : null;
  const size = product.sizeOptions ? (isSize(raw.size) ? raw.size : null) : null;

  if (product.grindOptions && !grind) {
    return null;
  }

  if (product.sizeOptions && !size) {
    return null;
  }

  if (typeof raw.quantity !== "number" || !Number.isInteger(raw.quantity)) {
    return null;
  }

  const quantity = Math.min(MAX_QUANTITY, raw.quantity);
  if (quantity < 1) {
    return null;
  }

  return {
    lineId: lineIdFor(product.slug, grind, size),
    slug: product.slug,
    grind,
    size,
    quantity,
  };
}

function parseLines(raw: string | null): CartLine[] {
  if (!raw) {
    return EMPTY;
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return EMPTY;
    }

    const lines = parsed.flatMap((item) => {
      const line = parseLine(item);
      return line ? [line] : [];
    });

    return lines.length > 0 ? lines : EMPTY;
  } catch {
    return EMPTY;
  }
}

function readFromStorage(): CartLine[] {
  let raw: string | null;

  try {
    raw = window.localStorage.getItem(CART_STORAGE_KEY);
  } catch {
    return cachedLines;
  }

  if (raw === cachedRaw) {
    return cachedLines;
  }

  cachedRaw = raw;
  cachedLines = parseLines(raw);
  return cachedLines;
}

function write(lines: CartLine[]): boolean {
  const stored = lines.length > 0 ? lines : EMPTY;
  const raw = JSON.stringify(stored);

  try {
    window.localStorage.setItem(CART_STORAGE_KEY, raw);
  } catch {
    return false;
  }

  cachedRaw = raw;
  cachedLines = stored;
  for (const listener of listeners) {
    listener();
  }

  return true;
}

export function subscribeCart(listener: () => void): () => void {
  listeners.add(listener);

  const onStorage = (event: StorageEvent) => {
    if (event.key !== CART_STORAGE_KEY && event.key !== null) {
      return;
    }
    cachedRaw = undefined;
    listener();
  };

  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function getCartSnapshot(): CartLine[] {
  return readFromStorage();
}

export function getCartServerSnapshot(): CartLine[] {
  return EMPTY;
}

export function addToCart(input: {
  slug: string;
  grind: GrindId | null;
  size: BagSizeId | null;
  quantity?: number;
}): boolean {
  const product = productBySlug(input.slug);
  if (!product) {
    return false;
  }

  const grind = product.grindOptions ? input.grind : null;
  const size = product.sizeOptions ? input.size : null;

  if (product.grindOptions && !grind) {
    return false;
  }

  if (product.sizeOptions && !size) {
    return false;
  }

  const amount = input.quantity ?? 1;
  if (!Number.isInteger(amount) || amount < 1) {
    return false;
  }

  const lineId = lineIdFor(product.slug, grind, size);
  const current = readFromStorage();
  const existing = current.find((line) => line.lineId === lineId);
  const nextLine: CartLine = {
    lineId,
    slug: product.slug,
    grind,
    size,
    quantity: Math.min(MAX_QUANTITY, (existing?.quantity ?? 0) + amount),
  };
  const next = existing
    ? current.map((line) => (line.lineId === lineId ? nextLine : line))
    : [...current, nextLine];

  return write(next);
}

export function setLineQuantity(lineId: string, quantity: number): boolean {
  const current = readFromStorage();
  if (!Number.isInteger(quantity)) {
    return false;
  }

  if (quantity < 1) {
    return write(current.filter((line) => line.lineId !== lineId));
  }

  const next = current.map((line) =>
    line.lineId === lineId ? { ...line, quantity: Math.min(MAX_QUANTITY, quantity) } : line,
  );
  return write(next);
}

export function removeLine(lineId: string): boolean {
  return write(readFromStorage().filter((line) => line.lineId !== lineId));
}

export function clearCart(): boolean {
  return write([]);
}

export function quickAddProduct(product: Product): boolean {
  return addToCart({
    slug: product.slug,
    grind: defaultGrind(product),
    size: defaultSize(product),
    quantity: 1,
  });
}
