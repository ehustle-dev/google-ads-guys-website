import type { Metadata } from "next";
import { DM_Sans, Outfit } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/auth/AuthProvider";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://googleadsguys.example.com"),
  title: {
    default: "Google Ads Guys | $100/week Google Ads Management",
    template: "%s | Google Ads Guys",
  },
  description:
    "Affordable Google Ads management for small businesses. Cleaner campaigns, better tracking, and practical weekly optimisation.",
  openGraph: {
    title: "Google Ads Guys | $100/week Google Ads Management",
    description:
      "Affordable Google Ads management for small businesses. Cleaner campaigns, better tracking, and practical weekly optimisation.",
    type: "website",
    locale: "en_AU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${outfit.variable}`}>
      <body className="min-h-dvh font-sans">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
