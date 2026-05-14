import Link from "next/link";
import Image from "next/image";
import { brand } from "@/lib/site";
import { Button } from "@/components/Button";

const quickLinks = [
  { href: "/how-it-works", label: "How It Works" },
  { href: "/why-choose-us", label: "Why Choose Us" },
  { href: "/reviews", label: "Reviews" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const services = [
  { href: "/google-ads", label: "Google Ads" },
  { href: "/meta-ads", label: "Meta Ads" },
  { href: "/get-started", label: "Get Started" },
  { href: "/login", label: "Client Login" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-charcoal text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Image
              src="/logo.png"
              alt={`${brand.name} logo`}
              width={220}
              height={64}
              className="h-11 w-auto rounded-xl bg-white/95 p-2 ring-1 ring-white/15"
            />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70">
              Practical Google Ads management for small businesses. Cleaner
              structure, stronger tracking, weekly optimisation, and reporting
              you can understand — for {brand.tagline}.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80 ring-1 ring-white/10">
                Leads first
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80 ring-1 ring-white/10">
                No agency bloat
              </span>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
                Quick links
              </p>
              <ul className="mt-4 space-y-2">
                {quickLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-white/75 hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
                Services
              </p>
              <ul className="mt-4 space-y-2">
                {services.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-white/75 hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
                Contact
              </p>
              <ul className="mt-4 space-y-3 text-sm text-white/75">
                <li>
                  <span className="text-white/55">Email</span>
                  <br />
                  <span>{brand.email}</span>
                </li>
                <li>
                  <span className="text-white/55">Phone</span>
                  <br />
                  <span>{brand.phone}</span>
                </li>
              </ul>
              <div className="mt-6">
                <Button
                  href="/get-started"
                  className="w-full bg-white text-charcoal hover:bg-white/90"
                >
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
          <p className="text-white/45">
            Google Ads is a trademark of Google LLC. {brand.name} is not
            affiliated with Google.
          </p>
        </div>
      </div>
    </footer>
  );
}
