import Link from "next/link";

import Logo from "./Logo";
import Reveal from "./Reveal";
import { site } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-32 border-t border-ink/10 bg-paper-deep/60">
      <div className="shell py-20">
        <Reveal>
          <div className="flex flex-col gap-14 md:flex-row md:items-end md:justify-between">
            <div className="max-w-md">
              <Link href="/" className="text-[44px] md:text-[52px]" aria-label={`${site.brand} — home`}>
                <Logo />
              </Link>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                {site.tagline}
              </p>
              <p className="mt-2 text-sm text-ink-faint">
                Paintings by {site.artist} · {site.location}
              </p>
            </div>

            <div className="flex flex-col gap-8 sm:flex-row sm:gap-16">
              <nav className="flex flex-col gap-3">
                <span className="eyebrow mb-1">Explore</span>
                {[
                  { label: "Work", href: "/gallery" },
                  { label: "About", href: "/about" },
                  { label: "Contact", href: "/contact" },
                ].map((l) => (
                  <Link key={l.href} href={l.href} className="link-underline w-fit text-ink-soft hover:text-berry">
                    {l.label}
                  </Link>
                ))}
              </nav>

              <div className="flex flex-col gap-3">
                <span className="eyebrow mb-1">Elsewhere</span>
                {site.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline w-fit text-ink-soft hover:text-berry"
                  >
                    {s.label}
                  </a>
                ))}
                <a
                  href={`mailto:${site.email}`}
                  className="link-underline mt-1 w-fit text-ink-soft hover:text-berry"
                >
                  {site.email}
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col gap-2 border-t border-ink/10 pt-8 text-sm text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {site.brand}. All works © {site.artist}.
          </span>
          <span className="font-hand text-2xl text-berry">painted slowly</span>
        </div>
      </div>
    </footer>
  );
}
