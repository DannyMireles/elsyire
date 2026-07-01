import type { Metadata, Viewport } from "next";
import { Fraunces, Jost, Caveat } from "next/font/google";
import "./globals.css";

import { ToastProvider } from "@/components/ui/toast";
import { site } from "@/lib/site";

// Elegant serif for display, clean geometric sans for everything else,
// and a soft brush hand for the wordmark.
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://elsyire.com"),
  title: {
    default: `${site.brand} — original paintings by ${site.artist}`,
    template: `%s · ${site.brand}`,
  },
  description: site.intro,
  openGraph: {
    title: `${site.brand} — original paintings by ${site.artist}`,
    description: site.intro,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f0e6",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jost.variable} ${caveat.variable}`}
    >
      <body className="antialiased">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
