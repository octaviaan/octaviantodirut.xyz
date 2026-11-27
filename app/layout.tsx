import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/lib/content";
import { Analytics } from "@vercel/analytics/next";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: `${profile.name} | ${profile.title}`,
    template: `%s | ${profile.name}`,
  },
  description:
    "Senior Product Designer crafting digital products with cinematic clarity and sharp commercial focus.",
  verification: {
    other: {
      "msvalidate.01": "488A1A26C49E8661DAD574D683D35682",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The pre-paint reveal script intentionally changes this element before hydration.
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Reveal gating — runs before paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){document.documentElement.classList.add('js-reveal');})();`,
          }}
        />
      </head>
      <body className={`${geist.variable} ${geistMono.variable}`}>
        <SiteHeader />
        <main>{children}</main>
        <ScrollReveal />
        <Analytics />
      </body>
    </html>
  );
}
