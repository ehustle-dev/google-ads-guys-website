import { cn } from "@/lib/cn";

const items = [
  "$100/week management",
  "Built for small businesses",
  "Google Ads focused",
  "Clear reporting",
  "No bloated agency fees",
] as const;

export function TrustBar({ className }: { className?: string }) {
  return (
    <div className={cn("border-y border-border bg-white", className)}>
      <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-2">
          {items.map((t) => (
            <span
              key={t}
              className="rounded-full bg-surface px-4 py-2 text-xs font-semibold text-charcoal/80 ring-1 ring-border sm:text-sm"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
