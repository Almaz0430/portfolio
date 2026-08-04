import { AnimatePresence, motion } from "framer-motion";
import { useState, type ReactNode } from "react";

type Work = {
  company: string;
  role: string;
  dates: string;
  description: string;
  monogram: string;
};

type Project = {
  title: string;
  href: string;
  dates: string;
  description: string;
  tags: string[];
  accent: string;
};

const WORK: Work[] = [
  {
    company: "1R_Tech",
    role: "Frontend Engineer",
    dates: "Сен 2025 — Апр 2026",
    monogram: "1R",
    description:
      "Разрабатывал переиспользуемые интерфейсные компоненты и адаптивные веб-функции на TypeScript. Превращал макеты Figma в production-ready UI, проводил code review и поддерживал документацию фронтенда.",
  },
  {
    company: "HexNetGroup",
    role: "Fullstack Engineer",
    dates: "Май 2023 — Сен 2025",
    monogram: "HN",
    description:
      "Создавал веб-продукты от интерфейса до API и базы данных: WebRTC-видеосвязь, Django Channels, REST API и PostgreSQL. Настраивал Docker и CI/CD, оптимизировал запросы и поддерживал архитектуру системы.",
  },
];

const SKILLS = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Python",
  "Django",
  "REST API",
  "WebRTC",
  "PostgreSQL",
  "Docker",
  "CI/CD",
  "AWS",
  "Git",
];

const PROJECTS: Project[] = [
  {
    title: "Astana International University Portal",
    href: "https://aiu.kz",
    dates: "Образовательная платформа",
    description:
      "Портал для 11 000+ студентов: фронтенд, серверная логика и инструменты для учебного процесса и международного сотрудничества.",
    tags: ["Next.js", "Django", "PostgreSQL", "REST API"],
    accent: "from-sky-500/60 via-blue-700/50 to-slate-950",
  },
  {
    title: "Valik.kz",
    href: "https://valik.kz",
    dates: "E-commerce",
    description:
      "Многокатегорийный маркетплейс со сложным каталогом, оформлением заказов и интеграциями для розничных и оптовых клиентов.",
    tags: ["React", "TypeScript", "API", "E-commerce"],
    accent: "from-indigo-500/60 via-violet-800/50 to-slate-950",
  },
  {
    title: "ProjectManager.kz",
    href: "https://projectmanager.kz",
    dates: "SaaS · Строительство",
    description:
      "Браузерный сервис для управления строительными проектами: задачи, аналитика, совместная работа и процессы вокруг BIM-моделей.",
    tags: ["Next.js", "Python", "PostgreSQL", "Docker"],
    accent: "from-cyan-500/55 via-teal-800/45 to-slate-950",
  },
  {
    title: "kaz-bpla.kz",
    href: "https://kaz-bpla.kz",
    dates: "Корпоративный сайт",
    description:
      "Сайт компании из сферы defense-tech с ясной подачей продуктовых направлений и технологических решений.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    accent: "from-blue-500/55 via-slate-800/60 to-slate-950",
  },
];

const fade = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0 },
};

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={fade}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function HomeIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z" /><path d="M9 21v-7h6v7" /></svg>;
}

function TelegramIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.7 3.4a1 1 0 0 0-1.04-.16L2.9 10.13a1 1 0 0 0 .1 1.88l4.34 1.44 1.5 4.86a1 1 0 0 0 1.73.36l2.55-3.1 4.68 3.43a1 1 0 0 0 1.57-.6l3.5-13.85a1 1 0 0 0-1.17-1.16ZM9.03 12.76l8.82-5.43-7.1 6.85-.28 2.4-1.44-4.65Z" /></svg>;
}

function MailIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>;
}

function ProjectsIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 9 18 0M8 5v4" /></svg>;
}

function SunIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>;
}

function MoonIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A8.7 8.7 0 1 1 11.2 3 6.8 6.8 0 0 0 21 12.8Z" /></svg>;
}

function ProjectPreview({ project }: { project: Project }) {
  return (
    <a href={project.href} target="_blank" rel="noreferrer" className="group block h-48 overflow-hidden">
      <div className={`relative flex h-full items-end overflow-hidden bg-gradient-to-br ${project.accent} p-5`}>
        <img src="/background.png" alt="" className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-screen transition duration-500 group-hover:scale-105 group-hover:opacity-40" />
        <div className="relative rounded-md border border-white/20 bg-slate-950/45 px-3 py-2 text-xs font-medium text-white backdrop-blur-sm">{project.title}</div>
      </div>
    </a>
  );
}

