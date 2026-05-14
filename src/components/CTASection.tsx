import { cn } from "@/lib/cn";
import { Button } from "@/components/Button";

type Props = {
  title: string;
  description?: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  className?: string;
};

export function CTASection({
  title,
  description,
  primary,
  secondary,
  className,
}: Props) {
  return (
    <section className={cn("relative overflow-hidden", className)}>
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal to-charcoal" />
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-gblue/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-ggreen/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-6 flex items-center justify-center gap-2">
            <span className="h-1 w-10 rounded-full bg-gblue" />
            <span className="h-1 w-10 rounded-full bg-gred" />
            <span className="h-1 w-10 rounded-full bg-gyellow" />
            <span className="h-1 w-10 rounded-full bg-ggreen" />
          </div>
          <h2 className="font-display text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          {description ? (
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-white/70 sm:text-lg">
              {description}
            </p>
          ) : null}
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button
              href={primary.href}
              className="bg-white px-6 py-3 text-charcoal hover:bg-white/90"
            >
              {primary.label}
            </Button>
            {secondary ? (
              <Button
                href={secondary.href}
                variant="outline"
                className="border-white/25 bg-white/5 px-6 py-3 text-white hover:bg-white/10"
              >
                {secondary.label}
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
