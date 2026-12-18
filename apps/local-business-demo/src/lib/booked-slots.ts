export type BookedSlot = {
  date: string;
  time: string;
  code: string;
  serviceId: string;
  specialistId: string;
};

const STORAGE_KEY = "sonrisa-clara-booked-slots";
const EMPTY: BookedSlot[] = [];
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const timePattern = /^\d{2}:\d{2}$/;

let cachedRaw: string | null | undefined;
let cachedSlots: BookedSlot[] = EMPTY;
const listeners = new Set<() => void>();

function isBookedSlot(value: unknown): value is BookedSlot {
  if (!value || typeof value !== "object") {
    return false;
  }

  const slot = value as Record<string, unknown>;
  return (
    typeof slot.date === "string" &&
    datePattern.test(slot.date) &&
    typeof slot.time === "string" &&
    timePattern.test(slot.time) &&
    typeof slot.code === "string" &&
    typeof slot.serviceId === "string" &&
    typeof slot.specialistId === "string"
  );
}

function parseSlots(raw: string | null): BookedSlot[] {
  if (!raw) {
    return EMPTY;
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return EMPTY;
    }

    const slots = parsed.filter(isBookedSlot);
    return slots.length > 0 ? slots : EMPTY;
  } catch {
    return EMPTY;
  }
}

function readFromStorage(): BookedSlot[] {
  let raw: string | null;

  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return cachedSlots;
  }

  if (raw === cachedRaw) {
    return cachedSlots;
  }

  cachedRaw = raw;
  cachedSlots = parseSlots(raw);
  return cachedSlots;
}

export function subscribeBookedSlots(listener: () => void): () => void {
  listeners.add(listener);

  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY && event.key !== null) {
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

export function getBookedSlotsSnapshot(): BookedSlot[] {
  return readFromStorage();
}

export function getBookedSlotsServerSnapshot(): BookedSlot[] {
  return EMPTY;
}

/** Persists the slot only. Patient details stay in memory for the confirmation screen. */
export function saveBookedSlot(slot: BookedSlot): boolean {
  const next = [
    ...readFromStorage().filter((item) => item.date !== slot.date || item.time !== slot.time),
    slot,
  ];
  const raw = JSON.stringify(next);

  try {
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    return false;
  }

  cachedRaw = raw;
  cachedSlots = next;
  for (const listener of listeners) {
    listener();
  }

  return true;
}
