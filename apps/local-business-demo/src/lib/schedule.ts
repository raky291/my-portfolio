const CLINIC_TIME_ZONE = "America/Mexico_City";

const WEEKDAY_SLOTS = ["09:00", "10:00", "11:00", "12:00", "13:00", "16:00", "17:00", "18:00"] as const;
const SATURDAY_SLOTS = ["09:00", "10:00", "11:00", "12:00", "13:00"] as const;

const SAMPLE_HELD_PLAN = [
  { openIndex: 0, time: "16:00" },
  { openIndex: 0, time: "17:00" },
  { openIndex: 1, time: "10:00" },
  { openIndex: 2, time: "12:00" },
] as const;

export type ClinicDay = {
  iso: string;
  closed: boolean;
  weekdayShort: string;
  dayNumber: string;
  monthShort: string;
  longLabel: string;
};

export type HeldSlot = {
  date: string;
  time: string;
};

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

function isoParts(iso: string): { year: number; month: number; day: number } {
  const [year, month, day] = iso.split("-").map(Number);
  return { year, month, day };
}

function capitalizeEs(value: string): string {
  return value.charAt(0).toLocaleUpperCase("es-MX") + value.slice(1);
}

function zonedParts(date: Date): {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
} {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: CLINIC_TIME_ZONE,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(date);

  const map = Object.fromEntries(
    parts.filter((part) => part.type !== "literal").map((part) => [part.type, part.value]),
  );

  let hour = Number(map.hour);
  if (hour === 24) {
    hour = 0;
  }

  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day),
    hour,
    minute: Number(map.minute),
    second: Number(map.second),
  };
}

function offsetMinutes(date: Date): number {
  const parts = zonedParts(date);
  const asUtc = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second,
  );
  return Math.round((asUtc - date.getTime()) / 60000);
}

export function slotStart(iso: string, time: string): Date {
  const { year, month, day } = isoParts(iso);
  const [hour, minute] = time.split(":").map(Number);
  const guess = Date.UTC(year, month - 1, day, hour, minute, 0);
  const offset = offsetMinutes(new Date(guess));
  return new Date(guess - offset * 60 * 1000);
}

export function todayIsoInMexicoCity(now: Date): string {
  const parts = zonedParts(now);
  return `${parts.year}-${pad(parts.month)}-${pad(parts.day)}`;
}

export function addDays(iso: string, days: number): string {
  const { year, month, day } = isoParts(iso);
  const next = new Date(Date.UTC(year, month - 1, day + days));
  return `${next.getUTCFullYear()}-${pad(next.getUTCMonth() + 1)}-${pad(next.getUTCDate())}`;
}

export function weekdayIndex(iso: string): number {
  const { year, month, day } = isoParts(iso);
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

export function slotsForIso(iso: string): readonly string[] {
  const weekday = weekdayIndex(iso);
  if (weekday === 0) {
    return [];
  }
  if (weekday === 6) {
    return SATURDAY_SLOTS;
  }
  return WEEKDAY_SLOTS;
}

export function isSlotInPast(iso: string, time: string, now: Date): boolean {
  return slotStart(iso, time).getTime() <= now.getTime();
}

export function formatTimeLabel(time: string): string {
  const [hourPart, minutePart] = time.split(":");
  const hour = Number(hourPart);
  const minute = Number(minutePart);
  const suffix = hour >= 12 ? "p.m." : "a.m.";
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12}:${pad(minute)} ${suffix}`;
}

export function formatLongDate(iso: string): string {
  const formatted = new Intl.DateTimeFormat("es-MX", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: CLINIC_TIME_ZONE,
  }).format(slotStart(iso, "12:00"));

  return capitalizeEs(formatted);
}

function formatWeekdayShort(iso: string): string {
  const formatted = new Intl.DateTimeFormat("es-MX", {
    weekday: "short",
    timeZone: CLINIC_TIME_ZONE,
  }).format(slotStart(iso, "12:00"));

  return capitalizeEs(formatted.replace(/\./g, ""));
}

function formatMonthShort(iso: string): string {
  const formatted = new Intl.DateTimeFormat("es-MX", {
    month: "short",
    timeZone: CLINIC_TIME_ZONE,
  }).format(slotStart(iso, "12:00"));

  return formatted.replace(/\./g, "");
}

export function upcomingClinicDays(now: Date, count = 14): ClinicDay[] {
  const start = todayIsoInMexicoCity(now);

  return Array.from({ length: count }, (_, index) => {
    const iso = addDays(start, index);
    const { day } = isoParts(iso);

    return {
      iso,
      closed: weekdayIndex(iso) === 0,
      weekdayShort: formatWeekdayShort(iso),
      dayNumber: String(day),
      monthShort: formatMonthShort(iso),
      longLabel: formatLongDate(iso),
    };
  });
}

export function slotKey(date: string, time: string): string {
  return `${date}|${time}`;
}

/** Sample holds make the calendar look lived-in. They are not written to storage. */
export function sampleHeldSlots(now: Date): HeldSlot[] {
  const openDays = upcomingClinicDays(now).filter((day) => !day.closed);
  const held: HeldSlot[] = [];

  for (const item of SAMPLE_HELD_PLAN) {
    const day = openDays[item.openIndex];
    if (!day || !slotsForIso(day.iso).includes(item.time) || isSlotInPast(day.iso, item.time, now)) {
      continue;
    }
    held.push({ date: day.iso, time: item.time });
  }

  return held;
}

export function scheduleError(
  draft: { date: string; time: string },
  occupied: ReadonlySet<string>,
  now: Date,
): string | null {
  if (!draft.date) {
    return "Elige un día para tu cita.";
  }

  const day = upcomingClinicDays(now).find((item) => item.iso === draft.date);
  if (!day) {
    return "Ese día está fuera del calendario. Elige uno de los próximos 14 días.";
  }

  if (day.closed) {
    return "Los domingos no abrimos. Elige otro día.";
  }

  if (!draft.time) {
    return "Elige un horario disponible.";
  }

  if (!slotsForIso(draft.date).includes(draft.time)) {
    return "Ese horario no corresponde a este día.";
  }

  if (isSlotInPast(draft.date, draft.time, now)) {
    return "Ese horario ya pasó. Elige uno más tarde.";
  }

  if (occupied.has(slotKey(draft.date, draft.time))) {
    return "Ese horario ya está ocupado. Elige otro.";
  }

  return null;
}
