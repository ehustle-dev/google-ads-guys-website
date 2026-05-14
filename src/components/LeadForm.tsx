"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/Button";
import { cn } from "@/lib/cn";

type FieldErrors = Partial<Record<string, string>>;

function validate(values: Record<string, string>) {
  const errors: FieldErrors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) errors.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Please enter a valid email.";
  if (!values.service.trim()) errors.service = "Please pick a service.";
  if (!values.issue.trim()) errors.issue = "Tell us what is going wrong.";
  return errors;
}

export function LeadForm({ className }: { className?: string }) {
  const [values, setValues] = useState({
    name: "",
    businessName: "",
    website: "",
    email: "",
    phone: "",
    spend: "",
    running: "",
    service: "",
    issue: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sent, setSent] = useState(false);

  const ids = useMemo(
    () => ({
      name: "lead-name",
      businessName: "lead-business",
      website: "lead-website",
      email: "lead-email",
      phone: "lead-phone",
      spend: "lead-spend",
      running: "lead-running",
      service: "lead-service",
      issue: "lead-issue",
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
          "rounded-3xl border border-border bg-white p-8 shadow-card",
          className,
        )}
      >
        <div className="mx-auto max-w-md text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gblue/15 text-gblue ring-1 ring-gblue/20">
            ✓
          </div>
          <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight">
            You are on the list
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
            Thanks — we will review your details and follow up. This is a
            front-end only submit for now, ready to wire to Firebase or your CRM.
          </p>
          <Button
            className="mt-6 w-full"
            onClick={() => {
              setSent(false);
              setValues({
                name: "",
                businessName: "",
                website: "",
                email: "",
                phone: "",
                spend: "",
                running: "",
                service: "",
                issue: "",
              });
            }}
          >
            Submit another enquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn(
        "rounded-3xl border border-border bg-white p-7 shadow-card sm:p-8",
        className,
      )}
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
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
          <label className="text-sm font-semibold" htmlFor={ids.businessName}>
            Business name
          </label>
          <input
            id={ids.businessName}
            className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
            value={values.businessName}
            onChange={(e) =>
              setValues({ ...values, businessName: e.target.value })
            }
          />
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-semibold" htmlFor={ids.website}>
            Website
          </label>
          <input
            id={ids.website}
            className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
            value={values.website}
            onChange={(e) => setValues({ ...values, website: e.target.value })}
            placeholder="https://"
          />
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
          <label className="text-sm font-semibold" htmlFor={ids.phone}>
            Phone
          </label>
          <input
            id={ids.phone}
            className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            autoComplete="tel"
            inputMode="tel"
          />
        </div>
        <div>
          <label className="text-sm font-semibold" htmlFor={ids.spend}>
            Current monthly ad spend
          </label>
          <select
            id={ids.spend}
            className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
            value={values.spend}
            onChange={(e) => setValues({ ...values, spend: e.target.value })}
          >
            <option value="">Select a range</option>
            <option value="0-1k">Under $1,000</option>
            <option value="1k-5k">$1,000 – $5,000</option>
            <option value="5k-15k">$5,000 – $15,000</option>
            <option value="15k+">$15,000+</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-semibold" htmlFor={ids.running}>
            Are you currently running Google Ads?
          </label>
          <select
            id={ids.running}
            className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
            value={values.running}
            onChange={(e) => setValues({ ...values, running: e.target.value })}
          >
            <option value="">Select</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="unsure">Not sure</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-semibold" htmlFor={ids.service}>
            What service are you interested in?
          </label>
          <select
            id={ids.service}
            className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
            value={values.service}
            onChange={(e) => setValues({ ...values, service: e.target.value })}
          >
            <option value="">Select a service</option>
            <option value="google-management">$100/week Google Ads management</option>
            <option value="review">Free ads review</option>
            <option value="meta">Meta Ads support</option>
            <option value="tracking">Tracking setup / cleanup</option>
          </select>
          {errors.service ? (
            <p className="mt-2 text-xs font-medium text-gred">{errors.service}</p>
          ) : null}
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-semibold" htmlFor={ids.issue}>
            Biggest issue right now?
          </label>
          <textarea
            id={ids.issue}
            rows={4}
            className="mt-2 w-full resize-y rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
            value={values.issue}
            onChange={(e) => setValues({ ...values, issue: e.target.value })}
          />
          {errors.issue ? (
            <p className="mt-2 text-xs font-medium text-gred">{errors.issue}</p>
          ) : null}
        </div>
      </div>
      <div className="mt-7">
        <Button type="submit" className="w-full sm:w-auto">
          Send My Details
        </Button>
      </div>
    </form>
  );
}
