import { BrandMark } from "@/components/brand-mark";
import { navigation, shop } from "@/content/shop";

export function SiteFooter() {
  return (
    <footer className="on-espresso bg-espresso text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.3fr_0.7fr_0.7fr]">
        <div>
          <div className="flex items-center gap-3">
            <BrandMark className="h-10 w-10" />
            <p className="font-serif text-2xl italic">{shop.shortName}</p>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/75">
            Tostadora de especialidad en {shop.neighborhood}, {shop.city}. Lotes pequeños de Chiapas,
            Oaxaca y Veracruz.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-amber uppercase">Horario</p>
          <ul className="mt-3 space-y-2 text-sm">
            {shop.hours.map((row) => (
              <li key={row.id}>
                <span className="block text-cream/70">{row.days}</span>
                <span>{row.hours}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-amber uppercase">En la página</p>
          <ul className="mt-3 space-y-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-sm font-semibold text-cream hover:text-amber">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-sm leading-relaxed text-cream/70 sm:px-6">
          Tienda de demostración con datos ficticios, parte del portafolio de Alejandro López Almeida. Los
          productos, precios, envíos y pagos no son reales. Ningún pedido se cobra ni se entrega.
        </p>
      </div>
    </footer>
  );
}
