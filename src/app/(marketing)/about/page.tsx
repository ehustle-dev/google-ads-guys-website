import type { Metadata } from "next";
import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";
import { FounderCard } from "@/components/FounderCard";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Matt and Ben — the founders behind Google Ads Guys. Practical Google Ads management for small businesses at $100/week.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-surface to-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-gblue/12 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-charcoal/55">
              About Google Ads Guys
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              Practical Google Ads management, led by real operators
            </h1>
            <p className="mt-5 max-w-3xl text-pretty text-lg leading-relaxed text-charcoal/70">
              Small businesses are tired of overcomplicated ad management, vague
              reports, and agency fees that do not match the level of work.{" "}
              <span className="font-semibold text-charcoal">Google Ads Guys</span>{" "}
              exists to give small businesses practical Google Ads management at a
              price that makes sense:{" "}
              <span className="font-semibold text-charcoal">$100/week</span>.
            </p>
          </FadeIn>

          <FadeIn delay={0.06} className="mt-10">
            <div className="overflow-hidden rounded-[2rem] border border-border bg-white p-8 shadow-soft sm:p-10">
              <div className="mx-auto max-w-3xl text-center">
                <p className="text-sm font-semibold text-charcoal/70">
                  The brand mark (Matt left, Ben right)
                </p>
                <div className="mt-6 flex justify-center rounded-3xl bg-surface/70 p-8 ring-1 ring-border">
                  <Image
                    src="/logo.png"
                    alt="Google Ads Guys logo with founders Matt on the left and Ben on the right"
                    width={640}
                    height={260}
                    className="h-auto w-full max-w-[520px] object-contain"
                    priority
                  />
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Founders"
            title="Matt and Ben"
            description="Human, direct, and focused on execution. Matt leans strategy and conversion thinking; Ben keeps delivery organised and communication clear."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <FounderCard
              accent="blue"
              initials="M"
              name="Matt"
              role="Founder · strategy & conversion"
              bio="Matt sits on the left in the brand mark. He cares about the boring-but-important stuff: intent, structure, tracking truth, and pages that actually support the ad promise."
              skills={[
                "SEO",
                "Web design",
                "Digital marketing",
                "Strategy",
                "Conversion focus",
              ]}
            />
            <FounderCard
              accent="green"
              initials="B"
              name="Ben"
              role="Founder · operations & delivery"
              bio="Ben is on the right in the grey hoodie. He is the steady pair of hands: campaign support, practical execution, and keeping clients in the loop without jargon."
              skills={[
                "Operations",
                "Campaign support",
                "Client communication",
                "Practical execution",
              ]}
            />
          </div>
        </FadeIn>
      </section>

      <CTASection
        title="Want a straight answer on your account?"
        description="Book a free ads review. We will tell you what we would fix first — then you decide what happens next."
        primary={{ label: "Book A Free Ads Review", href: "/contact" }}
        secondary={{ label: "Get Started", href: "/get-started" }}
      />
    </>
  );
}
