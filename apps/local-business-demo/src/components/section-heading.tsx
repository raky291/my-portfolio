export function SectionHeading({
  eyebrow,
  title,
  titleId,
  description,
}: {
  eyebrow: string;
  title: string;
  titleId: string;
  description: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold text-teal">{eyebrow}</p>
      <h2
        id={titleId}
        tabIndex={-1}
        className="mt-2 text-3xl tracking-tight text-ink sm:text-4xl"
      >
        {title}
      </h2>
      <p className="mt-3 text-base leading-relaxed text-ink-soft sm:text-lg">{description}</p>
    </div>
  );
}
