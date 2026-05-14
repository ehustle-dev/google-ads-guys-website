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
  if (!values.message.trim()) errors.message = "Please add a short message.";
  return errors;
}

export function ContactForm({ className }: { className?: string }) {
  const [values, setValues] = useState({
    name: "",
    businessName: "",
    email: "",
    phone: "",
    website: "",
    need: "",
    message: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sent, setSent] = useState(false);

  const fieldIds = useMemo(
    () => ({
      name: "contact-name",
      businessName: "contact-business",
      email: "contact-email",
      phone: "contact-phone",
      website: "contact-website",
      need: "contact-need",
      message: "contact-message",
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
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-ggreen/15 text-ggreen ring-1 ring-ggreen/20">
            ✓
          </div>
          <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight">
            Message received
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
            Thanks — we will reply shortly. This form is not connected to a live
            backend yet, but your fields are ready for CRM or Firebase later.
          </p>
          <Button
            className="mt-6 w-full"
            onClick={() => {
              setSent(false);
              setValues({
                name: "",
                businessName: "",
                email: "",
                phone: "",
                website: "",
                need: "",
                message: "",
              });
            }}
          >
            Send another message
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
        <div className="sm:col-span-1">
          <label className="text-sm font-semibold" htmlFor={fieldIds.name}>
            Name
          </label>
          <input
            id={fieldIds.name}
            className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
            value={values.name}
            onChange={(e) => setValues({ ...values, name: e.target.value })}
            autoComplete="name"
          />
          {errors.name ? (
            <p className="mt-2 text-xs font-medium text-gred">{errors.name}</p>
          ) : null}
        </div>
        <div className="sm:col-span-1">
          <label
            className="text-sm font-semibold"
            htmlFor={fieldIds.businessName}
          >
            Business name
          </label>
          <input
            id={fieldIds.businessName}
            className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
            value={values.businessName}
            onChange={(e) =>
              setValues({ ...values, businessName: e.target.value })
            }
            autoComplete="organization"
          />
        </div>
        <div className="sm:col-span-1">
          <label className="text-sm font-semibold" htmlFor={fieldIds.email}>
            Email
          </label>
          <input
            id={fieldIds.email}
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
        <div className="sm:col-span-1">
          <label className="text-sm font-semibold" htmlFor={fieldIds.phone}>
            Phone
          </label>
          <input
            id={fieldIds.phone}
            className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            autoComplete="tel"
            inputMode="tel"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-semibold" htmlFor={fieldIds.website}>
            Website
          </label>
          <input
            id={fieldIds.website}
            className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
            value={values.website}
            onChange={(e) => setValues({ ...values, website: e.target.value })}
            autoComplete="url"
            placeholder="https://"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-semibold" htmlFor={fieldIds.need}>
            What do you need help with?
          </label>
          <select
            id={fieldIds.need}
            className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
            value={values.need}
            onChange={(e) => setValues({ ...values, need: e.target.value })}
          >
            <option value="">Select an option</option>
            <option value="review">Free ads review</option>
            <option value="setup">Campaign setup</option>
            <option value="cleanup">Existing campaign cleanup</option>
            <option value="meta">Meta Ads</option>
            <option value="other">General enquiry</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-semibold" htmlFor={fieldIds.message}>
            Message
          </label>
          <textarea
            id={fieldIds.message}
            rows={5}
            className="mt-2 w-full resize-y rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
            value={values.message}
            onChange={(e) => setValues({ ...values, message: e.target.value })}
          />
          {errors.message ? (
            <p className="mt-2 text-xs font-medium text-gred">{errors.message}</p>
          ) : null}
        </div>
      </div>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-charcoal/55">
          By submitting, you agree we may contact you about your enquiry.
        </p>
        <Button type="submit" className="sm:w-auto">
          Send message
        </Button>
      </div>
    </form>
  );
}
