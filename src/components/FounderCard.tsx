import Image from "next/image";
import { cn } from "@/lib/cn";

type Props = {
  name: string;
  role: string;
  bio: string;
  skills: string[];
  accent: "blue" | "green" | "red" | "yellow";
  imageSrc?: string;
  imageAlt?: string;
  initials: string;
  className?: string;
};

const accentBar: Record<Props["accent"], string> = {
  blue: "bg-gblue",
  green: "bg-ggreen",
  red: "bg-gred",
  yellow: "bg-gyellow",
};

const accentRing: Record<Props["accent"], string> = {
  blue: "from-gblue/25 to-gblue/5 ring-gblue/20",
  green: "from-ggreen/25 to-ggreen/5 ring-ggreen/20",
  red: "from-gred/25 to-gred/5 ring-gred/20",
  yellow: "from-gyellow/25 to-gyellow/5 ring-gyellow/20",
};

export function FounderCard({
  name,
  role,
  bio,
  skills,
  accent,
  imageSrc,
  imageAlt,
  initials,
  className,
}: Props) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border border-border bg-white shadow-card",
        className,
      )}
    >
      <div className={cn("h-1.5 w-full", accentBar[accent])} />
      <div className="grid gap-6 p-7 sm:grid-cols-[140px_1fr] sm:items-start">
        <div className="relative mx-auto w-36 sm:mx-0">
          <div
            className={cn(
              "relative overflow-hidden rounded-2xl bg-gradient-to-br ring-1",
              accentRing[accent],
            )}
          >
            {imageSrc ? (
              <Image
                src={imageSrc}
                alt={imageAlt ?? name}
                width={320}
                height={420}
                className="h-40 w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-40 items-center justify-center bg-white/70">
                <span className="font-display text-4xl font-semibold tracking-tight text-charcoal">
                  {initials}
                </span>
              </div>
            )}
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-charcoal/55">
            {role}
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">
            {name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{bio}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {skills.map((s) => (
              <li
                key={s}
                className="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-charcoal/75 ring-1 ring-border"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
