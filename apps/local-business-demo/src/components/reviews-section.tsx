import { SectionHeading } from "@/components/section-heading";
import { StarRating } from "@/components/star-rating";
import { clinic, reviews } from "@/content/clinic";

export function ReviewsSection() {
  return (
    <section id="resenas" tabIndex={-1} aria-labelledby="resenas-title" className="px-4 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Reseñas"
          title="Lo que dicen nuestros pacientes"
          titleId="resenas-title"
          description={`Personas de ${clinic.neighborhood} que ya pasaron por la silla y volvieron a sonreír. ${clinic.ratingScore} de promedio en ${clinic.ratingCount}.`}
        />
        <ul className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.id} className="flex flex-col rounded-3xl border border-line bg-card p-5">
              <StarRating rating={review.rating} />
              <p className="mt-4 flex-1 text-base leading-relaxed text-ink">“{review.quote}”</p>
              <div className="mt-5 flex items-center justify-between gap-3">
                <p className="font-semibold text-ink">{review.name}</p>
                <p className="rounded-full bg-peach px-3 py-1 text-xs font-semibold text-coral-deep">
                  {review.treatment}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
