import type { Metadata } from "next";
import { PhoneCall, Rocket, Search, Wrench } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Google Ads Guys for a free ads review, campaign setup, cleanup, or a general enquiry.",
};

const cards = [
  {
    title: "Free ads review",
    body: "Send your website and a quick note — we will reply with what we would check first.",
    icon: Search,
    accent: "text-gblue",
    ring: "ring-gblue/20",
    bg: "bg-gblue/10",
  },
  {
    title: "Campaign setup",
    body: "Starting from scratch? Tell us what a good lead looks like and what you sell day-to-day.",
    icon: Rocket,
    accent: "text-gred",
    ring: "ring-gred/20",
    bg: "bg-gred/10",
  },
  {
    title: "Existing campaign cleanup",
    body: "If the account feels messy, we will map waste, risk, and the fastest stabilisers.",
    icon: Wrench,
    accent: "text-gyellow",
    ring: "ring-gyellow/25",
    bg: "bg-gyellow/12",
  },
  {
    title: "General enquiry",
    body: "Questions about scope, timing, or fit — send it through. Plain English replies.",
    icon: PhoneCall,
    accent: "text-ggreen",
    ring: "ring-ggreen/20",
    bg: "bg-ggreen/10",
  },
] as const;

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
      <FadeIn>
        <SectionHeading
          eyebrow="Contact"
          title="Tell us what is going on"
          description="Use the form for the fastest path. If you prefer email or phone, those placeholders are in the footer for now."
        />
      </FadeIn>

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
        <FadeIn className="lg:col-span-5">
          <div className="grid gap-4">
            {cards.map((c) => (
              <div
                key={c.title}
                className="rounded-3xl border border-border bg-white p-6 shadow-card"
              >
                <div
                  className={[
                    "inline-flex rounded-2xl p-3 ring-1",
                    c.bg,
                    c.ring,
                  ].join(" ")}
                >
                  <c.icon className={["h-5 w-5", c.accent].join(" ")} aria-hidden />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                  {c.body}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.06} className="lg:col-span-7">
          <ContactForm />
        </FadeIn>
      </div>
    </section>
  );
}
