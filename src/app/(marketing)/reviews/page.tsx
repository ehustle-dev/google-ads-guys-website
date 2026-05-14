import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/SectionHeading";
import { ReviewsExplorer } from "@/components/reviews/ReviewsExplorer";
import { placeholderReviews } from "@/lib/reviews";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "Placeholder client stories across tradies, local services, professional services, and ecommerce — swap in real reviews when ready.",
};

export default function ReviewsPage() {
  return (
    <>
      <section className="border-b border-border bg-gradient-to-b from-surface to-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <FadeIn>
            <SectionHeading
              eyebrow="Social proof"
              title="Reviews built for clarity — not hype"
              description="Filter by industry to see how we talk to different small-business realities. These are placeholders for now, but the layout is ready for real stories."
            />
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <FadeIn>
          <ReviewsExplorer reviews={placeholderReviews} />
        </FadeIn>
      </section>

      <CTASection
        title="Ready for weekly optimisation that respects your budget?"
        description="Start with a free ads review, or jump straight into the weekly management plan."
        primary={{ label: "Get Started", href: "/get-started" }}
        secondary={{ label: "Book A Free Ads Review", href: "/contact" }}
      />
    </>
  );
}
