"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import Logo from "./Logo";
import { site } from "@/lib/site";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";

const LINKS = [
  { label: "Work", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Frost the bar once the hero has scrolled past.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll (CSS + Lenis) while open and close on Escape.
  useEffect(() => {
    if (open) lockScroll();
    else unlockScroll();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`border-b transition-[background-color,border-color] duration-700 ${
          scrolled
            ? "border-ink/10 bg-paper/85 backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <nav className="shell flex items-center justify-between py-4 md:py-5">
          <Link href="/" className="text-[36px] md:text-[44px]" aria-label={`${site.brand} — home`}>
            <Logo />
          </Link>

          {/* Desktop links — Contact becomes the Commission CTA */}
          <ul className="hidden items-center gap-9 md:flex">
            {LINKS.filter((l) => l.href !== "/contact").map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`link-underline text-[0.9rem] transition-colors ${
                      active ? "text-berry" : "text-ink-soft hover:text-berry"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link href="/contact" className="btn-ghost btn-sm">
                Commission
              </Link>
            </li>
          </ul>

          {/* Mobile: open button */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="-mr-2 flex h-11 w-11 items-center justify-center text-ink md:hidden"
          >
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
              <path d="M4 8.5h18M4 17.5h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </nav>
      </div>

      {/* Mobile full-screen menu — above the header, with its own close (X). */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            data-lenis-prevent
            className="fixed inset-0 z-[60] flex h-[100dvh] flex-col bg-paper md:hidden"
            role="dialog"
            aria-modal="true"
          >
            {/* Overlay top bar mirrors the nav exactly, with a clear X */}
            <div className="shell flex items-center justify-between py-4">
              <Link href="/" onClick={() => setOpen(false)} className="text-[36px]" aria-label={`${site.brand} — home`}>
                <Logo />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="-mr-2 flex h-11 w-11 items-center justify-center text-ink"
              >
                <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
                  <path d="M6 6l14 14M20 6L6 20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* Links */}
            <nav className="shell flex flex-1 flex-col justify-center">
              {LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-ink/10 py-5 font-display text-5xl text-ink"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Socials + email */}
            <div className="shell flex flex-col gap-4 pb-[max(2rem,env(safe-area-inset-bottom))]">
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {site.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="eyebrow hover:text-berry"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
              <a href={`mailto:${site.email}`} className="text-sm text-ink-soft">
                {site.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
