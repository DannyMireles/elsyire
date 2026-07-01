import type { Metadata } from "next";

import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Commission a piece or say hello to ${site.artist}.`,
};

export default function ContactPage() {
  return (
    <div className="shell pt-36 pb-8 md:pt-44">
      <SectionHeader
        eyebrow="Say hello"
        title="Let's make something for your wall"
        lede="Questions about a piece, or a commission in mind? Send a note — I read every one."
      />

      <div className="mt-16 grid gap-16 md:mt-20 md:grid-cols-[1fr_0.8fr] md:gap-24">
        <Reveal>
          <ContactForm />
        </Reveal>

        <Reveal delay={0.12}>
          <div className="space-y-12">
            <div>
              <p className="eyebrow">Email</p>
              <a
                href={`mailto:${site.email}`}
                className="link-underline mt-3 inline-block font-display text-2xl text-ink"
              >
                {site.email}
              </a>
            </div>

            <div>
              <p className="eyebrow">Find me</p>
              <ul className="mt-4 space-y-3">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-baseline justify-between gap-6 border-b border-ink/10 pb-3"
                    >
                      <span className="text-lg text-ink transition-colors group-hover:text-berry-deep">
                        {s.label}
                      </span>
                      <span className="text-sm text-ink-faint">{s.handle}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="eyebrow">Studio</p>
              <p className="mt-3 text-lg text-ink-soft">{site.location}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
