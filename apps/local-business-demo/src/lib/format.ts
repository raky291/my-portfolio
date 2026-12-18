export function formatMxn(amount: number): string {
  const formatted = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(amount);

  return `${formatted} MXN`;
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;

  if (remainder === 0) {
    return hours === 1 ? "1 hora" : `${hours} horas`;
  }

  return `${hours} h ${remainder} min`;
}

export function formatPrice(amount: number, suffix?: string): string {
  const base = formatMxn(amount);
  return suffix ? `${base} ${suffix}` : base;
}