function App() {
  const [openWork, setOpenWork] = useState<string | null>(null);
  const [dark, setDark] = useState(false);

  return (
    <div className={`portfolio-shell ${dark ? "dark" : ""}`}>
      <div aria-hidden="true" className="portfolio-grid" />
      <main className="portfolio-main">
        <section id="home" className="space-y-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <div className="order-2 flex flex-col gap-2 md:order-1">
              <Reveal delay={0.04}>
                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">Привет, я Алмаз</h1>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="max-w-[600px] text-base text-muted-foreground md:text-lg lg:text-xl">Fullstack Engineer из Астаны. Создаю надёжные веб-продукты — от интерфейса до API, базы данных и инфраструктуры.</p>
              </Reveal>
            </div>
            <Reveal delay={0.04} className="order-1 md:order-2">
              <div className="avatar-ring">
                <img className="avatar-photo" src="/photo.jpg" alt="Алмаз Жанат" />
              </div>
            </Reveal>
          </div>
        </section>

        <section id="about" className="section-block">
          <Reveal delay={0.12}><h2 className="section-title">Обо мне</h2></Reveal>
          <Reveal delay={0.16}>
            <p className="copy">Fullstack-разработчик с опытом создания production-систем для образования, e-commerce и SaaS. Проектирую фронтенд на React и Next.js, строю бэкенд на Python/Django, работаю с REST API, PostgreSQL, Docker, CI/CD и облачными хранилищами. Использую AI-native подход как ускоритель разработки, сохраняя ответственность за архитектуру, качество и результат.</p>
          </Reveal>
        </section>

        <section id="work" className="section-block">
          <Reveal delay={0.2}><h2 className="section-title">Опыт работы</h2></Reveal>
          <div className="mt-6 grid gap-6">
            {WORK.map((work, index) => {
              const isOpen = openWork === work.company;
              return (
                <Reveal key={work.company} delay={0.24 + index * 0.05}>
                  <article className="work-item">
                    <button type="button" onClick={() => setOpenWork(isOpen ? null : work.company)} className="work-trigger" aria-expanded={isOpen}>
                      <span className="work-company"><span className="company-mark">{work.monogram}</span><span><span className="work-name">{work.company}</span><span className="work-role">{work.role}</span></span></span>
                      <span className="work-dates">{work.dates}</span>
                      <span className="work-chevron"><Chevron open={isOpen} /></span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="work-description">{work.description}</motion.p>}
                    </AnimatePresence>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section id="education" className="section-block">
          <Reveal delay={0.25}><h2 className="section-title">Образование</h2></Reveal>
          <Reveal delay={0.3}>
            <a href="https://aiu.kz" target="_blank" rel="noreferrer" className="education-link group">
              <span className="company-mark school-mark">AIU</span>
              <span className="min-w-0 flex-1"><span className="work-name">Astana International University <ArrowUpRight className="inline-block h-3.5 w-3.5 align-[-1px] opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" /></span><span className="work-role">Бакалавриат · Информационные технологии / Data Science</span></span>
              <span className="work-dates">2022 — 2026</span>
            </a>
          </Reveal>
        </section>

        <section id="skills" className="section-block">
          <Reveal delay={0.3}><h2 className="section-title">Навыки</h2></Reveal>
          <div className="mt-4 flex flex-wrap gap-2">
            {SKILLS.map((skill, index) => <Reveal key={skill} delay={0.32 + index * 0.025}><span className="skill-chip"><span className="skill-dot" />{skill}</span></Reveal>)}
          </div>
        </section>

        <section id="projects" className="section-block projects-section">
          <Reveal delay={0.35}>
            <div className="section-badge-line"><span /><b>Проекты</b><span /></div>
            <div className="mt-4 text-center"><h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Избранные работы</h2><p className="mx-auto mt-3 max-w-xl text-balance text-muted-foreground md:text-lg">Несколько веб-продуктов, в которых я отвечал за реализацию от идеи до запуска.</p></div>
          </Reveal>
          <div className="mt-8 grid auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2">
            {PROJECTS.map((project, index) => (
              <Reveal key={project.title} delay={0.4 + index * 0.05} className="h-full">
                <article className="project-card">
                  <ProjectPreview project={project} />
                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <div className="flex items-start justify-between gap-3"><div><h3 className="font-semibold">{project.title}</h3><p className="mt-1 text-xs text-muted-foreground">{project.dates}</p></div><a href={project.href} target="_blank" rel="noreferrer" className="external-link" aria-label={`Открыть ${project.title}`}><ArrowUpRight className="h-4 w-4" /></a></div>
                    <p className="flex-1 text-xs leading-relaxed text-muted-foreground">{project.description}</p>
                    <div className="mt-auto flex flex-wrap gap-1">{project.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}</div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="contact" className="section-block pb-6">
          <Reveal delay={0.45}>
            <div className="contact-card">
              <span className="contact-label">Контакты</span>
              <div className="contact-grid" aria-hidden="true" />
              <div className="relative flex flex-col items-center gap-4 text-center"><h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Будем на связи</h2><p className="max-w-lg text-balance text-muted-foreground">Напишите в <a href="https://t.me/almazsw" target="_blank" rel="noreferrer" className="contact-anchor">Telegram</a> с кратким описанием задачи — отвечу при первой возможности.</p><a className="contact-email" href="mailto:almaz.zh7@gmail.com">almaz.zh7@gmail.com</a></div>
            </div>
          </Reveal>
        </section>
      </main>

      <nav className="portfolio-dock" aria-label="Навигация">
        <a href="#home" title="Главная" aria-label="Главная"><HomeIcon /></a>
        <a href="https://t.me/almazsw" target="_blank" rel="noreferrer" title="Telegram" aria-label="Telegram"><TelegramIcon /></a>
        <a href="mailto:almaz.zh7@gmail.com" title="Эл. почта" aria-label="Эл. почта"><MailIcon /></a>
        <a href="#projects" title="Проекты" aria-label="Проекты"><ProjectsIcon /></a>
        <span className="dock-divider" />
        <button type="button" onClick={() => setDark((value) => !value)} title="Сменить тему" aria-label="Сменить тему">{dark ? <SunIcon /> : <MoonIcon />}</button>
      </nav>
    </div>
  );
}

export default App;
