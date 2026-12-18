import { origins } from "@/content/shop";

export function OriginsSection() {
  return (
    <section id="origenes" aria-labelledby="origenes-title" className="bg-parchment">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="text-xs font-semibold tracking-[0.22em] text-cocoa uppercase">Finca a tostadora</p>
        <h2 id="origenes-title" className="mt-2 max-w-2xl text-4xl sm:text-5xl">
          Café mexicano, con nombre y apellido.
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-husk">
          Compramos lotes chicos a productores de Chiapas, Oaxaca y Veracruz. Cada bolsa dice de dónde
          viene, a qué altura creció y qué día salió del tostador en Roma Norte.
        </p>

        <ol className="mt-10 grid gap-px bg-line lg:grid-cols-3">
          {origins.map((origin, index) => (
            <li key={origin.id} className="bg-parchment p-5 sm:p-6">
              <p className="text-xs font-semibold tracking-[0.18em] text-terracotta-deep">0{index + 1}</p>
              <h3 className="mt-2 text-3xl">{origin.region}</h3>
              <p className="mt-1 text-sm text-husk">{origin.place}</p>
              <dl className="mt-5 space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-husk">Altura</dt>
                  <dd className="text-right font-semibold">{origin.altitude}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-husk">Proceso</dt>
                  <dd className="text-right font-semibold">{origin.process}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-husk">Cosecha</dt>
                  <dd className="text-right font-semibold">{origin.harvest}</dd>
                </div>
              </dl>
              <p className="mt-4 text-sm leading-relaxed">{origin.cup}</p>
            </li>
          ))}
        </ol>

        <aside className="on-espresso mt-8 bg-espresso px-5 py-6 text-cream sm:px-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-amber uppercase">Frescura</p>
          <p className="mt-2 max-w-3xl font-serif text-2xl leading-snug sm:text-3xl">
            Tostamos bajo pedido, en lotes de 8 kg, y enviamos el café dentro de las 48 horas.
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-cream/75">
            La fecha de tueste va impresa en la bolsa. Recomendamos tomarlo en las siguientes cuatro a
            seis semanas. Si pides grano entero, se conserva mejor que molido.
          </p>
        </aside>
      </div>
    </section>
  );
}
