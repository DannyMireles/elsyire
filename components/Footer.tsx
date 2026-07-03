import Link from "next/link";

import Logo from "./Logo";
import Reveal from "./Reveal";
import { site } from "@/lib/site";

const NAV = [
  { label: "Work", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-28 border-t border-ink/10 bg-paper-deep/50 md:mt-36">
      <div className="shell pb-10 pt-16 md:pt-20">
        <Reveal>
          <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr] md:gap-16">
            {/* Brand */}
            <div className="max-w-sm">
              <Link href="/" className="text-[42px]" aria-label={`${site.brand} — home`}>
                <Logo />
              </Link>
              <p className="mt-5 leading-relaxed text-ink-soft">{site.tagline}</p>
            </div>

            {/* Explore */}
            <nav className="flex flex-col gap-3" aria-label="Footer">
              <span className="eyebrow mb-1">Explore</span>
              {NAV.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="link-underline w-fit text-[0.95rem] text-ink-soft transition-colors hover:text-berry"
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            {/* Elsewhere */}
            <div className="flex flex-col gap-3">
              <span className="eyebrow mb-1">Elsewhere</span>
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline w-fit text-[0.95rem] text-ink-soft transition-colors hover:text-berry"
                >
                  {s.label}
                </a>
              ))}
              <a
                href={`mailto:${site.email}`}
                className="link-underline mt-1 w-fit text-[0.95rem] text-ink-soft transition-colors hover:text-berry"
              >
                {site.email}
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 flex flex-col gap-2 border-t border-ink/10 pt-6 text-[0.8rem] text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {site.brand}. All works © {site.artist}.
          </span>
          <span className="font-hand text-[1.35rem] leading-none text-berry">painted slowly</span>
        </div>
      </div>
    </footer>
  );
}
