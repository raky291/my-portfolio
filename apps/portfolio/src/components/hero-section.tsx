import { ButtonLink } from "@/components/buttons";
import { hero } from "@/content/home";

export function HeroSection() {
  return (
    <section className="border-b border-line" aria-labelledby="hero-title">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:items-end lg:py-24">
        <div className="lg:col-span-7">
          <p className="text-sm font-semibold tracking-wide text-clay">{hero.kicker}</p>
          <h1
            id="hero-title"
            className="mt-4 max-w-3xl text-[2.45rem] leading-[1.08] sm:text-5xl lg:text-[3.4rem]"
          >
            {hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{hero.lede}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#contact" className="w-full sm:w-auto">
              {hero.primaryCta}
            </ButtonLink>
            <ButtonLink href="#projects" tone="secondary" className="w-full sm:w-auto">
              {hero.secondaryCta}
            </ButtonLink>
          </div>
        </div>

        <aside className="border border-line bg-paper-raised p-6 sm:p-8 lg:col-span-5">
          <h2 className="text-2xl">{hero.outcomesTitle}</h2>
          <ol className="mt-6 divide-y divide-line">
            {hero.outcomes.map((outcome, index) => (
              <li key={outcome.title} className="py-4 first:pt-0 last:pb-0">
                <p className="text-sm font-semibold text-clay">0{index + 1}</p>
                <p className="mt-1 font-serif text-xl">{outcome.title}</p>
                <p className="mt-1 text-ink-soft">{outcome.body}</p>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
}
