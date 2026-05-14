import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "outline";

type Props = {
  href?: string;
  children: React.ReactNode;
  className?: string;
  variant?: Variant;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
};

const variants: Record<Variant, string> = {
  primary:
    "bg-charcoal text-white shadow-card hover:bg-charcoal/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gblue",
  secondary:
    "bg-white text-charcoal ring-1 ring-inset ring-border hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gblue",
  ghost: "text-charcoal/80 hover:text-charcoal hover:bg-surface/80",
  outline:
    "border border-border bg-transparent text-charcoal hover:bg-surface/60",
};

export function Button({
  href,
  children,
  className,
  variant = "primary",
  type = "button",
  onClick,
  disabled,
  ariaLabel,
}: Props) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition active:translate-y-px disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
