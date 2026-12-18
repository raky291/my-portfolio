import { ButtonLink } from "@/components/buttons";
import { ProjectPreviewArt } from "@/components/project-previews";
import { demoUrls } from "@/config/site";
import { projects, projectsIntro } from "@/content/home";

export function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <h2 id="projects-title" className="text-4xl text-paper sm:text-5xl">
            Proyectos
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-mist">{projectsIntro}</p>
        </div>

        <div className="mt-12 grid gap-8">
          {projects.map((project, index) => {
            const href = demoUrls[project.demoKey];
            const reverse = index % 2 === 1;

            return (
              <article key={project.title} className="grid bg-paper text-ink lg:grid-cols-2">
                <div className={reverse ? "lg:order-2" : undefined}>
                  <ProjectPreviewArt kind={project.preview} />
                </div>
                <div className="flex flex-col p-6 sm:p-8 lg:p-10">
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="text-sm font-semibold text-clay">{project.kicker}</p>
                    <DemoStatus href={href} />
                  </div>
                  <h3 className="mt-3 text-3xl">{project.title}</h3>
                  <p className="mt-3 text-lg text-ink-soft">{project.summary}</p>

                  <dl className="mt-6 space-y-5">
                    <div>
                      <dt className="text-sm font-semibold">El problema</dt>
                      <dd className="mt-1 leading-relaxed text-ink-soft">{project.problem}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-semibold">Qué incluye</dt>
                      <dd>
                        <ul className="mt-2 space-y-2">
                          {project.features.map((feature) => (
                            <li key={feature} className="flex gap-3 text-ink-soft">
                              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-clay" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm font-semibold">Con qué está hecho</dt>
                      <dd className="mt-1 text-ink-soft">{project.stack}</dd>
                    </div>
                  </dl>

                  <p className="mt-6 text-ink-soft">{href ? project.liveNote : project.pendingNote}</p>

                  {href ? (
                    <div className="mt-6">
                      <ButtonLink href={href} target="_blank" rel="noopener noreferrer">
                        Ver demo en vivo
                      </ButtonLink>
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function DemoStatus({ href }: { href: string | null }) {
  if (!href) {
    return (
      <span className="border border-line px-2.5 py-1 text-xs font-semibold tracking-wide text-muted">
        Demo en construcción
      </span>
    );
  }

  return (
    <span className="border border-clay px-2.5 py-1 text-xs font-semibold tracking-wide text-clay">
      Demo lista
    </span>
  );
}
