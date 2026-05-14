import { cn } from "@/lib/cn";

type Props = {
  title: string;
  value: string;
  hint?: string;
  className?: string;
};

export function DashboardCard({ title, value, hint, className }: Props) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-border bg-white p-6 shadow-card",
        className,
      )}
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/55">
        {title}
      </p>
      <p className="mt-3 font-display text-3xl font-semibold tracking-tight">
        {value}
      </p>
      {hint ? (
        <p className="mt-2 text-sm leading-relaxed text-charcoal/60">{hint}</p>
      ) : null}
    </div>
  );
}
