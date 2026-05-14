import type { Metadata } from "next";
import { AlertTriangle, BadgeDollarSign, Gauge, LineChart, Search } from "lucide-react";
import { ComparisonTable } from "@/components/ComparisonTable";
import { FadeIn } from "@/components/motion/FadeIn";
import { GoogleAdsMiniForm } from "@/components/GoogleAdsMiniForm";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: "Google Ads Management",
  description:
    "Stop wasting money on clicks that do not turn into leads. $100/week Google Ads management with weekly optimisation and clear reporting.",
};

const trust = [
  "Weekly optimisation",
  "Search-first execution",
  "Tracking checks",
  "Plain-English reporting",
] as const;

const pains = [
  {
    title: "High clicks, low leads",
    body: "Traffic looks busy, but your phone does not reflect it.",
    icon: Gauge,
    accent: "text-gred",
    bg: "bg-gred/10",
    ring: "ring-gred/20",
  },
  {
    title: "Poor search terms",
    body: "Budget quietly leaks into irrelevant queries every week.",
    icon: Search,
    accent: "text-gblue",
    bg: "bg-gblue/10",
    ring: "ring-gblue/20",
  },
  {
    title: "Weak tracking",
    body: "If conversions are not trustworthy, optimisation becomes guesswork.",
    icon: LineChart,
    accent: "text-gyellow",
    bg: "bg-gyellow/12",
    ring: "ring-gyellow/25",
  },
  {
    title: "No clear optimisation rhythm",
    body: "Accounts drift for weeks until someone panic-adjusts everything.",
    icon: AlertTriangle,
    accent: "text-ggreen",
    bg: "bg-ggreen/10",
    ring: "ring-ggreen/20",
  },
  {
    title: "Bloated management fees",
    body: "You should not need a huge retainer to get competent weekly care.",
    icon: BadgeDollarSign,
    accent: "text-charcoal",
    bg: "bg-surface",
    ring: "ring-border",
  },
] as const;

const offer = [
  "Campaign review",
  "Search campaign setup or cleanup",
  "Negative keyword management",
  "Search term review",
  "Conversion tracking checks",
  "Weekly optimisation",
  "Simple reporting",
] as const;

export default function GoogleAdsLandingPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-surface via-white to-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-gblue/14 blur-3xl" />
          <div className="absolute -right-28 bottom-0 h-96 w-96 rounded-full bg-ggreen/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <FadeIn>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-charcoal/55">
                  Google Ads landing
                </p>
                <h1 className="mt-4 font-display text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                  Stop wasting money on clicks that do not turn into leads
                </h1>
                <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-charcoal/70">
                  <span className="font-semibold text-charcoal">
                    $100/week Google Ads management
                  </span>{" "}
                  for small businesses that want cleaner structure, stronger
                  tracking, and weekly optimisation — without agency bloat.
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {trust.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-charcoal/75 ring-1 ring-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button href="/get-started" className="px-6 py-3">
                    Get Started
                  </Button>
                  <Button href="/contact" variant="secondary" className="px-6 py-3">
                    Talk to a human
                  </Button>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-5">
              <FadeIn delay={0.06}>
                <GoogleAdsMiniForm />
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <FadeIn>
          <SectionHeading
            eyebrow="Pain points"
            title="If this sounds familiar, you are not alone"
            description="Most waste is not dramatic — it is death by a thousand small leaks. We tighten the obvious ones first."
          />
        </FadeIn>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {pains.map((p, idx) => (
            <FadeIn key={p.title} delay={idx * 0.03}>
              <div className="h-full rounded-3xl border border-border bg-white p-7 shadow-card">
                <div
                  className={[
                    "inline-flex rounded-2xl p-3 ring-1",
                    p.bg,
                    p.ring,
                  ].join(" ")}
                >
                  <p.icon className={["h-5 w-5", p.accent].join(" ")} aria-hidden />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                  {p.body}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <FadeIn>
            <SectionHeading
              eyebrow="The offer"
              title="What you get for $100/week"
              description="A focused weekly rhythm: stabilise tracking, tighten intent, cut waste, and report like a human."
            />
          </FadeIn>
          <div className="mt-10 grid gap-4 lg:grid-cols-12 lg:items-start">
            <FadeIn className="lg:col-span-5">
              <div className="rounded-3xl border border-border bg-white p-8 shadow-card">
                <p className="text-sm font-semibold text-charcoal/70">
                  Management includes
                </p>
                <ul className="mt-5 space-y-3">
                  {offer.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-charcoal/80">
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-ggreen" />
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
            <FadeIn delay={0.06} className="lg:col-span-7">
              <ComparisonTable />
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <FadeIn>
          <div className="overflow-hidden rounded-[2rem] border border-border bg-gradient-to-br from-charcoal via-charcoal to-charcoal p-10 text-center shadow-soft">
            <h2 className="font-display text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Get My Free Ads Review
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-white/70">
              Send your website and a short note. We will reply with what we would
              check first — waste, risk, and quick wins.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                href="/contact"
                className="bg-white px-6 py-3 text-charcoal hover:bg-white/90"
              >
                Get My Free Ads Review
              </Button>
              <Button
                href="/get-started"
                variant="outline"
                className="border-white/25 bg-white/5 px-6 py-3 text-white hover:bg-white/10"
              >
                Start weekly management
              </Button>
            </div>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
