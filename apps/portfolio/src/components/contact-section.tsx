import { ContactForm } from "@/components/contact-form";
import { mailtoHref, siteConfig, whatsappHref } from "@/config/site";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-sand">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <h2 id="contact-title" className="text-4xl sm:text-5xl">
            Contacto
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Cuéntame de tu negocio por WhatsApp, por correo o con el formulario. Te respondo con una propuesta clara, sin compromiso.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="grid content-start gap-4 lg:col-span-4">
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="block border border-line bg-paper-raised p-6 hover:border-ink"
            >
              <p className="text-sm font-semibold text-clay">WhatsApp</p>
              <p className="mt-2 font-serif text-2xl">Escríbeme directo</p>
              <p className="mt-2 text-ink-soft">El camino más rápido para platicar de tu negocio.</p>
              <p className="mt-4 font-semibold">{siteConfig.contact.whatsappDisplay}</p>
            </a>
            <a
              href={mailtoHref()}
              className="block border border-line bg-paper-raised p-6 hover:border-ink"
            >
              <p className="text-sm font-semibold text-clay">Correo</p>
              <p className="mt-2 font-serif text-2xl">Déjame un mensaje</p>
              <p className="mt-2 text-ink-soft">Si prefieres escribir con calma, este es el canal.</p>
              <p className="mt-4 font-semibold break-all">{siteConfig.contact.email}</p>
            </a>
          </div>

          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
