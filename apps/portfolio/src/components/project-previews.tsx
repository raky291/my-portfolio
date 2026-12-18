import type { ProjectPreview } from "@/content/home";

type ProjectPreviewProps = {
  kind: ProjectPreview;
};

/**
 * Static sketches of the two demos. Colors here belong to those fictional
 * businesses, not to the portfolio palette.
 */
export function ProjectPreviewArt({ kind }: ProjectPreviewProps) {
  if (kind === "dental-clinic") {
    return <DentalClinicSketch />;
  }

  return <RoasterySketch />;
}

function DentalClinicSketch() {
  const filters = [
    { id: "all", label: "Todos", selected: true },
    { id: "prevention", label: "Prevención", selected: false },
    { id: "cosmetic", label: "Estética", selected: false },
  ];
  const slots = [
    { id: "ten", label: "10:00", state: "open" },
    { id: "eleven", label: "11:00", state: "taken" },
    { id: "noon", label: "12:00", state: "selected" },
  ] as const;

  return (
    <div aria-hidden="true" className="flex h-full min-h-72 flex-col bg-[#e5f1ee] p-4 text-[#143532] sm:p-6">
      <div className="flex items-center justify-between gap-3 bg-white/80 px-3 py-3">
        <div className="min-w-0">
          <p className="truncate font-serif text-base leading-none">Sonrisa Clara</p>
          <p className="mt-1 text-xs text-[#3d6b66]">Del Valle · cita en línea</p>
        </div>
        <span className="shrink-0 bg-[#143532] px-2.5 py-1 text-xs font-semibold text-[#e5f1ee]">Agendar</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5 text-xs">
        {filters.map((filter) => (
          <span
            key={filter.id}
            className={
              filter.selected
                ? "bg-[#143532] px-2.5 py-1 font-semibold text-[#e5f1ee]"
                : "bg-white/70 px-2.5 py-1 text-[#3d6b66]"
            }
          >
            {filter.label}
          </span>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-1.5 text-center text-xs">
        {slots.map((slot) => (
          <span
            key={slot.id}
            className={
              slot.state === "selected"
                ? "bg-[#143532] py-2 font-semibold text-[#e5f1ee]"
                : slot.state === "taken"
                  ? "bg-white/40 py-2 text-[#3d6b66] line-through"
                  : "bg-white/70 py-2 text-[#3d6b66]"
            }
          >
            {slot.label}
          </span>
        ))}
      </div>

      <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
        <div className="bg-white/75 p-3">
          <p className="text-xs uppercase tracking-wide text-[#3d6b66]">Limpieza</p>
          <p className="mt-1 font-serif text-lg">50 min</p>
        </div>
        <div className="bg-[#143532] p-3 text-[#e5f1ee]">
          <p className="text-xs uppercase tracking-wide text-[#b7d4ce]">Valoración</p>
          <p className="mt-1 font-serif text-lg">$550</p>
        </div>
      </div>
    </div>
  );
}

function RoasterySketch() {
  const products = [
    { name: "Chiapas Montebello", price: "$289" },
    { name: "Oaxaca Pluma Hidalgo", price: "$329" },
    { name: "Kit degustación", price: "$549" },
  ];

  return (
    <div aria-hidden="true" className="flex h-full min-h-72 flex-col bg-[#f4e6d4] p-4 text-[#3a2418] sm:p-6">
      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7a5340]">Catálogo</p>
          <p className="mt-1 truncate font-serif text-2xl leading-none">Monte Alba</p>
        </div>
        <span className="shrink-0 bg-[#3a2418] px-2.5 py-1 text-xs font-semibold text-[#f4e6d4]">Carrito · 2</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5 text-xs">
        <span className="bg-[#3a2418] px-2.5 py-1 font-semibold text-[#f4e6d4]">Todo</span>
        <span className="bg-white/60 px-2.5 py-1">Café en grano</span>
        <span className="bg-white/60 px-2.5 py-1">Tueste claro</span>
      </div>

      <ul className="mt-4 space-y-2">
        {products.map((product) => (
          <li key={product.name} className="flex items-center justify-between gap-3 bg-white/55 px-3 py-2 text-sm">
            <span className="min-w-0 truncate">{product.name}</span>
            <span className="shrink-0 font-semibold">{product.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
