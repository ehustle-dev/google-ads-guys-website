"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Button } from "@/components/Button";
import { useAuth } from "@/components/auth/AuthProvider";
import { getFirebaseClients, isFirebaseConfigured } from "@/lib/firebase";

export function LoginForm() {
  const router = useRouter();
  const { startDemoSession } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const clients = getFirebaseClients();
      if (!clients) {
        setError(
          "Firebase is not configured yet. Use demo access to preview the dashboard shell.",
        );
        return;
      }
      await signInWithEmailAndPassword(clients.auth, email, password);
      router.replace("/dashboard");
    } catch {
      setError("Could not sign in. Check credentials or Firebase configuration.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full">
      <div className="rounded-[1.75rem] border border-border bg-white p-8 shadow-soft">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-charcoal/55">
              Client login
            </p>
            <h1 className="mt-2 font-display text-2xl font-semibold tracking-tight">
              Sign in to your workspace
            </h1>
          </div>
          <span className="rounded-full bg-surface px-3 py-1 text-[11px] font-semibold text-charcoal/60 ring-1 ring-border">
            Placeholder
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-charcoal/70">
          This area is structured for{" "}
          <span className="font-semibold text-charcoal">Firebase Auth</span> later.
          Add keys to{" "}
          <span className="font-semibold text-charcoal">.env.local</span> (see{" "}
          <span className="font-semibold text-charcoal">.env.example</span>) — never
          commit real credentials.
        </p>

        <form className="mt-7 space-y-4" onSubmit={onSubmit} noValidate>
          <div>
            <label className="text-sm font-semibold" htmlFor="login-email">
              Email
            </label>
            <input
              id="login-email"
              className="mt-2 w-full rounded-xl border border-border px-4 py-3 text-sm outline-none ring-charcoal/10 focus:ring-4"
              autoComplete="email"
              inputMode="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-semibold" htmlFor="login-password">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              className="mt-2 w-full rounded-xl border border-border px-4 py-3 text-sm outline-none ring-charcoal/10 focus:ring-4"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error ? (
            <p className="text-sm font-semibold text-gred" role="alert">
              {error}
            </p>
          ) : null}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing in…" : "Sign in"}
          </Button>
        </form>

        <div className="mt-6 border-t border-border pt-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/55">
            Preview the dashboard UI
          </p>
          <Button
            variant="secondary"
            className="mt-3 w-full"
            onClick={() => {
              startDemoSession();
              router.replace("/dashboard");
            }}
          >
            Continue with demo access
          </Button>
          <p className="mt-3 text-xs leading-relaxed text-charcoal/55">
            Demo access stores a small flag in{" "}
            <span className="font-semibold text-charcoal">localStorage</span> so you can
            click around the placeholder client area.
          </p>
        </div>

        <p className="mt-6 text-xs text-charcoal/55">
          Firebase configured:{" "}
          <span className="font-semibold text-charcoal">
            {isFirebaseConfigured() ? "yes" : "no"}
          </span>
        </p>
      </div>
    </div>
  );
}
