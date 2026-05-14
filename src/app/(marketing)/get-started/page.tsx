import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { LeadForm } from "@/components/LeadForm";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Get Started",
  description:
    "Get started with $100/week Google Ads management. Send your details and we will review your goals, spend, and the fastest fixes.",
};

const nextSteps = [
  "We review your details.",
  "We check your current ads or goals.",
  "We tell you what we would fix first.",
  "You decide if you want us to manage it.",
] as const;

export default function GetStartedPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
      <FadeIn>
        <SectionHeading
          eyebrow="Get started"
          title="Get started with $100/week Google Ads management"
          description="No pressure, no mystery packages. Send the basics and we will respond with a clear next step."
        />
      </FadeIn>

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
        <FadeIn className="lg:col-span-7">
          <LeadForm />
        </FadeIn>

        <FadeIn delay={0.06} className="lg:col-span-5">
          <aside className="sticky top-24 overflow-hidden rounded-3xl border border-border bg-charcoal p-8 text-white shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">
              What happens next
            </p>
            <ol className="mt-6 space-y-4">
              {nextSteps.map((t, idx) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-xs font-bold ring-1 ring-white/10">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold leading-relaxed">{t}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-ggreen" aria-hidden />
                <p className="text-sm leading-relaxed text-white/75">
                  If you are not sure yet, book a free ads review first — we will
                  point out waste and quick wins before you commit.
                </p>
              </div>
            </div>
          </aside>
        </FadeIn>
      </div>
    </section>
  );
}
