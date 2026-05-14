import type { Metadata } from "next";
import {
  BadgeDollarSign,
  BarChart3,
  Layers,
  LineChart,
  Target,
  Users,
} from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Why Choose Us",
  description:
    "Affordable weekly management, founder-led service, clear structure, and reporting that respects your time — built for small business budgets.",
};

const blocks = [
  {
    title: "$100/week management",
    body: "A simple weekly fee that matches the way small businesses actually buy services — not a mystery retainer.",
    icon: BadgeDollarSign,
    accent: "from-gblue/18 to-white",
    bar: "bg-gblue",
  },
  {
    title: "Founder-led service",
    body: "You are not buying a rotating cast of juniors. Strategy and delivery stay close to the people who own the outcome.",
    icon: Users,
    accent: "from-gred/14 to-white",
    bar: "bg-gred",
  },
  {
    title: "Clear account structure",
    body: "Campaigns should be readable. We organise work so decisions make sense a month later — not just today.",
    icon: Layers,
    accent: "from-gyellow/16 to-white",
    bar: "bg-gyellow",
  },
  {
    title: "No bloated agency retainers",
    body: "You should not need a CFO to justify your ads partner. We keep the offer tight and the work practical.",
    icon: BarChart3,
    accent: "from-ggreen/16 to-white",
    bar: "bg-ggreen",
  },
  {
    title: "Focus on leads and sales",
    body: "Vanity metrics get ignored. We care about enquiries you can respond to — and spend that supports that reality.",
    icon: Target,
    accent: "from-gblue/12 to-white",
    bar: "bg-gblue",
  },
  {
    title: "Built for small business budgets",
    body: "Optimisation should not be a luxury add-on. Weekly improvements are the default — because that is how accounts stay healthy.",
    icon: BadgeDollarSign,
    accent: "from-gred/10 to-white",
    bar: "bg-gred",
  },
  {
    title: "Practical reporting",
    body: "Short, direct updates: what changed, what it means, and what is next. No 40-slide monthly ‘performance readout’.",
    icon: LineChart,
    accent: "from-gyellow/12 to-white",
    bar: "bg-gyellow",
  },
  {
    title: "Google Ads and landing page alignment",
    body: "Ads can only do so much if the page fights the message. We keep the experience coherent end-to-end.",
    icon: Layers,
    accent: "from-ggreen/12 to-white",
    bar: "bg-ggreen",
  },
] as const;

export default function WhyChooseUsPage() {
  return (
    <>
      <section className="border-b border-border bg-gradient-to-b from-surface to-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <FadeIn>
            <SectionHeading
              eyebrow="Why Google Ads Guys"
              title="Built for owners who want leads — not theatre"
              description="We are not trying to be the biggest agency in the city. We are trying to be the most sensible partner for a small-business Google Ads budget."
            />
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-4 md:grid-cols-2">
          {blocks.map((b, idx) => (
            <FadeIn key={b.title} delay={idx * 0.03}>
              <div className="relative h-full overflow-hidden rounded-3xl border border-border bg-white p-7 shadow-card">
                <div
                  className={[
                    "pointer-events-none absolute inset-0 bg-gradient-to-br to-transparent opacity-70",
                    b.accent,
                  ].join(" ")}
                />
                <div className="relative">
                  <div className={["h-1 w-12 rounded-full", b.bar].join(" ")} />
                  <div className="mt-5 inline-flex rounded-2xl bg-white/70 p-3 ring-1 ring-border backdrop-blur">
                    <b.icon className="h-5 w-5 text-charcoal" aria-hidden />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold tracking-tight">
                    {b.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                    {b.body}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <CTASection
        title="Want a straight-shooting second opinion?"
        description="Book a free ads review. If we are not the right fit, we will say so."
        primary={{ label: "Book A Free Ads Review", href: "/contact" }}
        secondary={{ label: "Get Started", href: "/get-started" }}
      />
    </>
  );
}
