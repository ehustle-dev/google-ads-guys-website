"use client";

import { useMemo, useState } from "react";
import {
  Image as ImageIcon,
  MessageCircle,
  MousePointerClick,
  RefreshCw,
  Share2,
  Target,
} from "lucide-react";
import { Button } from "@/components/Button";
import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/cn";

export function MetaAdsClient() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [issue, setIssue] = useState("");
  const [error, setError] = useState<string | null>(null);

  const ids = useMemo(
    () => ({
      name: "meta-review-name",
      email: "meta-review-email",
      issue: "meta-review-issue",
    }),
    [],
  );

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError("Please enter your name and email.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email.");
      return;
    }
    setError(null);
    setSent(true);
  }

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-surface to-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-gblue/15 via-gred/10 to-gyellow/15 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <FadeIn>
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-charcoal/70 ring-1 ring-border shadow-sm">
                  <Share2 className="h-4 w-4 text-gblue" aria-hidden />
                  Meta Ads support
                </div>
                <h1 className="mt-5 font-display text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                  Meta Ads management for small businesses that need more leads
                </h1>
                <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-charcoal/70">
                  We help you turn Facebook and Instagram traffic into real enquiries
                  with clearer offers, better creative direction, cleaner targeting,
                  and stronger follow-up — practical management, not buzzwords.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button href="/contact" className="px-6 py-3">
                    Get A Meta Ads Review
                  </Button>
                  <Button href="/get-started" variant="secondary" className="px-6 py-3">
                    Enquire about management
                  </Button>
                </div>
              </FadeIn>
            </div>

            <FadeIn delay={0.06} className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-white p-7 shadow-soft">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gblue via-gred to-gyellow" />
                <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/55">
                  Quick review request
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold tracking-tight">
                  Tell us what is breaking
                </h2>
                {sent ? (
                  <div className="mt-6 rounded-2xl bg-ggreen/10 p-5 text-sm font-semibold text-charcoal ring-1 ring-ggreen/20">
                    Received — we will follow up. (Front-end only for now.)
                  </div>
                ) : (
                  <form className="mt-6 space-y-4" onSubmit={onSubmit} noValidate>
                    <div>
                      <label className="text-sm font-semibold" htmlFor={ids.name}>
                        Name
                      </label>
                      <input
                        id={ids.name}
                        className="mt-2 w-full rounded-xl border border-border px-4 py-3 text-sm outline-none ring-charcoal/10 focus:ring-4"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoComplete="name"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold" htmlFor={ids.email}>
                        Email
                      </label>
                      <input
                        id={ids.email}
                        className="mt-2 w-full rounded-xl border border-border px-4 py-3 text-sm outline-none ring-charcoal/10 focus:ring-4"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        inputMode="email"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold" htmlFor={ids.issue}>
                        What is happening?
                      </label>
                      <textarea
                        id={ids.issue}
                        rows={4}
                        className="mt-2 w-full resize-y rounded-xl border border-border px-4 py-3 text-sm outline-none ring-charcoal/10 focus:ring-4"
                        value={issue}
                        onChange={(e) => setIssue(e.target.value)}
                      />
                    </div>
                    {error ? (
                      <p className="text-sm font-semibold text-gred">{error}</p>
                    ) : null}
                    <Button type="submit" className="w-full">
                      Get A Meta Ads Review
                    </Button>
                  </form>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <FadeIn>
          <SectionHeading
            eyebrow="Common problems"
            title="Meta Ads breaks in predictable places"
            description="None of this is magic — it is discipline: clearer offers, stronger creative testing, and follow-up that respects your time."
          />
        </FadeIn>

        <div className="mt-10 columns-1 gap-4 space-y-4 md:columns-2">
          {[
            {
              title: "People click but do not enquire",
              body: "Your creative promises something the next step does not deliver.",
              icon: MousePointerClick,
            },
            {
              title: "Leads do not answer",
              body: "Lead quality and speed-to-contact matter more than cheap volume.",
              icon: MessageCircle,
            },
            {
              title: "Creative gets ignored",
              body: "Offers blur together. Testing is random instead of structured.",
              icon: ImageIcon,
            },
            {
              title: "Forms are too weak",
              body: "Friction is not the only issue — sometimes the form fails the promise.",
              icon: RefreshCw,
            },
            {
              title: "Landing pages do not match the ad",
              body: "Message match breaks trust in seconds — especially on mobile.",
              icon: Target,
            },
          ].map((c, idx) => (
            <FadeIn key={c.title} delay={idx * 0.03}>
              <div className="break-inside-avoid rounded-3xl border border-border bg-white p-7 shadow-card">
                <div className="inline-flex rounded-2xl bg-surface p-3 ring-1 ring-border">
                  <c.icon className="h-5 w-5 text-charcoal" aria-hidden />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                  {c.body}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-charcoal text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <FadeIn className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">
                What we help with
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Practical support across the full funnel
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                Related to Google Ads Guys, but tuned for Meta’s creative and
                audience reality — fewer templates, more tests.
              </p>
            </FadeIn>
            <FadeIn delay={0.06} className="lg:col-span-7">
              <ul className="grid gap-3 sm:grid-cols-2">
                {[
                  "Campaign setup",
                  "Creative direction",
                  "Offer testing",
                  "Lead form strategy",
                  "Landing page feedback",
                  "Follow-up advice",
                  "Reporting",
                ].map((t) => (
                  <li
                    key={t}
                    className={cn(
                      "rounded-2xl bg-white/5 px-4 py-4 text-sm font-semibold ring-1 ring-white/10",
                    )}
                  >
                    <span className="mr-2 inline-block h-2 w-2 rounded-full bg-gyellow" />
                    {t}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <FadeIn>
          <SectionHeading
            eyebrow="Process"
            title="A simple Meta loop"
            description="Clarify the offer, build the campaign, test creative, improve lead quality, then scale what works."
          />
        </FadeIn>
        <ol className="mt-10 grid gap-4 lg:grid-cols-5">
          {[
            "Clarify offer",
            "Build campaign",
            "Test creative",
            "Improve lead quality",
            "Scale what works",
          ].map((t, idx) => (
            <FadeIn key={t} delay={idx * 0.04}>
              <li className="relative h-full overflow-hidden rounded-3xl border border-border bg-white p-6 shadow-card">
                <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/55">
                  {idx + 1}
                </p>
                <p className="mt-3 font-display text-lg font-semibold tracking-tight">
                  {t}
                </p>
                <div className="mt-5 h-1 w-full rounded-full bg-surface ring-1 ring-border">
                  <div
                    className="h-1 rounded-full bg-gradient-to-r from-gblue to-gred"
                    style={{ width: `${20 + idx * 18}%` }}
                  />
                </div>
              </li>
            </FadeIn>
          ))}
        </ol>

        <FadeIn className="mt-10">
          <div className="rounded-[2rem] border border-border bg-gradient-to-br from-surface to-white p-10 text-center shadow-card">
            <h2 className="font-display text-3xl font-semibold tracking-tight">
              Get A Meta Ads Review
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-charcoal/70">
              We will sanity-check targeting, creative angles, and the path from click
              to enquiry — then suggest the highest-impact fixes.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="/contact" className="px-6 py-3">
                Get A Meta Ads Review
              </Button>
              <Button href="/google-ads" variant="secondary" className="px-6 py-3">
                Compare with Google Ads
              </Button>
            </div>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
