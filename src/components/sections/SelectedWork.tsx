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
    category: "Fullstack — Образование",
    role: "Разработка под ключ",
    description:
      "Полноценный портал для 11 000+ студентов. Кастомная архитектура бэкенда, фронтенд с нуля, образовательные инструменты и функции для международного академического сотрудничества.",
    meta: "11 000+ студентов",
  },
  {
    num: "02",
    title: "Valik.kz",
    url: "valik.kz",
    href: "https://valik.kz",
    category: "E-commerce — Строительство",
    role: "Фронтенд и интеграции",
    description:
      "Многокатегорийный маркетплейс, автоматизирующий продажи и логистику для розничных и оптовых клиентов по всему Казахстану. Сложный каталог, оформление заказов и интеграции с поставщиками.",
    meta: "Национальный маркетплейс",
  },
  {
    num: "03",
    title: "ProjectManager.kz",
    url: "projectmanager.kz",
    href: "https://projectmanager.kz",
    category: "SaaS — Строительство / BIM",
    role: "Fullstack",
    description:
      "Браузерный SaaS для управления строительными проектами в реальном времени: отслеживание задач, аналитика и совместная работа с BIM-моделями без десктопного ПО.",
    meta: "Реальное время + BIM",
  },
  {
    num: "04",
    title: "kaz-bpla.kz",
    url: "kaz-bpla.kz",
    href: "https://kaz-bpla.kz",
    category: "Корпоративный сайт — Defense-tech",
    role: "Дизайн и разработка",
    description:
      "Официальный сайт компании из сферы defense-tech, представляющий системы обнаружения и нейтрализации БПЛА: радиоэлектронные и физические средства противодействия.",
    meta: "Бренд для оборонной отрасли",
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
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.32em]">
        <span className="text-gold">{project.num}</span>
        <span className="text-bone/45">{project.category}</span>
      </div>

      <div className="flex-1">
        <h3 className="font-display text-3xl font-medium leading-[1.02] tracking-tight text-bone md:text-5xl">
          {project.title}
        </h3>
        <p className="mt-5 max-w-prose text-balance text-sm leading-relaxed text-bone/65 md:text-base">
          {project.description}
        </p>
      </div>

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

      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-0 bg-[radial-gradient(circle_at_70%_30%,rgba(79,169,255,0.12),transparent_55%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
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
      className="relative w-full bg-ink-deep/82 px-6 py-28 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-[1280px]">
      <Reveal>
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <SectionLabel index="02" title="Избранные проекты" />
          <p className="max-w-md text-balance font-sans text-base text-bone/55 md:text-right">
            Четыре production-системы, запущенные в образовании, e-commerce,
            SaaS и оборонной отрасли.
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
      </div>
    </section>
  );
}
