"use client";

import { useMemo, useState } from "react";
import { ReviewCard, type Review } from "@/components/ReviewCard";
import { cn } from "@/lib/cn";

const chips = [
  "All",
  "Tradies",
  "Local Services",
  "Professional Services",
  "Ecommerce",
] as const;

type Chip = (typeof chips)[number];

export function ReviewsExplorer({
  reviews,
}: {
  reviews: Array<Review & { category: string }>;
}) {
  const [chip, setChip] = useState<Chip>("All");

  const filtered = useMemo(() => {
    if (chip === "All") return reviews;
    return reviews.filter((r) => r.category === chip);
  }, [chip, reviews]);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {chips.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setChip(c)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold ring-1 transition",
              chip === c
                ? "bg-charcoal text-white ring-charcoal"
                : "bg-white text-charcoal/70 ring-border hover:bg-surface",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {filtered.map((r) => (
          <ReviewCard
            key={`${r.name}-${r.business}`}
            review={r}
            placeholder
          />
        ))}
      </div>
    </div>
  );
}
