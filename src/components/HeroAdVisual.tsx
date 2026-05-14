"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  MousePointerClick,
  Search,
  ShieldAlert,
  TrendingUp,
} from "lucide-react";

export function HeroAdVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-gblue/15 via-white to-ggreen/15 blur-2xl" />
      <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-white shadow-soft">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/55">
              Account snapshot
            </p>
            <p className="mt-1 font-display text-lg font-semibold tracking-tight">
              Search · Local services
            </p>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <span className="h-2 w-2 rounded-full bg-gblue" />
            <span className="h-2 w-2 rounded-full bg-gred" />
            <span className="h-2 w-2 rounded-full bg-gyellow" />
            <span className="h-2 w-2 rounded-full bg-ggreen" />
          </div>
        </div>

        <div className="grid gap-4 p-5 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-border bg-surface/60 p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">Cost per lead</p>
                <span className="rounded-full bg-ggreen/10 px-2 py-1 text-xs font-semibold text-ggreen ring-1 ring-ggreen/20">
                  Improving
                </span>
              </div>
              <div className="mt-4 flex items-end justify-between gap-3">
                <div>
                  <p className="text-xs text-charcoal/55">Last 30 days</p>
                  <p className="mt-1 font-display text-3xl font-semibold tracking-tight">
                    $86
                    <span className="ml-2 text-sm font-semibold text-charcoal/45">
                      CPL
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-2 rounded-2xl bg-white px-3 py-2 text-xs font-semibold ring-1 ring-border">
                  <TrendingUp className="h-4 w-4 text-ggreen" aria-hidden />
                  Cleaner intent
                </div>
              </div>

              <div className="mt-5 h-28">
                <svg viewBox="0 0 420 120" className="h-full w-full" role="img" aria-label="Illustrative performance trend">
                  <defs>
                    <linearGradient id="g" x1="0" x2="1" y1="0" y2="0">
                      <stop offset="0%" stopColor="#4285F4" />
                      <stop offset="33%" stopColor="#EA4335" />
                      <stop offset="66%" stopColor="#FBBC05" />
                      <stop offset="100%" stopColor="#34A853" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,90 C70,95 120,40 190,55 C250,68 300,20 420,35"
                    fill="none"
                    stroke="url(#g)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M0,90 C70,95 120,40 190,55 C250,68 300,20 420,35 L420,120 L0,120 Z"
                    fill="url(#g)"
                    opacity="0.10"
                  />
                </svg>
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-white p-4">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Search className="h-4 w-4 text-gblue" aria-hidden />
                  Search campaign
                </div>
                <p className="mt-2 text-xs leading-relaxed text-charcoal/65">
                  Tighter themes, cleaner negatives, better match to buyer intent.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-white p-4">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <MousePointerClick className="h-4 w-4 text-gred" aria-hidden />
                  Wasted clicks trimmed
                </div>
                <p className="mt-2 text-xs leading-relaxed text-charcoal/65">
                  Fewer “almost” clicks. More calls, forms, and real enquiries.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-border bg-charcoal p-4 text-white">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-white/55">
                    Conversions
                  </p>
                  <p className="mt-2 font-display text-3xl font-semibold tracking-tight">
                    54
                  </p>
                  <p className="mt-1 text-xs text-white/65">Lead actions tracked</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-1 text-xs font-semibold ring-1 ring-white/10">
                  <ArrowUpRight className="h-4 w-4 text-ggreen" aria-hidden />
                  Up
                </span>
              </div>
              <div className="mt-4 grid gap-2">
                <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-xs ring-1 ring-white/10">
                  <span className="text-white/70">Missed opportunities</span>
                  <span className="font-semibold text-gyellow">12</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-xs ring-1 ring-white/10">
                  <span className="text-white/70">Budget waste (est.)</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-gred">
                    <ArrowDownRight className="h-4 w-4" aria-hidden />
                    Reduced
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-border bg-white p-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <ShieldAlert className="h-4 w-4 text-gyellow" aria-hidden />
                Tracking health
              </div>
              <div className="mt-3 space-y-2">
                <div className="h-2 rounded-full bg-surface ring-1 ring-border">
                  <div className="h-2 w-[78%] rounded-full bg-gradient-to-r from-gblue to-ggreen" />
                </div>
                <p className="text-xs text-charcoal/60">
                  Stronger conversion events and cleaner attribution paths.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
