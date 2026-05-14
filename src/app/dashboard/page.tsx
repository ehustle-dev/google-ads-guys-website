import type { Metadata } from "next";
import { DashboardCard } from "@/components/DashboardCard";
import { FadeIn } from "@/components/motion/FadeIn";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Client workspace placeholder for campaign reports, updates, assets, invoices, and tasks.",
  robots: { index: false, follow: false },
};

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <FadeIn>
        <div className="overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-charcoal via-charcoal to-charcoal p-8 text-white shadow-soft">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">
                Backend coming soon
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight">
                This area will later include campaign reports, client updates, assets,
                invoices, and tasks.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                For now, treat this as a premium UI shell — navigation, cards, and
                layout are ready to connect to Firebase and your reporting pipeline.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-2xl bg-white/5 px-4 py-3 text-xs font-semibold ring-1 ring-white/10">
              <span className="h-2 w-2 rounded-full bg-gyellow" />
              Placeholder data
            </div>
          </div>
        </div>
      </FadeIn>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <FadeIn>
          <DashboardCard
            title="Spend (7 days)"
            value="$0"
            hint="Connect accounts to populate performance."
          />
        </FadeIn>
        <FadeIn delay={0.03}>
          <DashboardCard
            title="Leads"
            value="—"
            hint="Lead totals will appear here once tracking is linked."
          />
        </FadeIn>
        <FadeIn delay={0.06}>
          <DashboardCard
            title="Tasks"
            value="0 open"
            hint="Weekly optimisation tasks will show up here."
          />
        </FadeIn>
        <FadeIn delay={0.09}>
          <DashboardCard
            title="Messages"
            value="0 unread"
            hint="Client updates and questions will land here."
          />
        </FadeIn>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <FadeIn className="lg:col-span-2">
          <div className="rounded-3xl border border-border bg-white p-7 shadow-card">
            <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/55">
              Campaign overview
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold tracking-tight">
              Snapshot modules
            </h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Search themes health",
                "Negative keyword coverage",
                "Conversion tracking checks",
                "Search term hygiene",
              ].map((t) => (
                <div
                  key={t}
                  className="rounded-2xl border border-border bg-surface/50 p-4 text-sm font-semibold text-charcoal/80"
                >
                  <span className="mr-2 inline-block h-2 w-2 rounded-full bg-gblue" />
                  {t}
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
        <FadeIn delay={0.05}>
          <div className="rounded-3xl border border-border bg-white p-7 shadow-card">
            <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/55">
              Account settings
            </p>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
              Billing, users, notifications, and integrations will live here when the
              backend is connected.
            </p>
            <div className="mt-6 h-2 w-full rounded-full bg-surface ring-1 ring-border">
              <div className="h-2 w-1/3 rounded-full bg-gradient-to-r from-gblue to-ggreen" />
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
