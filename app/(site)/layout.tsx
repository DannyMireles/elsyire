import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PaintCursor from "@/components/PaintCursor";
import SmoothScroll from "@/components/SmoothScroll";

/** The public site chrome: smooth scroll, paint cursor, nav and footer. */
export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SmoothScroll />
      <PaintCursor />
      <Nav />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
