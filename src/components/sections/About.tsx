import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

const STATS = [
  { value: "2+", label: "Years building production systems" },
  { value: "4", label: "Products launched end-to-end" },
  { value: "11k+", label: "Users served on a single platform" },
  { value: "2–5×", label: "Faster shipping vs. solo coding" },
];

export function About() {
  return (
    <section
      id="about"
      className="relative w-full bg-ink px-6 py-28 md:px-12 md:py-40"
    >
      <Reveal>
        <SectionLabel index="01" title="About" />
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-14 md:mt-20 md:grid-cols-12 md:gap-20">
        {/* Manifesto */}
        <div className="md:col-span-8">
          <Reveal delay={0.05}>
            <p className="font-display text-balance text-3xl font-medium leading-[1.1] tracking-tight text-bone md:text-5xl">
              Fullstack developer with{" "}
              <span className="font-serif-italic font-normal italic text-gold">
                two-plus years
              </span>{" "}
              shipping high-traffic web platforms across fintech, e-commerce
              and SaaS — end-to-end, from REST API architecture to
              pixel-perfect frontend.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-8 max-w-2xl font-sans text-base leading-relaxed text-bone/70 md:mt-10 md:text-lg">
              I run an AI-native workflow — Codex, Claude Code and GitHub
              Copilot are core tools, not occasional helpers. Tasks defined in
              natural language, AI scaffolds the code, I own architecture and
              quality. The result: faster time-to-market without giving up
              clarity.
            </p>
          </Reveal>
        </div>

        {/* Side meta */}
        <div className="md:col-span-4 md:pt-3">
          <Reveal delay={0.25}>
            <div className="space-y-6 border-l border-bone/10 pl-6 font-mono text-[11px] uppercase tracking-[0.22em]">
              <div>
                <div className="text-bone/40">Based in</div>
                <div className="mt-1 text-bone">Astana, Kazakhstan</div>
              </div>
              <div>
                <div className="text-bone/40">Status</div>
                <div className="mt-1 text-bone">
                  Open to remote · Ready to relocate
                </div>
              </div>
              <div>
                <div className="text-bone/40">Focus</div>
                <div className="mt-1 text-bone">
                  Next.js · Python · WebRTC · AI-assisted dev
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Stats */}
      <RevealGroup
        className="mt-20 grid grid-cols-2 gap-y-12 border-t border-bone/10 pt-14 md:mt-28 md:grid-cols-4 md:gap-x-10"
        stagger={0.1}
      >
        {STATS.map((s) => (
          <RevealItem key={s.label} y={20}>
            <div className="flex flex-col gap-2">
              <span className="font-display text-5xl font-medium tracking-tight text-bone md:text-7xl">
                {s.value}
              </span>
              <span className="max-w-[16ch] text-balance font-mono text-[10px] uppercase tracking-[0.22em] text-bone/55 md:text-[11px]">
                {s.label}
              </span>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
