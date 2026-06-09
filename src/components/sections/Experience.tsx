import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

type Role = {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
};

const ROLES: Role[] = [
  {
    role: "Frontend Engineer",
    company: "1R_Tech",
    period: "Sep 2025 — Apr 2026",
    location: "Kazakhstan",
    bullets: [
      "Built and maintained reusable component libraries — cross-device pixel-perfect accuracy.",
      "Delivered responsive, accessible UI features with HTML, CSS and TypeScript for web and mobile.",
      "Integrated Codex and GitHub Copilot into the daily workflow — faster feature delivery, less boilerplate.",
      "Translated Figma mockups into production-ready interfaces alongside the design team.",
      "Conducted code reviews and authored shared frontend documentation.",
    ],
  },
  {
    role: "Full-Stack Engineer",
    company: "HexNetGroup",
    period: "May 2023 — Sep 2025",
    location: "Kazakhstan",
    bullets: [
      "Built a full WebRTC video conferencing system — media streaming, Django Channels signaling, low latency.",
      "Resolved N+1 database queries with select_related / prefetch_related — up to 2× faster query execution.",
      "Designed REST APIs for high-load modules with stable client-server data sync.",
      "Set up Docker containerization and CI/CD pipelines — feature release cycle cut by ~50%.",
      "Maintained system architecture and API documentation for the engineering team.",
    ],
  },
];

function RoleCard({ role, position }: { role: Role; position: number }) {
  return (
    <RevealItem y={36}>
      <div className="relative grid grid-cols-1 gap-10 border-t border-bone/10 py-12 md:grid-cols-12 md:gap-12 md:py-16">
        {/* Position number */}
        <div className="md:col-span-2">
          <div className="font-mono text-[11px] uppercase tracking-[0.32em] text-gold">
            0{position}
          </div>
        </div>

        {/* Role + company */}
        <div className="md:col-span-5">
          <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-bone/45">
            {role.period} · {role.location}
          </div>
          <h3 className="mt-3 font-display text-3xl font-medium leading-[1.05] tracking-tight text-bone md:text-5xl">
            {role.role}
          </h3>
          <div className="mt-3 font-serif-italic text-2xl italic text-gold md:text-3xl">
            @ {role.company}
          </div>
        </div>

        {/* Bullets */}
        <ul className="space-y-4 md:col-span-5 md:pt-2">
          {role.bullets.map((b) => (
            <li
              key={b}
              className="flex gap-4 text-balance text-sm leading-relaxed text-bone/70 md:text-base"
            >
              <span
                aria-hidden
                className="mt-2 block h-px w-4 shrink-0 bg-bone/30"
              />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </RevealItem>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      className="relative w-full bg-ink px-6 py-28 md:px-12 md:py-40"
    >
      <Reveal>
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <SectionLabel index="03" title="Experience" />
          <p className="max-w-md text-balance font-sans text-base text-bone/55 md:text-right">
            Two companies, two and a half years, full ownership of features end
            to end.
          </p>
        </div>
      </Reveal>

      <RevealGroup className="mt-14 md:mt-20" stagger={0.15}>
        {ROLES.map((r, i) => (
          <RoleCard key={r.company} role={r} position={i + 1} />
        ))}
        <RevealItem>
          <div className="border-t border-bone/10" />
        </RevealItem>
      </RevealGroup>
    </section>
  );
}
