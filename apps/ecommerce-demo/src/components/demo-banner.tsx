import { portfolioUrl } from "@/lib/links";

const label = "Demo interactivo · Portafolio de Alejandro López";

export function DemoBanner() {
  return (
    <div className="on-espresso bg-terracotta-deep text-cream">
      <div className="mx-auto flex h-9 max-w-6xl items-center justify-center px-4">
        {portfolioUrl ? (
          <a
            href={portfolioUrl}
            className="truncate text-xs font-medium underline decoration-cream/40 underline-offset-4 hover:decoration-cream sm:text-sm"
          >
            {label}
            <span aria-hidden="true"> →</span>
          </a>
        ) : (
          <p className="truncate text-xs font-medium sm:text-sm">{label}</p>
        )}
      </div>
    </div>
  );
}
