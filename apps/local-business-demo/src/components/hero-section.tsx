import { ClinicButtonLink } from "@/components/clinic-button";
import { ClockIcon, SparkIcon, StarIcon } from "@/components/icons";
import { clinic, trustHighlights } from "@/content/clinic";

const trustIcons = {
  hours: ClockIcon,
  rating: StarIcon,
  tech: SparkIcon,
} as const;

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="px-4 pt-10 pb-6 sm:px-8 sm:pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="inline-flex items-center rounded-full bg-mint px-3 py-1 text-sm font-semibold text-teal-deep">
            {clinic.neighborhood} · {clinic.city}
          </p>
          <h1
            id="hero-title"
            className="mt-5 max-w-xl text-4xl leading-[1.08] text-ink sm:text-5xl lg:text-[3.4rem]"
          >
            Cuida tu sonrisa sin dolor y con el precio por escrito.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
            Agenda en línea en menos de un minuto. En Sonrisa Clara te explicamos cada paso, hacemos
            pausas cuando las necesitas y no empezamos nada sin decirte cuánto cuesta.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ClinicButtonLink href="#agendar" className="w-full sm:w-auto">
              Agendar cita
            </ClinicButtonLink>
            <ClinicButtonLink href="#servicios" tone="secondary" className="w-full sm:w-auto">
              Ver servicios y precios
            </ClinicButtonLink>
          </div>
        </div>

        <div className="rounded-[2rem] bg-teal-deep p-6 text-foam shadow-[0_24px_60px_-36px_rgba(11,83,75,0.9)] sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-mint">Tu próxima visita</p>
              <p className="mt-1 font-display text-2xl text-white">Cita en línea en menos de 1 minuto</p>
            </div>
            <p className="shrink-0 rounded-2xl bg-white/15 px-3 py-2 text-right">
              <span className="block font-display text-lg leading-none text-white">{clinic.ratingScore}</span>
              <span className="mt-1 block text-xs text-mint">{clinic.ratingCount}</span>
            </p>
          </div>
          <svg viewBox="0 0 320 120" className="mt-6 w-full" aria-hidden="true">
            <path
              d="M28 48c28 46 236 46 264 0"
              fill="none"
              stroke="#d8f3ea"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <circle cx="108" cy="46" r="6" fill="#f7c7b8" />
            <circle cx="212" cy="46" r="6" fill="#f7c7b8" />
          </svg>
          <dl className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-white/10 p-4">
              <dt className="text-sm text-mint">Atención sin dolor</dt>
              <dd className="mt-1 font-display text-lg text-white">Anestesia con pausas</dd>
            </div>
            <div className="rounded-2xl bg-white/10 p-4">
              <dt className="text-sm text-mint">Precios claros</dt>
              <dd className="mt-1 font-display text-lg text-white">Te los decimos antes</dd>
            </div>
          </dl>
        </div>
      </div>

      <ul className="mx-auto mt-10 grid max-w-6xl gap-3 sm:grid-cols-3">
        {trustHighlights.map((item) => {
          const Icon = trustIcons[item.id];
          return (
            <li key={item.id} className="rounded-3xl border border-line bg-card p-5">
              <Icon className="h-6 w-6 text-teal" />
              <p className="mt-3 font-display text-lg text-ink">{item.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
