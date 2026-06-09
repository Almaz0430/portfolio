import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

type Group = {
  label: string;
  items: string[];
  span: string;
  image: string;
};

// Unified moody-cinematic Unsplash set. Treated with grayscale + scrim, so
// the subject matter blends into one visual language regardless of topic.
const UNSPLASH_PARAMS = "?w=1200&q=70&auto=format&fit=crop";
const u = (id: string) => `https://images.unsplash.com/${id}${UNSPLASH_PARAMS}`;

const GROUPS: Group[] = [
  {
    label: "Frontend",
    items: ["Next.js", "React", "TypeScript", "HTML5", "CSS3", "Tailwind"],
    span: "md:col-span-7 md:row-span-2",
    // Dark blue / black fluid art blend
    image: u("photo-1608501821300-4f99e58bba77"),
  },
  {
    label: "Backend",
    items: ["Node.js", "Python", "Django", "REST API", "WebRTC"],
    span: "md:col-span-5",
    // Abstract black background with wavy linear patterns
    image: u("photo-1693648793394-0b76b7eb042e"),
  },
  {
    label: "Database",
    items: ["PostgreSQL", "SQL", "Query optimization"],
    span: "md:col-span-5",
    // Grey sand-wave texture with fluid movement
    image: u("photo-1533134486753-c833f0ed4866"),
  },
  {
    label: "DevOps",
    items: ["Docker", "CI/CD", "Git", "GitHub"],
    span: "md:col-span-4",
    // Black / green background with wavy lines
    image: u("photo-1710438399422-2fca27686bcd"),
  },
  {
    label: "Infrastructure",
    items: ["Linux", "AWS basics", "Server deploy"],
    span: "md:col-span-4",
    // Black & white wavy linear patterns
    image: u("photo-1709377058964-929af7f2d02f"),
  },
  {
    label: "Craft",
    items: ["Responsive design", "PWA", "Performance profiling"],
    span: "md:col-span-4",
    // Black & brown abstract painting detail
    image: u("photo-1556139930-c23fa4a4f934"),
  },
];

function StackCard({ group }: { group: Group }) {
  return (
    <RevealItem
      className={`group relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-2xl border border-bone/10 p-7 transition-colors duration-500 hover:border-bone/30 md:p-9 ${group.span}`}
    >
      {/* Background photo — base layer */}
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center opacity-60 transition-all duration-700 group-hover:scale-[1.05] group-hover:opacity-80"
        style={{
          backgroundImage: `url(${group.image})`,
          filter: "grayscale(55%) contrast(1.05) brightness(0.7)",
        }}
      />

      {/* Color-cast — gold + violet unifies all photos to brand palette */}
      <div
        aria-hidden
        className="absolute inset-0 mix-blend-overlay opacity-60 transition-opacity duration-700 group-hover:opacity-90"
        style={{
          background:
            "radial-gradient(circle at 75% 20%, rgba(212,165,116,0.45), transparent 55%), radial-gradient(circle at 10% 90%, rgba(91,58,168,0.35), transparent 55%)",
        }}
      />

      {/* Bottom-heavy dark scrim so chips stay legible on any image */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-ink-deep/95 via-ink-deep/55 to-ink-deep/20"
      />

      {/* Grain for cohesion with the rest of the site */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grain-overlay opacity-[0.16] mix-blend-overlay"
      />

      {/* Content layer — needs explicit z to stack above the absolute siblings */}
      <div className="relative z-10 font-mono text-[11px] uppercase tracking-[0.32em] text-bone/75">
        {group.label}
      </div>
      <ul className="relative z-10 flex flex-wrap gap-2.5">
        {group.items.map((item) => (
          <li
            key={item}
            className="rounded-full border border-bone/15 bg-ink/55 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-bone/90 backdrop-blur-md transition-colors duration-300 hover:border-gold/40 hover:bg-gold/[0.12] hover:text-gold"
          >
            {item}
          </li>
        ))}
      </ul>
    </RevealItem>
  );
}

export function TechStack() {
  return (
    <section
      id="stack"
      className="relative w-full bg-ink px-6 py-28 md:px-12 md:py-40"
    >
      <Reveal>
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <SectionLabel index="05" title="Tech Stack" />
          <p className="max-w-md text-balance font-sans text-base text-bone/55 md:text-right">
            Tools I reach for daily — chosen for shipping speed and long-term
            maintainability.
          </p>
        </div>
      </Reveal>

      <RevealGroup
        className="mt-16 grid auto-rows-fr grid-cols-1 gap-4 md:mt-20 md:grid-cols-12 md:gap-5"
        stagger={0.06}
      >
        {GROUPS.map((g) => (
          <StackCard key={g.label} group={g} />
        ))}
      </RevealGroup>
    </section>
  );
}
