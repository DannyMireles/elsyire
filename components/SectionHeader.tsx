import Reveal from "./Reveal";

/** Eyebrow + display heading + optional lede — the shared page/section intro. */
export default function SectionHeader({
  eyebrow,
  title,
  lede,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  align?: "left" | "center";
}) {
  const centered = align === "center";
  return (
    <Reveal>
      <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="mt-4 text-[clamp(2rem,5vw,3.5rem)] text-ink">{title}</h2>
        {lede && (
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">{lede}</p>
        )}
      </div>
    </Reveal>
  );
}
