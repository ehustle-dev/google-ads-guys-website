"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Inbox,
  LayoutDashboard,
  ListTodo,
  MessageSquare,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { brand } from "@/lib/site";
import { Button } from "@/components/Button";
import { useAuth } from "@/components/auth/AuthProvider";

const nav = [
  { href: "/dashboard", label: "Campaign overview", icon: LayoutDashboard },
  { href: "/dashboard", label: "Leads", icon: Inbox, disabled: true },
  { href: "/dashboard", label: "Reports", icon: BarChart3, disabled: true },
  { href: "/dashboard", label: "Tasks", icon: ListTodo, disabled: true },
  { href: "/dashboard", label: "Messages", icon: MessageSquare, disabled: true },
  { href: "/dashboard", label: "Account settings", icon: Settings, disabled: true },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { signOut } = useAuth();

  return (
    <div className="min-h-dvh bg-surface">
      <div className="mx-auto flex max-w-[1400px]">
        <aside className="sticky top-0 hidden h-dvh w-[270px] shrink-0 flex-col border-r border-border bg-white px-4 py-6 lg:flex">
          <Link href="/" className="block px-2">
            <p className="font-display text-lg font-semibold tracking-tight">
              {brand.name}
            </p>
            <p className="mt-1 text-xs text-charcoal/55">Client workspace</p>
          </Link>

          <nav className="mt-8 flex-1 space-y-1 overflow-auto" aria-label="Dashboard">
            {nav.map((item) => {
              const active = pathname === item.href && !item.disabled;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-disabled={item.disabled}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition",
                    active
                      ? "bg-charcoal text-white"
                      : "text-charcoal/70 hover:bg-surface",
                    item.disabled && "pointer-events-none opacity-40",
                  )}
                >
                  <item.icon className="h-4 w-4" aria-hidden />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-4">
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => void signOut()}
            >
              Sign out
            </Button>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="sticky top-0 z-10 border-b border-border bg-white/80 backdrop-blur">
            <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/55">
                  Dashboard
                </p>
                <h1 className="font-display text-xl font-semibold tracking-tight">
                  Welcome back
                </h1>
              </div>
              <div className="flex items-center gap-2">
                <Button href="/contact" variant="secondary" className="hidden sm:inline-flex">
                  Message the team
                </Button>
                <Button className="lg:hidden" onClick={() => void signOut()}>
                  Sign out
                </Button>
              </div>
            </div>
          </div>
          <div className="px-4 py-8 sm:px-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
