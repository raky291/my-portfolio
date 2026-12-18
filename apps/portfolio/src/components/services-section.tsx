import { services, servicesIntro } from "@/content/home";

export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <h2 id="services-title" className="text-4xl sm:text-5xl">
            Servicios
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">{servicesIntro}</p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="flex h-full flex-col border border-line bg-paper-raised p-6 sm:p-8"
            >
              <p className="font-serif text-3xl text-clay">{service.number}</p>
              <h3 className="mt-6 text-2xl leading-tight">{service.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{service.summary}</p>
              <ul className="mt-6 space-y-3 border-t border-line pt-6">
                {service.points.map((point) => (
                  <li key={point} className="flex gap-3 text-ink-soft">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-clay" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
