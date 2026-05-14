import { Check, X } from "lucide-react";
import { cn } from "@/lib/cn";

type Row = {
  label: string;
  agency: boolean | "partial";
  gag: boolean | "partial";
};

const rows: Row[] = [
  { label: "Pricing built for small businesses", agency: false, gag: true },
  { label: "Clear, plain-English reporting", agency: "partial", gag: true },
  { label: "Founder-led delivery", agency: false, gag: true },
  { label: "Fast, practical account cleanup", agency: "partial", gag: true },
  { label: "Minimal layers and meetings", agency: false, gag: true },
];

function Cell({
  value,
  tone,
}: {
  value: boolean | "partial";
  tone: "agency" | "gag";
}) {
  const ok = value === true;
  const bad = value === false;
  const mid = value === "partial";

  return (
    <div
      className={cn(
        "flex items-center justify-center px-4 py-4",
        tone === "agency" ? "bg-surface/60" : "bg-white",
      )}
    >
      {ok ? (
        <span
          className={cn(
            "inline-flex h-9 w-9 items-center justify-center rounded-2xl ring-1",
            tone === "gag"
              ? "bg-ggreen/12 text-ggreen ring-ggreen/20"
              : "bg-charcoal/5 text-charcoal ring-border",
          )}
        >
          <Check className="h-5 w-5" aria-label="Yes" />
        </span>
      ) : null}
      {bad ? (
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-gred/10 text-gred ring-1 ring-gred/20">
          <X className="h-5 w-5" aria-label="No" />
        </span>
      ) : null}
      {mid ? (
        <span className="rounded-full bg-gyellow/15 px-3 py-1 text-xs font-semibold text-charcoal ring-1 ring-gyellow/25">
          Varies
        </span>
      ) : null}
    </div>
  );
}

export function ComparisonTable({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-3xl border border-border bg-white shadow-card", className)}>
      <div className="grid grid-cols-[1.2fr_0.5fr_0.5fr] items-center gap-0 border-b border-border bg-surface px-4 py-4 sm:px-6">
        <p className="text-sm font-semibold text-charcoal/70">Comparison</p>
        <p className="text-center text-xs font-semibold uppercase tracking-wide text-charcoal/55">
          Big agency
        </p>
        <p className="text-center text-xs font-semibold uppercase tracking-wide text-charcoal/55">
          Google Ads Guys
        </p>
      </div>
      <div>
        {rows.map((r) => (
          <div
            key={r.label}
            className="grid grid-cols-[1.2fr_0.5fr_0.5fr] border-b border-border last:border-b-0"
          >
            <div className="px-4 py-4 text-sm font-medium text-charcoal sm:px-6">
              {r.label}
            </div>
            <Cell value={r.agency} tone="agency" />
            <Cell value={r.gag} tone="gag" />
          </div>
        ))}
      </div>
      <div className="border-t border-border bg-gradient-to-r from-gblue/10 via-white to-ggreen/10 px-4 py-4 text-center text-xs text-charcoal/65 sm:px-6">
        This is a simplified visual comparison — your situation may differ.
      </div>
    </div>
  );
}
