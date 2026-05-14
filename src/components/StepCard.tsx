import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

type Accent = "blue" | "red" | "yellow" | "green";

type Props = {
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accent: Accent;
  className?: string;
};

const accents: Record<Accent, { ring: string; icon: string; chip: string }> =
  {
    blue: {
      ring: "ring-gblue/25",
      icon: "text-gblue",
      chip: "bg-gblue/10 text-gblue",
    },
    red: {
      ring: "ring-gred/25",
      icon: "text-gred",
      chip: "bg-gred/10 text-gred",
    },
    yellow: {
      ring: "ring-gyellow/25",
      icon: "text-gyellow",
      chip: "bg-gyellow/12 text-charcoal",
    },
    green: {
      ring: "ring-ggreen/25",
      icon: "text-ggreen",
      chip: "bg-ggreen/10 text-ggreen",
    },
  };

export function StepCard({
  step,
  title,
  description,
  icon: Icon,
  accent,
  className,
}: Props) {
  const a = accents[accent];
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border border-border bg-white p-7 shadow-card",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div
          className={cn(
            "inline-flex rounded-2xl bg-surface p-3 ring-2",
            a.ring,
          )}
        >
          <Icon className={cn("h-5 w-5", a.icon)} aria-hidden />
        </div>
        <span
          className={cn(
            "rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-black/5",
            a.chip,
          )}
        >
          {step}
        </span>
      </div>
      <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
        {description}
      </p>
    </div>
  );
}
