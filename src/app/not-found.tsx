import Link from "next/link";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex flex-1 items-center">
        <div className="mx-auto w-full max-w-2xl px-6 py-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-charcoal/55">
            404
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">
            Page not found
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-charcoal/70">
            That route does not exist (yet). Head back to the homepage and pick a
            section from the navigation.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/">Back to home</Button>
            <Button href="/contact" variant="secondary">
              Contact
            </Button>
          </div>
          <p className="mt-10 text-xs text-charcoal/55">
            Looking for the client area?{" "}
            <Link className="font-semibold text-charcoal underline" href="/login">
              Go to login
            </Link>
            .
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
