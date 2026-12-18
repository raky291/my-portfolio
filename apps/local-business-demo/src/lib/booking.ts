export type BookingDraft = {
  serviceId: string;
  specialistId: string;
  date: string;
  time: string;
  fullName: string;
  phone: string;
  email: string;
  notes: string;
};

export type PatientField = "fullName" | "phone" | "email" | "notes";

export type PatientErrors = Partial<Record<PatientField, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const codeAlphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function createDraft(serviceId = ""): BookingDraft {
  return {
    serviceId,
    specialistId: "",
    date: "",
    time: "",
    fullName: "",
    phone: "",
    email: "",
    notes: "",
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

export function validatePatient(
  draft: Pick<BookingDraft, "fullName" | "phone" | "email" | "notes">,
): PatientErrors {
  const errors: PatientErrors = {};
  const name = draft.fullName.trim().replace(/\s+/g, " ");
  const words = name.split(" ").filter(Boolean);
  const nameIsValid =
    name.length <= 80 &&
    words.length >= 2 &&
    words.every((word) => word.length >= 2 && /\p{L}/u.test(word));

  if (!nameIsValid) {
    errors.fullName = "Escribe tu nombre y apellido.";
  }

  if (!isMexicanPhone(draft.phone)) {
    errors.phone = "Escribe un WhatsApp o teléfono de 10 dígitos.";
  }

  const email = draft.email.trim();
  if (email && !emailPattern.test(email)) {
    errors.email = "Revisa el correo o déjalo vacío.";
  }

  if (draft.notes.trim().length > 400) {
    errors.notes = "Las notas pueden tener hasta 400 caracteres.";
  }

  return errors;
}

export function hasPatientErrors(errors: PatientErrors): boolean {
  return Object.values(errors).some(Boolean);
}

export function createBookingCode(): string {
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  const suffix = Array.from(bytes, (byte) => codeAlphabet[byte % codeAlphabet.length]).join("");
  return `SC-${suffix}`;
}

export function buildConfirmationMessage(details: {
  clinicName: string;
  fullName: string;
  code: string;
  serviceName: string;
  specialistName: string;
  whenLabel: string;
  priceLabel: string;
  notes: string;
}): string {
  const lines = [
    `Hola, soy ${details.fullName.trim()}. Acabo de agendar una cita en ${details.clinicName}.`,
    "",
    `Código: ${details.code}`,
    `Servicio: ${details.serviceName}`,
    `Especialista: ${details.specialistName}`,
    `Fecha y hora: ${details.whenLabel}`,
    `Precio estimado: ${details.priceLabel}`,
  ];

  const notes = details.notes.trim();
  if (notes) {
    lines.push("", `Notas: ${notes}`);
  }

  lines.push("", "¿Me confirman que quedó registrada, por favor?");
  return lines.join("\n");
}
