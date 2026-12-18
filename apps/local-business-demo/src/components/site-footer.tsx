import { ClinicMark } from "@/components/clinic-mark";
import { clinic, navigation, openingHours } from "@/content/clinic";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <ClinicMark className="h-10 w-10" />
            <p className="font-display text-xl text-ink">{clinic.name}</p>
          </div>
          <address className="mt-4 text-sm leading-relaxed text-ink-soft not-italic">
            {clinic.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <p className="mt-3 text-sm text-ink-soft">
            <a href={clinic.phoneHref} className="font-semibold text-teal-deep">
              {clinic.phoneDisplay}
            </a>
          </p>
        </div>
        <div>
          <p className="font-display text-lg text-ink">Horarios</p>
          <ul className="mt-3 space-y-3 text-sm text-ink-soft">
            {openingHours.map((row) => (
              <li key={row.id}>
                <p className="font-semibold text-ink">{row.days}</p>
                <p>{row.hours}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display text-lg text-ink">En el sitio</p>
          <ul className="mt-3 space-y-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-sm font-semibold text-teal-deep hover:text-teal">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-4 text-sm leading-relaxed text-muted sm:px-8">
          Sitio de demostración con datos ficticios, parte del portafolio de Alejandro López Almeida. La
          clínica, el equipo, los precios, las reseñas y el contacto no son reales.
        </p>
      </div>
    </footer>
  );
}
