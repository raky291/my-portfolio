import { ProductArt } from "@/components/product-art";
import { RoastLink } from "@/components/roast-button";
import { FREE_SHIPPING_AT } from "@/content/shop";
import { formatMxn } from "@/lib/format";

const lot = [
  { art: "bag-chiapas" as const, name: "Chiapas", roast: "Tueste claro" },
  { art: "bag-oaxaca" as const, name: "Oaxaca", roast: "Tueste medio" },
  { art: "bag-veracruz" as const, name: "Veracruz", roast: "Tueste medio" },
];

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="on-espresso bg-espresso text-cream">
      <div className="mx-auto grid max-w-6xl items-end gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
        <div>
          <p className="text-xs font-semibold tracking-[0.24em] text-amber uppercase">
            Tostadora de especialidad · Ciudad de México
          </p>
          <h1 id="hero-title" className="mt-4 max-w-xl text-5xl leading-[0.95] text-cream sm:text-6xl lg:text-7xl">
            Café de origen,{" "}
            <span className="italic text-amber">tostado esta semana.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-cream/80">
            Chiapas, Oaxaca y Veracruz, en lotes pequeños que salen de Roma Norte. Entrega el mismo día en
            la ciudad y envío a todo México.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <RoastLink href="#catalogo" tone="stamp">
              Explorar el catálogo
            </RoastLink>
            <a href="#origenes" className="text-sm font-semibold text-cream underline decoration-amber underline-offset-4">
              Conocer los orígenes
            </a>
          </div>
        </div>

        <div className="bg-roast p-4 sm:p-6">
          <p className="text-[0.68rem] font-semibold tracking-[0.22em] text-amber uppercase">Lote de la semana</p>
          <ul className="mt-4 grid grid-cols-3 gap-3">
            {lot.map((item) => (
              <li key={item.art}>
                <div className="aspect-[3/4] overflow-hidden bg-cream">
                  <ProductArt art={item.art} />
                </div>
                <p className="mt-2 font-serif text-lg leading-tight">{item.name}</p>
                <p className="text-xs text-cream/70">{item.roast}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <dl className="mx-auto grid max-w-6xl gap-px bg-cream/10 sm:grid-cols-3">
          <div className="bg-espresso px-4 py-5 sm:px-6">
            <dt className="text-xs font-semibold tracking-[0.16em] text-amber uppercase">Orígenes</dt>
            <dd className="mt-1 font-serif text-2xl">Tres estados</dd>
          </div>
          <div className="bg-espresso px-4 py-5 sm:px-6">
            <dt className="text-xs font-semibold tracking-[0.16em] text-amber uppercase">Tueste</dt>
            <dd className="mt-1 font-serif text-2xl">Lotes de 8 kg</dd>
          </div>
          <div className="bg-espresso px-4 py-5 sm:px-6">
            <dt className="text-xs font-semibold tracking-[0.16em] text-amber uppercase">Envío</dt>
            <dd className="mt-1 font-serif text-2xl">Gratis desde {formatMxn(FREE_SHIPPING_AT)}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
