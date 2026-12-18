import { shop } from "@/content/shop";
import { whatsappHref } from "@/lib/links";

export function ContactSection() {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="bg-cream-deep">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold tracking-[0.22em] text-cocoa uppercase">La tostadora</p>
          <h2 id="contacto-title" className="mt-2 text-4xl sm:text-5xl">
            Pasa por Roma Norte.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-husk">
            El mostrador huele a tueste del día. Si vienes por un café, también puedes llevarte la bolsa.
            El teléfono y el correo de esta página son ficticios.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappHref("Hola, quiero preguntar por el café de Monte Alba. Escribo desde la demo.")}
              className="inline-flex min-h-12 items-center justify-center bg-espresso px-5 text-sm font-semibold text-cream"
            >
              Escribir por WhatsApp
            </a>
            <a
              href={`mailto:${shop.email}`}
              className="inline-flex min-h-12 items-center justify-center border border-espresso px-5 text-sm font-semibold"
            >
              {shop.email}
            </a>
          </div>
        </div>

        <div className="border border-espresso/15 bg-parchment p-5 sm:p-6">
          <address className="text-sm leading-relaxed not-italic">
            <span className="block font-serif text-2xl text-ink">{shop.name}</span>
            {shop.addressLines.map((line) => (
              <span key={line} className="mt-1 block">
                {line}
              </span>
            ))}
            <a href={shop.phoneHref} className="mt-3 block font-semibold">
              {shop.phoneDisplay}
            </a>
          </address>
          <ul className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
            {shop.hours.map((row) => (
              <li key={row.id} className="flex justify-between gap-4">
                <span>{row.days}</span>
                <span className="font-semibold">{row.hours}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
