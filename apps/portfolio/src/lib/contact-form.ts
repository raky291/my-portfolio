export const businessTypes = [
  { value: "clinic", label: "Clínica o consultorio" },
  { value: "food", label: "Restaurante o cafetería" },
  { value: "studio", label: "Barbería o estudio" },
  { value: "shop", label: "Tienda o comercio" },
  { value: "other", label: "Otro" },
] as const;

export type BusinessType = (typeof businessTypes)[number]["value"];

export type ContactDraft = {
  name: string;
  businessType: string;
  contact: string;
  message: string;
};

export type ContactField = keyof ContactDraft;

export type ContactErrors = Partial<Record<ContactField, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const contactFieldOrder: readonly ContactField[] = [
  "name",
  "businessType",
  "contact",
  "message",
];

export function validateContactDraft(draft: ContactDraft): ContactErrors {
  const errors: ContactErrors = {};
  const name = draft.name.trim();

  if (name.length < 2 || name.length > 80 || !/\p{L}/u.test(name)) {
    errors.name = "Escribe tu nombre.";
  }

  if (!businessTypes.some((type) => type.value === draft.businessType)) {
    errors.businessType = "Elige el tipo de negocio.";
  }

  const contact = draft.contact.trim();
  const digits = contact.replace(/\D/g, "");
  const isEmail = emailPattern.test(contact);
  const isPhone = digits.length >= 10 && digits.length <= 15;

  if (!isEmail && !isPhone) {
    errors.contact = "Escribe un WhatsApp de 10 dígitos o un correo válido.";
  }

  const message = draft.message.trim();

  if (message.length < 20) {
    errors.message = "Cuéntame un poco más, con al menos una oración.";
  } else if (message.length > 1000) {
    errors.message = "El mensaje es muy largo. Resume la idea principal.";
  }

  return errors;
}

export function businessTypeLabel(value: string): string {
  return businessTypes.find((type) => type.value === value)?.label ?? value;
}

export function buildInquiryMessage(draft: ContactDraft): string {
  return [
    `Hola, soy ${draft.name.trim()}.`,
    `Tipo de negocio: ${businessTypeLabel(draft.businessType)}.`,
    `Contacto: ${draft.contact.trim()}.`,
    "",
    draft.message.trim(),
  ].join("\n");
}

export const inquirySubject = "Quiero una página para mi negocio";
