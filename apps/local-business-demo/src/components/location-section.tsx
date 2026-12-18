import { FaqList } from "@/components/faq-list";
import { ChatIcon, PinIcon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { clinic, faqs, openingHours, whatsappInfoMessage } from "@/content/clinic";
import { mapsHref, whatsappHref } from "@/lib/links";

export function LocationSection() {
  return (
    <section id="ubicacion" tabIndex={-1} aria-labelledby="ubicacion-title" className="px-4 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Visítanos"
          title="Ubicación, horarios y preguntas frecuentes"
          titleId="ubicacion-title"
          description="Estamos en la colonia Del Valle. Si tienes una duda antes de venir, escríbenos por WhatsApp y te orientamos."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-line bg-card p-6">
            <h3 className="text-2xl text-ink">Horarios</h3>
            <dl className="mt-4">
              {openingHours.map((row) => (
                <div key={row.id} className="flex items-baseline justify-between gap-4 border-b border-line py-3 last:border-b-0">
                  <dt className="font-semibold text-ink">{row.days}</dt>
                  <dd className="text-right text-sm text-ink-soft">{row.hours}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              El último horario de la tarde es a las 6:00 p.m. entre semana, para cerrar con calma a las 7:00 p.m.
            </p>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-line bg-card">
            <div className="relative min-h-40 bg-mint">
              <svg viewBox="0 0 360 160" className="h-40 w-full" aria-hidden="true">
                <path d="M0 78h360" stroke="#0f6e62" strokeOpacity="0.25" strokeWidth="8" />
                <path d="M168 0v160" stroke="#0f6e62" strokeOpacity="0.2" strokeWidth="8" />
                <path d="M40 118h280" stroke="#b33b22" strokeOpacity="0.25" strokeWidth="6" />
                <circle cx="168" cy="78" r="10" fill="#b33b22" />
                <circle cx="168" cy="78" r="18" fill="none" stroke="#b33b22" strokeOpacity="0.45" />
              </svg>
              <p className="absolute bottom-3 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-teal-deep">
                {clinic.neighborhood}
              </p>
            </div>
            <div className="p-6">
              <h3 className="flex items-center gap-2 text-2xl text-ink">
                <PinIcon className="h-6 w-6 text-coral" />
                Cómo llegar
              </h3>
              <address className="mt-3 text-sm leading-relaxed text-ink-soft not-italic">
                {clinic.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <p className="mt-3 text-sm leading-relaxed text-muted">{clinic.directions}</p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a
                  href={clinic.phoneHref}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-line px-4 text-sm font-semibold text-ink hover:border-teal"
                >
                  {clinic.phoneDisplay}
                </a>
                <a
                  href={mapsHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-teal px-4 text-sm font-semibold text-white hover:bg-teal-deep"
                >
                  Abrir en Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div>
            <h3 className="text-2xl text-ink">Preguntas frecuentes</h3>
            <div className="mt-4">
              <FaqList items={faqs} />
            </div>
          </div>
          <aside className="rounded-[2rem] bg-teal-deep p-6 text-foam">
            <ChatIcon className="h-8 w-8 text-mint" />
            <h3 className="mt-4 text-2xl text-white">¿Dudas antes de agendar?</h3>
            <p className="mt-3 text-sm leading-relaxed text-mint">
              Escríbenos por WhatsApp. Cuéntanos qué te duele o qué tratamiento buscas y te decimos el siguiente paso.
            </p>
            <a
              href={whatsappHref(whatsappInfoMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-teal-deep hover:bg-mint"
            >
              Escribir por WhatsApp
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
