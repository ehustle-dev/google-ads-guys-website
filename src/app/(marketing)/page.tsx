import type { Metadata } from "next";
import Image from "next/image";
import {
  BarChart3,
  Brush,
  ClipboardList,
  LineChart,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/Button";
import { CTASection } from "@/components/CTASection";
import { FadeIn } from "@/components/motion/FadeIn";
import { HeroAdVisual } from "@/components/HeroAdVisual";
import { HeroLeadForm } from "@/components/HeroLeadForm";
import { ReviewCard } from "@/components/ReviewCard";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { StepCard } from "@/components/StepCard";
import { TrustBar } from "@/components/TrustBar";
import { placeholderReviews } from "@/lib/reviews";

export const metadata: Metadata = {
  title: "Google Ads Guys | $100/week Google Ads Management",
  description:
    "Affordable Google Ads management for small businesses. Get cleaner campaigns, better tracking, and practical weekly optimisation from Google Ads Guys.",
};

export default function HomePage() {
  const previewReviews = placeholderReviews.slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-surface via-white to-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-gblue/15 blur-3xl" />
          <div className="absolute -right-28 bottom-0 h-96 w-96 rounded-full bg-ggreen/10 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-10 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-8 lg:col-span-6">
            <FadeIn>
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-charcoal/70 ring-1 ring-border shadow-sm">
                <span className="h-2 w-2 rounded-full bg-ggreen" />
                $100/week Google Ads management
              </div>
              <h1 className="mt-4 font-display text-balance text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl lg:text-[2.35rem] lg:leading-tight">
                Google Ads management that small businesses can actually afford
              </h1>
              <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-charcoal/70 sm:text-base">
                We manage your Google Ads for{" "}
                <span className="font-semibold text-charcoal">$100/week</span>,
                focusing on cleaner campaigns, better tracking, stronger leads, and
                less wasted spend.
              </p>
            </FadeIn>

            <FadeIn delay={0.04}>
              <HeroLeadForm />
            </FadeIn>

            <FadeIn delay={0.08}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:flex-wrap">
                <Button href="/get-started" variant="secondary" className="px-5 py-2.5">
                  Get Started
                </Button>
                <Button href="/contact" variant="ghost" className="px-5 py-2.5">
                  Book A Free Ads Review
                </Button>
              </div>
              <p className="mt-3 text-xs text-charcoal/55">
                Direct, weekly optimisation — without the agency layers.
              </p>
            </FadeIn>
          </div>

          <div className="lg:col-span-6">
            <FadeIn delay={0.06} className="space-y-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-gblue/10 via-transparent to-ggreen/10 blur-2xl" />
                <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-white p-5 shadow-soft sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/55">
                        Founder-led
                      </p>
                      <p className="mt-1 text-sm font-semibold text-charcoal">
                        The team behind your weekly optimisations
                      </p>
                    </div>
                    <div className="hidden shrink-0 items-center gap-1 sm:flex" aria-hidden>
                      <span className="h-2 w-2 rounded-full bg-gblue" />
                      <span className="h-2 w-2 rounded-full bg-gred" />
                      <span className="h-2 w-2 rounded-full bg-gyellow" />
                      <span className="h-2 w-2 rounded-full bg-ggreen" />
                    </div>
                  </div>
                  <div className="relative mt-4 aspect-[5/3] w-full overflow-hidden rounded-2xl bg-surface ring-1 ring-border sm:aspect-[16/9] sm:min-h-[260px]">
                    <Image
                      src="/logo.png"
                      alt="Google Ads Guys brand mark"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-[50%_8%] scale-[1.42] sm:scale-[1.28] sm:object-[50%_5%]"
                    />
                  </div>
                </div>
              </div>
              <HeroAdVisual />
            </FadeIn>
          </div>
        </div>
      </section>

      <TrustBar />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <FadeIn>
          <SectionHeading
            eyebrow="The problem"
            title="Most small businesses do not need a massive agency"
            description="They need someone to clean up the account, stop wasted spend, improve intent, and make the phone ring."
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {[
              {
                title: "Spend creeps upward",
                body: "Clicks look fine on the surface, but enquiries do not match the invoice.",
                accent: "bg-gred",
              },
              {
                title: "Search terms get messy",
                body: "Irrelevant queries slip through and quietly eat budget every week.",
                accent: "bg-gyellow",
              },
              {
                title: "Tracking is shaky",
                body: "If conversions are not trustworthy, optimisation becomes guesswork.",
                accent: "bg-gblue",
              },
            ].map((c) => (
              <div
                key={c.title}
                className="rounded-3xl border border-border bg-white p-7 shadow-card"
              >
                <div className={["h-1 w-12 rounded-full", c.accent].join(" ")} />
                <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                  {c.body}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      <section className="border-y border-border bg-surface/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <FadeIn>
            <SectionHeading
              eyebrow="What we do"
              title="A practical service snapshot"
              description="Focused on the work that moves leads — not vanity metrics."
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <ServiceCard
                accent="blue"
                icon={Search}
                title="Google Search Ads"
                description="Tighter structure, smarter themes, and intent that matches what you sell."
              />
              <ServiceCard
                accent="green"
                icon={ShieldCheck}
                title="Conversion Tracking"
                description="Sanity-check events, goals, and attribution so decisions are based on truth."
              />
              <ServiceCard
                accent="red"
                icon={Brush}
                title="Landing Page Advice"
                description="Alignment between ad promise and page experience — fewer bounces, more enquiries."
              />
              <ServiceCard
                accent="yellow"
                icon={ClipboardList}
                title="Search Term Cleanup"
                description="Cut waste, tighten negatives, and steer budget toward buyers, not browsers."
              />
              <ServiceCard
                accent="blue"
                icon={Sparkles}
                title="Weekly Optimisation"
                description="Small, consistent improvements beat one big ‘reset’ every few months."
              />
              <ServiceCard
                accent="green"
                icon={LineChart}
                title="Clear Reporting"
                description="Plain English updates — what changed, why it changed, and what is next."
              />
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <FadeIn>
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Process"
              title="How it works (in four moves)"
              description="A simple rhythm you can understand — weekly optimisation, clear reporting, no theatre."
            />
            <Button href="/how-it-works" variant="secondary" className="px-5 py-2.5">
              See the full process
            </Button>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <StepCard
              step="Step 1"
              accent="blue"
              icon={ClipboardList}
              title="We review your current ads or goals"
              description="We start with reality: what you sell, where you win, and what the account is doing today."
            />
            <StepCard
              step="Step 2"
              accent="red"
              icon={Search}
              title="We set up or clean up your campaign"
              description="Structure, keywords, negatives, and ad messaging — built for leads, not noise."
            />
            <StepCard
              step="Step 3"
              accent="yellow"
              icon={Sparkles}
              title="We optimise weekly"
              description="Small weekly improvements beat sporadic overhauls — especially on a small-business budget."
            />
            <StepCard
              step="Step 4"
              accent="green"
              icon={BarChart3}
              title="You see what is working"
              description="Straightforward reporting: spend, signals, changes, and what we are doing next."
            />
          </div>
        </FadeIn>
      </section>

      <section className="border-y border-border bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <FadeIn>
            <SectionHeading
              eyebrow="Why us"
              title="Why businesses choose Google Ads Guys"
              description="Because the goal is simple: better leads, less waste, and a price that makes sense."
            />
            <div className="mt-10 grid gap-4 lg:grid-cols-2">
              {[
                "Affordable weekly management.",
                "Founder-led strategy.",
                "No confusing agency layers.",
                "Practical campaign improvements.",
                "Built for businesses that care about leads, not vanity metrics.",
              ].map((t) => (
                <div
                  key={t}
                  className="flex gap-3 rounded-3xl border border-border bg-surface/40 p-6 ring-1 ring-border/60"
                >
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-ggreen" />
                  <p className="text-sm font-semibold leading-relaxed text-charcoal/80">
                    {t}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Button href="/why-choose-us" variant="secondary">
                Read more reasons
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <FadeIn>
          <div className="overflow-hidden rounded-[2rem] border border-border bg-gradient-to-br from-charcoal via-charcoal to-charcoal p-10 shadow-soft">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">
                  Free review
                </p>
                <h2 className="mt-3 font-display text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Not sure if your ads are wasting money?
                </h2>
                <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/70">
                  Get a free ads review before you spend more. We will point out
                  waste, risk, and the highest-impact fixes — in plain English.
                </p>
              </div>
              <div className="lg:col-span-5 lg:justify-self-end">
                <Button
                  href="/contact"
                  className="w-full bg-white px-6 py-3 text-charcoal hover:bg-white/90 sm:w-auto"
                >
                  Book A Free Ads Review
                </Button>
                <p className="mt-3 text-center text-xs text-white/55 lg:text-right">
                  No obligation. Built for owners who want clarity.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="border-t border-border bg-surface/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <FadeIn>
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeading
                eyebrow="Reviews"
                title="What owners say (placeholder stories)"
                description="These cards are realistic placeholders for layout and tone — swap in real testimonials when ready."
              />
              <Button href="/reviews" variant="secondary">
                View all reviews
              </Button>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {previewReviews.map((r) => (
                <ReviewCard key={`${r.name}-${r.business}`} review={r} placeholder />
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <CTASection
        title="Ready to make your Google Ads easier to manage?"
        description="Get started with Google Ads Guys — weekly optimisation, clearer tracking, and a price built for small business reality."
        primary={{ label: "Get Started", href: "/get-started" }}
        secondary={{ label: "Talk to us", href: "/contact" }}
      />
    </>
  );
}
