"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useIsAuthed } from "@/components/auth/AuthProvider";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { authed, ready } = useIsAuthed();
  const router = useRouter();

  useEffect(() => {
    if (!ready) return;
    if (!authed) router.replace("/login");
  }, [authed, ready, router]);

  if (!ready) {
    return (
      <div className="grid min-h-dvh place-items-center bg-surface px-6">
        <div className="w-full max-w-sm rounded-3xl border border-border bg-white p-8 text-center shadow-card">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-charcoal/15 border-t-charcoal" />
          <p className="mt-4 text-sm font-semibold text-charcoal">Loading workspace</p>
          <p className="mt-2 text-xs text-charcoal/60">Checking your session…</p>
        </div>
      </div>
    );
  }

  if (!authed) return null;

  return children;
}
