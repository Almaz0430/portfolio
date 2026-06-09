import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

const STEPS = [
  {
    n: "01",
    title: "Spec",
    body: "Define the outcome in natural language — what the user sees, what the system guarantees, what success looks like.",
  },
  {
    n: "02",
    title: "Scaffold",
    body: "Codex, Claude Code or Copilot draft the structure — components, routes, queries, infra — in minutes, not hours.",
  },
  {
    n: "03",
    title: "Review",
    body: "I own the architecture call. Diff every change, refine the spec, push back where the model is wrong.",
  },
  {
    n: "04",
    title: "Ship",
    body: "Tests, deploy, monitor. The loop closes at production, not at the IDE.",
  },
];

const TOOLS = [
  { group: "Daily IDE", items: "Codex · Claude Code · GitHub Copilot" },
  { group: "Prototyping", items: "Lovable · Bolt.new · v0.dev" },
  { group: "Models", items: "Claude · GPT · Gemini — switched per task" },
];

export function AIWorkflow() {
  return (
    <section
      id="workflow"
      className="relative w-full overflow-hidden bg-ink-deep px-6 py-28 md:px-12 md:py-40"
    >
      {/* Subtle backdrop accents */}
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute -top-1/4 left-1/2 h-[60vmax] w-[60vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,165,116,0.10)_0%,transparent_55%)] blur-3xl" />
      </div>

      <div className="relative">
        <Reveal>
          <SectionLabel index="04" title="AI-Native Workflow" />
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-10 max-w-5xl font-display text-balance text-4xl font-medium leading-[1.05] tracking-tight text-bone md:mt-14 md:text-7xl">
            Vibe coding{" "}
            <span className="font-serif-italic font-normal italic text-gold">
              end-to-end.
            </span>{" "}
            Not autocomplete — a full workflow shift.
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-8 max-w-2xl font-sans text-base leading-relaxed text-bone/65 md:mt-10 md:text-lg">
            In 2026, 92% of US developers use AI coding tools daily. I treat
            them as a first-class part of the engineering loop — defining
            problems clearly, letting agents draft, then reviewing,
            integrating and shipping. Speed without losing the architecture
            call.
          </p>
        </Reveal>

        {/* Steps */}
        <RevealGroup
          className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-bone/10 bg-bone/10 md:mt-24 md:grid-cols-4"
          stagger={0.1}
        >
          {STEPS.map((s) => (
            <RevealItem key={s.n} className="bg-ink-deep">
              <div className="flex h-full flex-col gap-6 p-8 md:p-10">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.32em]">
                  <span className="text-gold">{s.n}</span>
                  <span className="text-bone/35">step</span>
                </div>
                <div className="font-display text-3xl font-medium tracking-tight text-bone md:text-4xl">
                  {s.title}
                </div>
                <p className="text-balance text-sm leading-relaxed text-bone/65 md:text-base">
                  {s.body}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Tools + Impact split */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:mt-24 md:grid-cols-12 md:gap-20">
          {/* Tools */}
          <RevealGroup className="space-y-6 md:col-span-7" stagger={0.08}>
            {TOOLS.map((t) => (
              <RevealItem key={t.group}>
                <div className="grid grid-cols-1 gap-3 border-t border-bone/10 pt-6 md:grid-cols-12">
                  <div className="font-mono text-[11px] uppercase tracking-[0.32em] text-bone/45 md:col-span-3">
                    {t.group}
                  </div>
                  <div className="font-display text-xl text-bone md:col-span-9 md:text-2xl">
                    {t.items}
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          {/* Impact card */}
          <Reveal delay={0.1} className="md:col-span-5">
            <div className="relative flex h-full flex-col justify-between gap-10 rounded-2xl border border-bone/10 bg-gradient-to-br from-bone/[0.04] via-bone/[0.02] to-transparent p-8 md:p-10">
              <div className="font-mono text-[11px] uppercase tracking-[0.32em] text-bone/45">
                Impact
              </div>
              <div>
                <div className="font-display text-6xl font-medium leading-none tracking-tight text-bone md:text-8xl">
                  2–5
                  <span className="font-serif-italic font-normal italic text-gold">
                    ×
                  </span>
                </div>
                <div className="mt-4 max-w-xs text-balance text-sm leading-relaxed text-bone/65 md:text-base">
                  Faster shipping vs. traditional solo coding — industry
                  benchmark, matched in my day-to-day output.
                </div>
              </div>
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.32em] text-bone/35">
                <span>Spec → Scaffold</span>
                <span>→</span>
                <span>Review → Ship</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
