import type { ProjectPreview } from "@/content/home";

type ProjectPreviewProps = {
  kind: ProjectPreview;
};

/**
 * Static sketches of the two planned demos. Colors here belong to those
 * fictional businesses, not to the portfolio palette.
 */
export function ProjectPreviewArt({ kind }: ProjectPreviewProps) {
  if (kind === "dental-clinic") {
    return <DentalClinicSketch />;
  }

  return <CafeSketch />;
}

function DentalClinicSketch() {
  const days = [
    { id: "mon", label: "L", selected: false },
    { id: "tue", label: "M", selected: false },
    { id: "wed", label: "M", selected: true },
    { id: "thu", label: "J", selected: false },
    { id: "fri", label: "V", selected: false },
    { id: "sat", label: "S", selected: false },
  ];

  return (
    <div aria-hidden="true" className="flex h-full min-h-72 flex-col bg-[#e5f1ee] p-4 text-[#143532] sm:p-6">
      <div className="flex items-center justify-between gap-3 bg-white/80 px-3 py-3">
        <div>
          <p className="font-serif text-base leading-none">Clínica del Parque</p>
          <p className="mt-1 text-xs text-[#3d6b66]">Odontología familiar</p>
        </div>
        <span className="bg-[#143532] px-2.5 py-1 text-xs font-semibold text-[#e5f1ee]">Agendar</span>
      </div>

      <div className="mt-4 grid grid-cols-6 gap-1.5 text-center text-xs">
        {days.map((day) => (
          <span
            key={day.id}
            className={
              day.selected
                ? "bg-[#143532] py-2 font-semibold text-[#e5f1ee]"
                : "bg-white/70 py-2 text-[#3d6b66]"
            }
          >
            {day.label}
          </span>
        ))}
      </div>

      <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
        <div className="bg-white/75 p-3">
          <p className="text-xs uppercase tracking-wide text-[#3d6b66]">Limpieza</p>
          <p className="mt-1 font-serif text-lg">40 min</p>
        </div>
        <div className="bg-[#143532] p-3 text-[#e5f1ee]">
          <p className="text-xs uppercase tracking-wide text-[#b7d4ce]">Valoración</p>
          <p className="mt-1 font-serif text-lg">Sin costo</p>
        </div>
      </div>
    </div>
  );
}

function CafeSketch() {
  const products = [
    { name: "Espresso de la casa", price: "$45" },
    { name: "V60 de Etiopía", price: "$70" },
    { name: "Bolsa molido, 340 g", price: "$220" },
  ];

  return (
    <div aria-hidden="true" className="flex h-full min-h-72 flex-col bg-[#f4e6d4] p-4 text-[#3a2418] sm:p-6">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7a5340]">Menú</p>
          <p className="mt-1 font-serif text-2xl leading-none">Café Ladera</p>
        </div>
        <span className="bg-[#3a2418] px-2.5 py-1 text-xs font-semibold text-[#f4e6d4]">Carrito · 2</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5 text-xs">
        <span className="bg-[#3a2418] px-2.5 py-1 font-semibold text-[#f4e6d4]">Todo</span>
        <span className="bg-white/60 px-2.5 py-1">En grano</span>
        <span className="bg-white/60 px-2.5 py-1">Molido</span>
      </div>

      <ul className="mt-4 space-y-2">
        {products.map((product) => (
          <li key={product.name} className="flex items-center justify-between bg-white/55 px-3 py-2 text-sm">
            <span>{product.name}</span>
            <span className="font-semibold">{product.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
