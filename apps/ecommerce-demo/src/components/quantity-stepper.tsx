export function QuantityStepper({
  quantity,
  onChange,
  label,
  min = 1,
  max = 12,
}: {
  quantity: number;
  onChange: (quantity: number) => void;
  label: string;
  min?: number;
  max?: number;
}) {
  return (
    <div className="inline-flex border border-line bg-parchment">
      <button
        type="button"
        className="grid h-11 w-11 place-items-center text-lg text-ink hover:bg-cream-deep disabled:text-husk"
        aria-label={`Quitar uno de ${label}`}
        disabled={quantity <= min}
        onClick={() => onChange(quantity - 1)}
      >
        −
      </button>
      <span className="grid h-11 min-w-10 place-items-center text-sm font-semibold tabular-nums" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        className="grid h-11 w-11 place-items-center text-lg text-ink hover:bg-cream-deep disabled:text-husk"
        aria-label={`Agregar otro de ${label}`}
        disabled={quantity >= max}
        onClick={() => onChange(quantity + 1)}
      >
        +
      </button>
    </div>
  );
}
