import { processIntro, processSteps } from "@/content/home";

export function ProcessSection() {
  return (
    <section id="process" aria-labelledby="process-title">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-clay">Proceso</p>
          <h2 id="process-title" className="mt-3 text-4xl sm:text-5xl">
            Cómo trabajo
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">{processIntro}</p>
        </div>

        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <li key={step.number}>
              <p className="font-serif text-3xl text-clay">{step.number}</p>
              <h3 className="mt-4 text-2xl leading-tight">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
