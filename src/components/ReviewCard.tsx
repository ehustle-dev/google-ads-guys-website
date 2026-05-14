import { Quote } from "lucide-react";
import { cn } from "@/lib/cn";

export type Review = {
  name: string;
  business: string;
  industry: string;
  quote: string;
  rating: number;
};

type Props = {
  review: Review;
  className?: string;
  placeholder?: boolean;
};

export function ReviewCard({ review, className, placeholder }: Props) {
  return (
    <figure
      className={cn(
        "relative h-full overflow-hidden rounded-3xl border border-border bg-white p-7 shadow-card",
        className,
      )}
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gblue/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-ggreen/10 blur-3xl" />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-charcoal text-white ring-1 ring-charcoal/10">
            <Quote className="h-5 w-5" aria-hidden />
          </div>
          {placeholder ? (
            <span className="rounded-full bg-surface px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-charcoal/60 ring-1 ring-border">
              Placeholder
            </span>
          ) : null}
        </div>

        <blockquote className="mt-5 text-sm leading-relaxed text-charcoal/80">
          “{review.quote}”
        </blockquote>

        <figcaption className="mt-6 border-t border-border pt-6">
          <p className="text-sm font-semibold text-charcoal">{review.name}</p>
          <p className="mt-1 text-xs text-charcoal/60">
            {review.business} · {review.industry}
          </p>
          <p className="sr-only">{review.rating} out of 5 stars</p>
          <div className="mt-3 flex gap-1" aria-hidden>
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1.5 w-6 rounded-full",
                  i < review.rating ? "bg-gyellow" : "bg-surface-2",
                )}
              />
            ))}
          </div>
        </figcaption>
      </div>
    </figure>
  );
}
