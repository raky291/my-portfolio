import { navigation, siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-md">
          <p className="font-serif text-2xl">{siteConfig.owner.fullName}</p>
          <p className="mt-2 text-mist">
            {siteConfig.owner.discipline} y {siteConfig.owner.practice.toLowerCase()}.
          </p>
        </div>
        <nav aria-label="Enlaces del pie">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-sm font-semibold text-paper hover:text-mist">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-6xl px-5 py-4 text-sm text-mist sm:px-8">
          © {siteConfig.copyrightYear} {siteConfig.owner.fullName}. Páginas web para negocios locales.
        </p>
      </div>
    </footer>
  );
}
