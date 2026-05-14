"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/Button";
import { cn } from "@/lib/cn";

type FormData = {
  fullName: string;
  phone: string;
  email: string;
  businessName: string;
  websiteUrl: string;
  mainService: string;
  monthlyBudget: string;
};

const initial: FormData = {
  fullName: "",
  phone: "",
  email: "",
  businessName: "",
  websiteUrl: "",
  mainService: "",
  monthlyBudget: "",
};

const budgetOptions = [
  { value: "600-1500", label: "$600 – $1,500 / month" },
  { value: "1500-3000", label: "$1,500 – $3,000 / month" },
  { value: "3000-6000", label: "$3,000 – $6,000 / month" },
  { value: "6000-12000", label: "$6,000 – $12,000 / month" },
  { value: "12000+", label: "$12,000+ / month" },
] as const;

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function digitsOnly(s: string) {
  return s.replace(/\D/g, "");
}

export function HeroLeadForm({ className }: { className?: string }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(initial);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<string, string>>>(
    {},
  );
  const [sent, setSent] = useState(false);

  const ids = useMemo(
    () => ({
      fullName: "hero-full-name",
      phone: "hero-phone",
      email: "hero-email",
      businessName: "hero-business",
      websiteUrl: "hero-website",
      mainService: "hero-service",
      budget: "hero-budget",
    }),
    [],
  );

  function validateStep0() {
    const e: Partial<Record<string, string>> = {};
    if (!data.fullName.trim()) e.fullName = "Enter your full name.";
    if (!data.phone.trim()) e.phone = "Enter your phone number.";
    else if (digitsOnly(data.phone).length < 8)
      e.phone = "Enter a valid phone number.";
    if (!data.email.trim()) e.email = "Enter your email.";
    else if (!isValidEmail(data.email)) e.email = "Enter a valid email.";
    setFieldErrors(e);
    return Object.keys(e).length === 0;
  }

  function validateStep1() {
    const e: Partial<Record<string, string>> = {};
    if (!data.businessName.trim()) e.businessName = "Enter your business name.";
    if (!data.websiteUrl.trim()) e.websiteUrl = "Enter your website URL.";
    if (!data.mainService.trim())
      e.mainService = "Tell us what you want to advertise.";
    setFieldErrors(e);
    return Object.keys(e).length === 0;
  }

  function validateStep2() {
    const e: Partial<Record<string, string>> = {};
    if (!data.monthlyBudget) {
      e.monthlyBudget = "Select your monthly ad budget.";
    }
    setFieldErrors(e);
    return Object.keys(e).length === 0;
  }

  function goNext() {
    if (step === 0 && !validateStep0()) return;
    if (step === 1 && !validateStep1()) return;
    setFieldErrors({});
    setStep((s) => Math.min(s + 1, 2));
  }

  function goBack() {
    setFieldErrors({});
    setStep((s) => Math.max(s - 1, 0));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateStep2()) return;
    setSent(true);
  }

  if (sent) {
    return (
      <div
        className={cn(
          "rounded-3xl border border-border bg-white p-7 shadow-card ring-1 ring-black/[0.03] sm:p-8",
          className,
        )}
      >
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-ggreen/12 text-ggreen ring-1 ring-ggreen/20">
            <Calendar className="h-6 w-6" aria-hidden />
          </div>
          <h2 className="mt-4 font-display text-xl font-semibold tracking-tight text-charcoal">
            You are booked in — almost
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
            Thanks — we have your details. Next step is a quick call to confirm fit
            and goals. (This submit is front-end only for now; wire to your CRM or
            Firebase when ready.)
          </p>
          <Button href="/contact" className="mt-6 w-full sm:w-auto">
            Book your call
          </Button>
          <Button
            variant="secondary"
            className="mt-3 w-full sm:ml-2 sm:mt-0 sm:w-auto"
            onClick={() => {
              setSent(false);
              setStep(0);
              setData(initial);
              setFieldErrors({});
            }}
          >
            Submit another lead
          </Button>
        </div>
      </div>
    );
  }

  const stepLabels = ["Contact", "Business", "Budget"];

  return (
    <div
      className={cn(
        "rounded-3xl border border-border bg-white p-6 shadow-card ring-1 ring-black/[0.03] sm:p-7",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-charcoal/55">
          Quick lead form
        </p>
        <div className="flex gap-1.5" aria-hidden>
          {stepLabels.map((_, i) => (
            <span
              key={i}
              className={cn(
                "h-1.5 w-7 rounded-full transition",
                i === step
                  ? "bg-charcoal"
                  : i < step
                    ? "bg-ggreen/70"
                    : "bg-surface-2",
              )}
            />
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        Step {step + 1} of 3: {stepLabels[step]}
      </p>

      <form onSubmit={step === 2 ? onSubmit : (e) => e.preventDefault()} noValidate>
        <AnimatePresence mode="wait" initial={false}>
          {step === 0 ? (
            <motion.div
              key="s0"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.22 }}
              className="mt-5 space-y-4"
            >
              <div>
                <label className="text-sm font-semibold" htmlFor={ids.fullName}>
                  Full name
                </label>
                <input
                  id={ids.fullName}
                  className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
                  value={data.fullName}
                  onChange={(e) =>
                    setData((d) => ({ ...d, fullName: e.target.value }))
                  }
                  autoComplete="name"
                />
                {fieldErrors.fullName ? (
                  <p className="mt-1.5 text-xs font-medium text-gred">
                    {fieldErrors.fullName}
                  </p>
                ) : null}
              </div>
              <div>
                <label className="text-sm font-semibold" htmlFor={ids.phone}>
                  Phone
                </label>
                <input
                  id={ids.phone}
                  className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
                  value={data.phone}
                  onChange={(e) => setData((d) => ({ ...d, phone: e.target.value }))}
                  autoComplete="tel"
                  inputMode="tel"
                />
                {fieldErrors.phone ? (
                  <p className="mt-1.5 text-xs font-medium text-gred">
                    {fieldErrors.phone}
                  </p>
                ) : null}
              </div>
              <div>
                <label className="text-sm font-semibold" htmlFor={ids.email}>
                  Email
                </label>
                <input
                  id={ids.email}
                  className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
                  value={data.email}
                  onChange={(e) => setData((d) => ({ ...d, email: e.target.value }))}
                  autoComplete="email"
                  inputMode="email"
                />
                {fieldErrors.email ? (
                  <p className="mt-1.5 text-xs font-medium text-gred">
                    {fieldErrors.email}
                  </p>
                ) : null}
              </div>
            </motion.div>
          ) : null}

          {step === 1 ? (
            <motion.div
              key="s1"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.22 }}
              className="mt-5 space-y-4"
            >
              <div>
                <label className="text-sm font-semibold" htmlFor={ids.businessName}>
                  Business name
                </label>
                <input
                  id={ids.businessName}
                  className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
                  value={data.businessName}
                  onChange={(e) =>
                    setData((d) => ({ ...d, businessName: e.target.value }))
                  }
                  autoComplete="organization"
                />
                {fieldErrors.businessName ? (
                  <p className="mt-1.5 text-xs font-medium text-gred">
                    {fieldErrors.businessName}
                  </p>
                ) : null}
              </div>
              <div>
                <label className="text-sm font-semibold" htmlFor={ids.websiteUrl}>
                  Website URL
                </label>
                <input
                  id={ids.websiteUrl}
                  className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
                  placeholder="https://"
                  value={data.websiteUrl}
                  onChange={(e) =>
                    setData((d) => ({ ...d, websiteUrl: e.target.value }))
                  }
                  autoComplete="url"
                />
                {fieldErrors.websiteUrl ? (
                  <p className="mt-1.5 text-xs font-medium text-gred">
                    {fieldErrors.websiteUrl}
                  </p>
                ) : null}
              </div>
              <div>
                <label className="text-sm font-semibold" htmlFor={ids.mainService}>
                  Main service to advertise
                </label>
                <textarea
                  id={ids.mainService}
                  rows={3}
                  className="mt-2 w-full resize-none rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
                  placeholder="e.g. emergency plumbing, Invisalign consults, retail hire…"
                  value={data.mainService}
                  onChange={(e) =>
                    setData((d) => ({ ...d, mainService: e.target.value }))
                  }
                />
                {fieldErrors.mainService ? (
                  <p className="mt-1.5 text-xs font-medium text-gred">
                    {fieldErrors.mainService}
                  </p>
                ) : null}
              </div>
            </motion.div>
          ) : null}

          {step === 2 ? (
            <motion.div
              key="s2"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.22 }}
              className="mt-5 space-y-4"
            >
              <div>
                <label className="text-sm font-semibold" htmlFor={ids.budget}>
                  Monthly ad budget
                </label>
                <select
                  id={ids.budget}
                  className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-charcoal/10 transition focus:ring-4"
                  value={data.monthlyBudget}
                  onChange={(e) =>
                    setData((d) => ({ ...d, monthlyBudget: e.target.value }))
                  }
                >
                  <option value="">Select a range</option>
                  {budgetOptions.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                {fieldErrors.monthlyBudget ? (
                  <p className="mt-1.5 text-xs font-medium text-gred">
                    {fieldErrors.monthlyBudget}
                  </p>
                ) : null}
                <p className="mt-2 text-xs leading-relaxed text-charcoal/55">
                  We work with businesses spending at least{" "}
                  <span className="font-semibold text-charcoal">$600/month</span> on
                  ads. Lower budgets are not a fit for this service.
                </p>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {step > 0 ? (
            <button
              type="button"
              onClick={goBack}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-semibold text-charcoal transition hover:bg-surface"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Back
            </button>
          ) : (
            <span className="min-w-[5rem]" />
          )}
          <div className="ml-auto flex flex-wrap justify-end gap-2">
            {step < 2 ? (
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-2 rounded-xl bg-charcoal px-5 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-charcoal/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gblue"
              >
                Next
                <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
            ) : (
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-charcoal px-5 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-charcoal/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gblue"
              >
                <Calendar className="h-4 w-4" aria-hidden />
                Book your call
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
