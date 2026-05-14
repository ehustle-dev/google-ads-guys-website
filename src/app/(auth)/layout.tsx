import Link from "next/link";
import Image from "next/image";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-dvh flex-col bg-gradient-to-b from-surface to-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-gblue/10 blur-3xl" />
        <div className="absolute -right-24 bottom-24 h-72 w-72 rounded-full bg-ggreen/10 blur-3xl" />
      </div>
      <header className="relative z-10 border-b border-border/70 bg-white/70 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Google Ads Guys logo with founders Matt and Ben"
              width={160}
              height={48}
              priority
              className="h-9 w-auto"
            />
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium text-charcoal/70 hover:text-charcoal"
          >
            Need help?
          </Link>
        </div>
      </header>
      <div className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-10 sm:px-6">
        {children}
      </div>
    </div>
  );
}
