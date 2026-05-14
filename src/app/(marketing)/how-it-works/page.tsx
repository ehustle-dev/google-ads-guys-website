import type { Metadata } from "next";
import {
  LineChart,
  MessageSquare,
  Radar,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/SectionHeading";
import { StepCard } from "@/components/StepCard";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "A simple 5-step process: tell us about your business, review or build campaigns, set up tracking, optimise weekly, and get clear updates.",
};

export default function HowItWorksPage() {
  return (
    <>
      <section className="border-b border-border bg-gradient-to-b from-surface to-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <FadeIn>
            <SectionHeading
              eyebrow="Process"
              title="How we work with you"
              description="No jargon theatre. A clear sequence from discovery to weekly optimisation — built for owners who want outcomes, not slides."
            />
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-4 md:grid-cols-2">
          <FadeIn>
            <StepCard
              step="Step 1"
              accent="blue"
              icon={MessageSquare}
              title="Tell us about your business"
              description="What you sell, what a great lead looks like, margins, seasonality, and what you have tried before."
            />
          </FadeIn>
          <FadeIn delay={0.05}>
            <StepCard
              step="Step 2"
              accent="red"
              icon={Radar}
              title="We review your current ads or build from scratch"
              description="If you are running ads already, we map waste and risk. If not, we start with intent and a tight first structure."
            />
          </FadeIn>
          <FadeIn delay={0.1}>
            <StepCard
              step="Step 3"
              accent="yellow"
              icon={ShieldCheck}
              title="We set up tracking and clean campaign structure"
              description="Trustworthy conversion events, sensible naming, and a structure you can actually reason about later."
            />
          </FadeIn>
          <FadeIn delay={0.12}>
            <StepCard
              step="Step 4"
              accent="green"
              icon={Sparkles}
              title="We optimise weekly"
              description="Search terms, negatives, bids where it matters, ad messaging tests — small weekly moves that compound."
            />
          </FadeIn>
          <FadeIn delay={0.14} className="md:col-span-2">
            <StepCard
              step="Step 5"
              accent="blue"
              icon={LineChart}
              title="You get clear updates without agency jargon"
              description="What changed, what we saw in the data, and what we are doing next — in plain English."
            />
          </FadeIn>
        </div>
      </section>

      <CTASection
        title="If this sounds like what you have been missing, start here"
        description="Send your details and we will tell you what we would fix first."
        primary={{ label: "Get Started", href: "/get-started" }}
        secondary={{ label: "Book A Free Ads Review", href: "/contact" }}
      />
    </>
  );
}
