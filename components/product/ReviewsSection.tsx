import { MessageSquareText } from "lucide-react";
import { StarRating } from "@/components/ui/StarRating";

interface ReviewsSectionProps {
  rating?: number | null;
  reviewCount?: number | null;
}

/**
 * Shows the product's real rating summary from the CMS. Individual review
 * text isn't stored in TumiraCMS yet, so nothing is invented here: the old
 * placeholder reviews and star distribution were removed because fake social
 * proof undermines trust (and can breach consumer-protection rules).
 */
export default function ReviewsSection({ rating, reviewCount }: ReviewsSectionProps) {
  const hasRating = rating != null && rating > 0 && (reviewCount ?? 0) > 0;

  return (
    <section id="reviews-section" aria-labelledby="reviews-heading" className="scroll-mt-32">
      <h2 id="reviews-heading" className="font-display text-2xl font-bold text-ink">
        Customer reviews
      </h2>
      <div className="route-line mt-2 w-16 text-brand/40" aria-hidden />
      <div className="mt-5 flex flex-col gap-4 rounded-3xl border border-line bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        {hasRating ? (
          <div className="flex items-center gap-4">
            <p className="font-display text-5xl font-extrabold text-ink tabular">{rating!.toFixed(1)}</p>
            <div>
              <StarRating rating={rating!} size="lg" showCount={false} />
              <p className="mt-1 text-sm text-ink-muted">
                Based on <span className="tabular">{reviewCount!.toLocaleString()}</span> rating{reviewCount === 1 ? "" : "s"}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-tint text-brand">
              <MessageSquareText className="h-6 w-6" aria-hidden />
            </span>
            <div>
              <p className="font-semibold text-ink">No reviews yet</p>
              <p className="text-sm text-ink-muted">Reviews from verified buyers will appear here.</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
