import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

type Accent = "blue" | "red" | "yellow" | "green";

type Props = {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: Accent;
  className?: string;
};

const accents: Record<
  Accent,
  { bar: string; icon: string; glow: string }
> = {
  blue: {
    bar: "bg-gblue",
    icon: "text-gblue",
    glow: "from-gblue/15",
  },
  red: {
    bar: "bg-gred",
    icon: "text-gred",
    glow: "from-gred/15",
  },
  yellow: {
    bar: "bg-gyellow",
    icon: "text-gyellow",
    glow: "from-gyellow/15",
  },
  green: {
    bar: "bg-ggreen",
    icon: "text-ggreen",
    glow: "from-ggreen/15",
  },
};

export function ServiceCard({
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
        "group relative overflow-hidden rounded-3xl border border-border bg-white p-6 shadow-card transition hover:-translate-y-0.5",
        className,
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-0 bg-gradient-to-br to-transparent opacity-0 transition group-hover:opacity-100",
          a.glow,
        )}
      />
      <div className={cn("h-1 w-10 rounded-full", a.bar)} />
      <div className="mt-5 inline-flex rounded-2xl bg-surface p-3 ring-1 ring-border">
        <Icon className={cn("h-5 w-5", a.icon)} aria-hidden />
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
        {description}
      </p>
    </div>
  );
}
