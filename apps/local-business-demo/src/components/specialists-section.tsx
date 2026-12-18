import { SectionHeading } from "@/components/section-heading";
import { SpecialistPortrait } from "@/components/specialist-portrait";
import { specialists } from "@/content/clinic";

export function SpecialistsSection() {
  return (
    <section
      id="especialistas"
      tabIndex={-1}
      aria-labelledby="especialistas-title"
      className="px-4 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Especialistas"
          title="Nuestro equipo"
          titleId="especialistas-title"
          description="Tres dentistas que se toman el tiempo de explicar. Si no sabes con quién agendar, elige cualquiera disponible y te asignamos según el servicio."
        />
        <ul className="mt-10 grid gap-5 lg:grid-cols-3">
          {specialists.map((person) => (
            <li key={person.id} className="rounded-[2rem] border border-line bg-card p-6">
              <div className="h-28 w-28 overflow-hidden rounded-full border-4 border-foam bg-mint">
                <SpecialistPortrait id={person.portrait} />
              </div>
              <h3 className="mt-5 text-2xl text-ink">{person.name}</h3>
              <p className="mt-1 font-semibold text-teal">{person.specialty}</p>
              <p className="mt-2 text-sm text-muted">{person.credentials}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">{person.bio}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
