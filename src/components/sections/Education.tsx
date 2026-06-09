import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

const LANGUAGES = [
  { lang: "Kazakh", level: "Native", bars: 5 },
  { lang: "Russian", level: "Native", bars: 5 },
  { lang: "English", level: "B1 — B2", bars: 3 },
];

export function Education() {
  return (
    <section
      id="education"
      className="relative w-full bg-ink-deep px-6 py-28 md:px-12 md:py-40"
    >
      <Reveal>
        <SectionLabel index="06" title="Education & Languages" />
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-16 md:mt-20 md:grid-cols-12 md:gap-20">
        {/* Education */}
        <div className="md:col-span-7">
          <Reveal delay={0.05}>
            <div className="font-mono text-[11px] uppercase tracking-[0.32em] text-bone/45">
              Sep 2022 — 2026 · Astana, Kazakhstan
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <h3 className="mt-5 font-display text-3xl font-medium leading-[1.05] tracking-tight text-bone md:text-5xl">
              Astana International University
            </h3>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-bone/65 md:text-lg">
              <span className="font-serif-italic italic text-gold">
                Bachelor
              </span>{" "}
              — Information Technology / Data Science. Foundations in
              algorithms, systems, data and product engineering.
            </p>
          </Reveal>
        </div>

        {/* Languages */}
        <div className="md:col-span-5">
          <Reveal delay={0.1}>
            <div className="font-mono text-[11px] uppercase tracking-[0.32em] text-bone/45">
              Spoken
            </div>
          </Reveal>

          <RevealGroup className="mt-6 space-y-5" stagger={0.08}>
            {LANGUAGES.map((l) => (
              <RevealItem key={l.lang}>
                <div className="flex items-center justify-between gap-6 border-t border-bone/10 py-4">
                  <div className="flex flex-col">
                    <span className="font-display text-2xl text-bone md:text-3xl">
                      {l.lang}
                    </span>
                    <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.32em] text-bone/45">
                      {l.level}
                    </span>
                  </div>
                  <div className="flex gap-1.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className={`block h-2.5 w-2.5 rounded-full ${
                          i < l.bars ? "bg-gold" : "bg-bone/15"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
