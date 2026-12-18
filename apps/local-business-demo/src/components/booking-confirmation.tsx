"use client";

import { useEffect, useRef, useState } from "react";
import { ClinicButton } from "@/components/clinic-button";
import { CheckIcon } from "@/components/icons";
import { clinic } from "@/content/clinic";

export type AppointmentSummary = {
  code: string;
  serviceName: string;
  specialistName: string;
  whenLabel: string;
  priceLabel: string;
  patientName: string;
  message: string;
  whatsappUrl: string;
};

export function BookingConfirmation({
  summary,
  onBookAnother,
}: {
  summary: AppointmentSummary;
  onBookAnother: () => void;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(summary.message);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  const rows = [
    { label: "Servicio", value: summary.serviceName },
    { label: "Especialista", value: summary.specialistName },
    { label: "Fecha y hora", value: summary.whenLabel },
    { label: "Precio estimado", value: summary.priceLabel },
    { label: "Paciente", value: summary.patientName },
  ];

  return (
    <div className="rounded-[2rem] border border-line bg-card p-5 shadow-[0_24px_50px_-36px_rgba(18,49,44,0.8)] sm:p-8">
      <div className="flex items-start gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-mint text-teal-deep">
          <CheckIcon className="h-6 w-6" />
        </span>
        <div>
          <p className="text-sm font-semibold text-teal">{clinic.shortName}</p>
          <h3 ref={headingRef} tabIndex={-1} className="mt-1 text-2xl text-ink sm:text-3xl">
            Listo, tu cita quedó apartada
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Guarda tu código. Si quieres, mándanos el resumen por WhatsApp y te confirmamos por ahí.
          </p>
        </div>
      </div>

      <p className="mt-6 text-sm font-semibold tracking-[0.14em] text-muted uppercase">Código de cita</p>
      <p className="mt-1 font-display text-3xl tracking-wide text-teal-deep">{summary.code}</p>

      <dl className="mt-6 divide-y divide-line rounded-2xl border border-dashed border-teal/40 bg-foam">
        {rows.map((row) => (
          <div key={row.label} className="grid gap-1 px-4 py-3 sm:grid-cols-[9rem_1fr] sm:items-baseline">
            <dt className="text-sm font-semibold text-muted">{row.label}</dt>
            <dd className="text-ink">{row.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6">
        <p className="text-sm font-semibold text-ink">Mensaje para WhatsApp</p>
        <pre className="mt-2 overflow-x-auto rounded-2xl bg-foam-deep p-4 text-sm leading-relaxed whitespace-pre-wrap text-ink-soft">
          {summary.message}
        </pre>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <ClinicButton type="button" onClick={copyMessage} className="w-full sm:w-auto">
          {copyState === "copied" ? "Mensaje copiado" : "Copiar mensaje de WhatsApp"}
        </ClinicButton>
        <a
          href={summary.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-teal/30 bg-white px-5 text-sm font-semibold text-teal-deep hover:border-teal hover:bg-mint sm:w-auto"
        >
          Abrir WhatsApp
        </a>
      </div>
      {copyState === "failed" ? (
        <p role="alert" className="mt-3 text-sm text-danger">
          No se pudo copiar solo. Selecciona el mensaje de arriba y cópialo.
        </p>
      ) : null}
      {copyState === "copied" ? (
        <p role="status" className="mt-3 text-sm font-medium text-teal-deep">
          Mensaje copiado. Ya puedes pegarlo en WhatsApp.
        </p>
      ) : null}

      <ClinicButton type="button" tone="quiet" onClick={onBookAnother} className="mt-4 px-0">
        Agendar otra cita
      </ClinicButton>
    </div>
  );
}
