"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/Button";
import { cn } from "@/lib/cn";

type FieldErrors = Partial<Record<string, string>>;

function validate(values: { name: string; email: string; website: string }) {
  const errors: FieldErrors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) errors.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Please enter a valid email.";
  if (!values.website.trim()) errors.website = "Please enter your website URL.";
  return errors;
}

export function GoogleAdsMiniForm({ className }: { className?: string }) {
  const [values, setValues] = useState({ name: "", email: "", website: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sent, setSent] = useState(false);

  const ids = useMemo(
    () => ({
      name: "ga-mini-name",
      email: "ga-mini-email",
      website: "ga-mini-website",
    }),
    [],
  );

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next = validate(values);
    setErrors(next);
    if (Object.keys(next).length) return;
    setSent(true);
  }

  if (sent) {
    return (
      <div
        className={cn(
          "rounded-3xl border border-border bg-white p-7 shadow-card",
          className,
        )}
      >
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-ggreen/12 text-ggreen ring-1 ring-ggreen/20">
            ✓
          </div>
          <h3 className="mt-4 font-display text-xl font-semibold tracking-tight">
            Request received
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
            We will take a quick look and follow up. (Front-end only for now.)
          </p>
          <Button
            className="mt-6 w-full"
            variant="secondary"
            onClick={() => {
              setSent(false);
              setValues({ name: "", email: "", website: "" });
            }}
          >
            Submit another request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn(
        "rounded-3xl border border-border bg-white p-7 shadow-card",
        className,
      )}
      noValidate
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/55">
        Free ads review
      </p>
      <h3 className="mt-2 font-display text-xl font-semibold tracking-tight">
        Get My Free Ads Review
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-charcoal/65">
        Tell us where to look. No obligation — just a clear read on waste and quick wins.
      </p>

      <div className="mt-5 space-y-4">
        <div>
          <label className="text-sm font-semibold" htmlFor={ids.name}>
            Name
          </label>
          <input
            id={ids.name}
            className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
            value={values.name}
            onChange={(e) => setValues({ ...values, name: e.target.value })}
            autoComplete="name"
          />
          {errors.name ? (
            <p className="mt-2 text-xs font-medium text-gred">{errors.name}</p>
          ) : null}
        </div>
        <div>
          <label className="text-sm font-semibold" htmlFor={ids.email}>
            Email
          </label>
          <input
            id={ids.email}
            className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            autoComplete="email"
            inputMode="email"
          />
          {errors.email ? (
            <p className="mt-2 text-xs font-medium text-gred">{errors.email}</p>
          ) : null}
        </div>
        <div>
          <label className="text-sm font-semibold" htmlFor={ids.website}>
            Website
          </label>
          <input
            id={ids.website}
            className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
            value={values.website}
            onChange={(e) => setValues({ ...values, website: e.target.value })}
            placeholder="https://"
            autoComplete="url"
          />
          {errors.website ? (
            <p className="mt-2 text-xs font-medium text-gred">{errors.website}</p>
          ) : null}
        </div>
      </div>

      <Button type="submit" className="mt-6 w-full">
        Get My Free Ads Review
      </Button>
      <p className="mt-3 text-center text-[11px] text-charcoal/50">
        We respect your inbox. No spam.
      </p>
    </form>
  );
}
