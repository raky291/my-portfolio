import { StarIcon } from "@/components/icons";

export function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1 text-gold" aria-label={`${rating} de 5`}>
      {Array.from({ length: 5 }, (_, index) => (
        <StarIcon key={index} filled={index < rating} className="h-4 w-4" />
      ))}
    </div>
  );
}
