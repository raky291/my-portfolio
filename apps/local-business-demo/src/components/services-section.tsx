"use client";

import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/section-heading";
import { useServiceRequest } from "@/components/service-request";
import {
  categoryFilters,
  categoryLabels,
  services,
  type ServiceFilter,
} from "@/content/clinic";
import { cx } from "@/lib/class-names";
import { formatDuration, formatMxn } from "@/lib/format";

export function ServicesSection() {
  const [filter, setFilter] = useState<ServiceFilter>("all");
  const { serviceId, requestService } = useServiceRequest();
  const visible = useMemo(
    () => (filter === "all" ? services : services.filter((service) => service.category === filter)),
    [filter],
  );
  const filterLabel = categoryFilters.find((item) => item.id === filter)?.label ?? "Todos";

  return (
    <section id="servicios" tabIndex={-1} aria-labelledby="servicios-title" className="px-4 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Tratamientos"
          title="Servicios y precios"
          titleId="servicios-title"
          description="Precios en pesos mexicanos, dichos antes de empezar. Filtra por lo que necesitas o reserva directo el servicio."
        />

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Filtrar por categoría" className="flex flex-wrap gap-2">
            {categoryFilters.map((item) => {
              const selected = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(item.id)}
                  className={cx(
                    "min-h-11 rounded-full px-4 text-sm font-semibold",
                    selected ? "bg-teal text-white" : "border border-line bg-card text-ink-soft hover:border-teal",
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <p aria-live="polite" className="text-sm text-muted">
            {filter === "all"
              ? `${visible.length} servicios`
              : `${visible.length} servicios de ${filterLabel.toLowerCase()}`}
          </p>
        </div>

        <ul className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((service) => {
            const selected = serviceId === service.id;
            return (
              <li key={service.id}>
                <article
                  className={cx(
                    "flex h-full flex-col rounded-3xl border bg-card p-5 shadow-[0_18px_40px_-32px_rgba(18,49,44,0.7)]",
                    selected ? "border-teal ring-2 ring-teal" : "border-line",
                  )}
                >
                  <p className="text-xs font-semibold tracking-[0.14em] text-teal uppercase">
                    {categoryLabels[service.category]}
                  </p>
                  <h3 className="mt-2 text-2xl text-ink">{service.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{service.summary}</p>
                  <div className="mt-5 flex items-end justify-between gap-3">
                    <p>
                      <span className="font-display text-2xl text-teal">{formatMxn(service.priceMxn)}</span>
                      {service.priceSuffix ? (
                        <span className="mt-1 block text-sm text-muted">{service.priceSuffix}</span>
                      ) : null}
                    </p>
                    <p className="text-sm font-medium text-muted">{formatDuration(service.durationMinutes)}</p>
                  </div>
                  {selected ? (
                    <p className="mt-4 text-sm font-semibold text-teal-deep">Listo para agendar</p>
                  ) : null}
                  <a
                    href="#agendar"
                    aria-label={`Reservar ${service.name}`}
                    onClick={() => requestService(service.id)}
                    className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-coral px-4 text-sm font-semibold text-white hover:bg-coral-deep"
                  >
                    Reservar este servicio
                  </a>
                </article>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-sm leading-relaxed text-muted">
          Los precios son estimados y se confirman en la consulta. Si hace falta un estudio extra, te lo decimos antes de hacerlo.
        </p>
      </div>
    </section>
  );
}
