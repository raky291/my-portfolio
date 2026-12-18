"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button, ButtonLink } from "@/components/buttons";
import { mailtoHref, whatsappHref } from "@/config/site";
import {
  buildInquiryMessage,
  businessTypeLabel,
  businessTypes,
  contactFieldOrder,
  inquirySubject,
  validateContactDraft,
  type ContactDraft,
  type ContactErrors,
  type ContactField,
} from "@/lib/contact-form";

const emptyDraft: ContactDraft = {
  name: "",
  businessType: "",
  contact: "",
  message: "",
};

export function ContactForm() {
  const baseId = useId();
  const confirmationRef = useRef<HTMLHeadingElement>(null);
  const [draft, setDraft] = useState<ContactDraft>(emptyDraft);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [ready, setReady] = useState(false);

  const fieldIds: Record<ContactField, string> = {
    name: `${baseId}-name`,
    businessType: `${baseId}-business`,
    contact: `${baseId}-contact`,
    message: `${baseId}-message`,
  };

  useEffect(() => {
    if (ready) {
      confirmationRef.current?.focus();
    }
  }, [ready]);

  function updateField(field: ContactField, value: string) {
    setDraft((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) {
        return current;
      }

      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContactDraft(draft);
    setErrors(nextErrors);

    const firstInvalid = contactFieldOrder.find((field) => nextErrors[field]);

    if (firstInvalid) {
      document.getElementById(fieldIds[firstInvalid])?.focus();
      return;
    }

    setReady(true);
  }

  if (ready) {
    const message = buildInquiryMessage(draft);

    return (
      <div className="border border-line bg-paper-raised p-6 sm:p-8">
        <h3 ref={confirmationRef} tabIndex={-1} className="text-3xl outline-none">
          Tu mensaje está listo
        </h3>
        <p className="mt-3 leading-relaxed text-ink-soft">
          Revísalo y envíalo por WhatsApp o por correo. Así me llega directo y te puedo responder.
        </p>

        <dl className="mt-6 space-y-4 border-y border-line py-5 text-sm">
          <div>
            <dt className="font-semibold">Nombre</dt>
            <dd className="mt-1 text-ink-soft">{draft.name.trim()}</dd>
          </div>
          <div>
            <dt className="font-semibold">Tipo de negocio</dt>
            <dd className="mt-1 text-ink-soft">{businessTypeLabel(draft.businessType)}</dd>
          </div>
          <div>
            <dt className="font-semibold">WhatsApp o correo</dt>
            <dd className="mt-1 text-ink-soft">{draft.contact.trim()}</dd>
          </div>
          <div>
            <dt className="font-semibold">Mensaje</dt>
            <dd className="mt-1 whitespace-pre-wrap text-ink-soft">{draft.message.trim()}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink
            href={whatsappHref(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            Enviar por WhatsApp
          </ButtonLink>
          <ButtonLink
            href={mailtoHref(inquirySubject, message)}
            tone="secondary"
            className="w-full sm:w-auto"
          >
            Enviar por correo
          </ButtonLink>
          <Button tone="secondary" className="w-full sm:w-auto" onClick={() => setReady(false)}>
            Volver a editar
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="border border-line bg-paper-raised p-6 sm:p-8">
      <h3 className="text-2xl">Cuéntame qué necesitas</h3>
      <p className="mt-2 text-ink-soft">
        Todos los campos son necesarios. Al terminar, dejas el texto listo para enviarlo por WhatsApp o por correo.
      </p>

      <div className="mt-6 grid gap-5">
        <Field
          id={fieldIds.name}
          label="Nombre"
          error={errors.name}
        >
          <input
            id={fieldIds.name}
            name="name"
            type="text"
            autoComplete="name"
            value={draft.name}
            placeholder="Tu nombre"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${fieldIds.name}-error` : undefined}
            onChange={(event) => updateField("name", event.target.value)}
            className={controlClass(Boolean(errors.name))}
          />
        </Field>

        <Field id={fieldIds.businessType} label="Tipo de negocio" error={errors.businessType}>
          <div className="relative">
            <select
              id={fieldIds.businessType}
              name="businessType"
              value={draft.businessType}
              aria-invalid={Boolean(errors.businessType)}
              aria-describedby={errors.businessType ? `${fieldIds.businessType}-error` : undefined}
              onChange={(event) => updateField("businessType", event.target.value)}
              className={`${controlClass(Boolean(errors.businessType))} appearance-none pr-10`}
            >
              <option value="">Elige una opción</option>
              {businessTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
            <Chevron />
          </div>
        </Field>

        <Field id={fieldIds.contact} label="WhatsApp o correo" error={errors.contact}>
          <input
            id={fieldIds.contact}
            name="contact"
            type="text"
            autoComplete="on"
            inputMode="text"
            value={draft.contact}
            placeholder="55 1234 5678 o tunegocio@correo.com"
            aria-invalid={Boolean(errors.contact)}
            aria-describedby={errors.contact ? `${fieldIds.contact}-error` : undefined}
            onChange={(event) => updateField("contact", event.target.value)}
            className={controlClass(Boolean(errors.contact))}
          />
        </Field>

        <Field id={fieldIds.message} label="Mensaje" error={errors.message}>
          <textarea
            id={fieldIds.message}
            name="message"
            rows={5}
            value={draft.message}
            placeholder="Por ejemplo: tengo una clínica dental y quiero que mis pacientes agenden desde el celular."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${fieldIds.message}-error` : undefined}
            onChange={(event) => updateField("message", event.target.value)}
            className={controlClass(Boolean(errors.message))}
          />
        </Field>
      </div>

      <Button type="submit" className="mt-6 w-full sm:w-auto">
        Preparar mensaje
      </Button>
    </form>
  );
}

function controlClass(invalid: boolean): string {
  return `w-full border bg-paper px-3 py-3 text-base text-ink placeholder:text-muted ${
    invalid ? "border-clay" : "border-line"
  }`;
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-clay">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Chevron() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-ink"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M5 8l5 5 5-5" />
    </svg>
  );
}
