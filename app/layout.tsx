import type { Metadata, Viewport } from "next";
import { Alex_Brush, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

import { ToastProvider } from "@/components/ui/toast";
import { site } from "@/lib/site";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const alexBrush = Alex_Brush({
  subsets: ["latin"],
  variable: "--font-alex-brush",
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://elsyaria.com"),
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
  themeColor: "#f7f1e8",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${alexBrush.variable}`}
    >
      <body className="antialiased">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
