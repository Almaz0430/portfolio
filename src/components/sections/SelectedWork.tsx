import { motion } from "framer-motion";
import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

type Project = {
  num: string;
  title: string;
  url: string;
  href: string;
  category: string;
  role: string;
  description: string;
  meta: string;
};

const PROJECTS: Project[] = [
  {
    num: "01",
    title: "Astana International University Portal",
    url: "aiu.kz",
    href: "https://aiu.kz",
    category: "Fullstack — Education",
    role: "End-to-end build",
    description:
      "Full end-to-end portal serving 11,000+ students. Custom backend architecture, frontend from scratch, educational tools and global academic cooperation features.",
    meta: "11,000+ students",
  },
  {
    num: "02",
    title: "Valik.kz",
    url: "valik.kz",
    href: "https://valik.kz",
    category: "E-commerce — Construction",
    role: "Frontend & integrations",
    description:
      "Multi-category marketplace automating sales and logistics for retail and wholesale clients across Kazakhstan. Complex catalog, order flow, supplier integrations.",
    meta: "National marketplace",
  },
  {
    num: "03",
    title: "ProjectManager.kz",
    url: "projectmanager.kz",
    href: "https://projectmanager.kz",
    category: "SaaS — Construction / BIM",
    role: "Fullstack",
    description:
      "Browser-based SaaS for real-time construction project management — task tracking, analytics and BIM model collaboration without desktop software.",
    meta: "Real-time + BIM",
  },
  {
    num: "04",
    title: "kaz-bpla.kz",
    url: "kaz-bpla.kz",
    href: "https://kaz-bpla.kz",
    category: "Corporate Web — Defense-tech",
    role: "Design + build",
    description:
      "Official web presence for a defense-tech company showcasing UAV detection and neutralization systems — EW and physical countermeasures.",
    meta: "Defense-grade brand",
  },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 250, damping: 24 }}
      className="group relative flex flex-col gap-8 overflow-hidden rounded-2xl border border-bone/10 bg-bone/[0.02] p-8 backdrop-blur-sm transition-colors duration-500 hover:border-bone/25 hover:bg-bone/[0.04] md:p-10"
    >
      {/* Top row: number + category */}
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.32em]">
        <span className="text-gold">{project.num}</span>
        <span className="text-bone/45">{project.category}</span>
      </div>

      {/* Title */}
      <div className="flex-1">
        <h3 className="font-display text-3xl font-medium leading-[1.02] tracking-tight text-bone md:text-5xl">
          {project.title}
        </h3>
        <p className="mt-5 max-w-prose text-balance text-sm leading-relaxed text-bone/65 md:text-base">
          {project.description}
        </p>
      </div>

      {/* Bottom row */}
      <div className="mt-2 flex items-end justify-between border-t border-bone/10 pt-6">
        <div className="flex flex-col gap-1 font-mono text-[10px] uppercase tracking-[0.22em] text-bone/45">
          <span>{project.role}</span>
          <span className="text-bone/70">{project.meta}</span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-bone/70 transition-colors duration-300 group-hover:text-bone">
          <span>{project.url}</span>
          <ArrowOut />
        </div>
      </div>

      {/* Hover sheen */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-0 bg-[radial-gradient(circle_at_70%_30%,rgba(212,165,116,0.12),transparent_55%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
    </motion.a>
  );
}

function ArrowOut() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
    >
      <path
        d="M3 11L11 3M11 3H4.5M11 3V9.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SelectedWork() {
  return (
    <section
      id="work"
      className="relative w-full bg-ink-deep px-6 py-28 md:px-12 md:py-40"
    >
      <Reveal>
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <SectionLabel index="02" title="Selected Work" />
          <p className="max-w-md text-balance font-sans text-base text-bone/55 md:text-right">
            Four production systems shipped across education, e-commerce, SaaS
            and defense.
          </p>
        </div>
      </Reveal>

      <RevealGroup
        className="mt-16 grid grid-cols-1 gap-5 md:mt-24 md:grid-cols-2 md:gap-6"
        stagger={0.1}
      >
        {PROJECTS.map((p) => (
          <RevealItem key={p.num}>
            <ProjectCard project={p} />
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
