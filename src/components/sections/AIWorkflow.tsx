import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

const STEPS = [
  {
    n: "01",
    title: "Архитектура",
    body: "Проектирую систему до начала разработки: роли пользователей, модели данных, API-контракты, интеграции и требования к производительности.",
  },
  {
    n: "02",
    title: "Бэкенд",
    body: "Разрабатываю надёжную серверную часть на Python, Django и Node.js: REST API, авторизация, бизнес-логика, интеграции и WebRTC.",
  },
  {
    n: "03",
    title: "Фронтенд",
    body: "Создаю быстрые адаптивные интерфейсы на Next.js, React и TypeScript — от дизайн-системы до сложных пользовательских сценариев.",
  },
  {
    n: "04",
    title: "Инфраструктура",
    body: "Настраиваю базы данных, хранилища, Docker, CI/CD, серверный деплой и мониторинг, чтобы продукт был готов к работе в продакшене.",
  },
];

const STACK = [
  {
    group: "Фронтенд",
    items: "Next.js · React · TypeScript · Tailwind CSS",
  },
  {
    group: "Бэкенд",
    items: "Python · Django · Node.js · REST API · WebRTC",
  },
  {
    group: "Данные и хранилища",
    items: "PostgreSQL · SQL · оптимизация запросов · object storage",
  },
  {
    group: "Инфраструктура",
    items: "AWS · Docker · CI/CD · Linux · server deploy",
  },
];

export function AIWorkflow() {
  return (
    <section
      id="workflow"
      className="relative w-full overflow-hidden bg-ink-deep/82 px-6 py-28 md:px-12 md:py-40"
    >
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute -top-1/4 left-1/2 h-[60vmax] w-[60vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(79,169,255,0.10)_0%,transparent_55%)] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1280px]">
        <Reveal>
          <SectionLabel index="04" title="AI NATIVE" />
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-10 max-w-5xl font-display text-balance text-4xl font-medium leading-[1.05] tracking-tight text-bone md:mt-14 md:text-7xl">
            Fullstack-разработка{" "}
            <span className="font-serif-italic font-normal italic text-gold">
              от архитектуры
            </span>{" "}
            до продакшена.
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-8 max-w-2xl font-sans text-base leading-relaxed text-bone/65 md:mt-10 md:text-lg">
            Беру на себя полный цикл создания веб-продукта: от проектирования
            архитектуры и API до интерфейса, базы данных, облачной
            инфраструктуры и релиза. AI-native подход помогает ускорять
            рутинные задачи, сохраняя инженерные решения и контроль качества
            за мной.
          </p>
        </Reveal>

        <RevealGroup
          className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-bone/10 bg-bone/10 md:mt-24 md:grid-cols-4"
          stagger={0.1}
        >
          {STEPS.map((step) => (
            <RevealItem key={step.n} className="bg-ink-deep">
              <div className="flex h-full flex-col gap-6 p-8 md:p-10">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.32em]">
                  <span className="text-gold">{step.n}</span>
                  <span className="text-bone/35">направление</span>
                </div>
                <div className="font-display text-3xl font-medium tracking-tight text-bone md:text-4xl">
                  {step.title}
                </div>
                <p className="text-balance text-sm leading-relaxed text-bone/65 md:text-base">
                  {step.body}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-16 grid grid-cols-1 gap-10 md:mt-24 md:grid-cols-12 md:gap-20">
          <RevealGroup className="space-y-6 md:col-span-7" stagger={0.08}>
            {STACK.map((item) => (
              <RevealItem key={item.group}>
                <div className="grid grid-cols-1 gap-3 border-t border-bone/10 pt-6 md:grid-cols-12">
                  <div className="font-mono text-[11px] uppercase tracking-[0.32em] text-bone/45 md:col-span-3">
                    {item.group}
                  </div>
                  <div className="font-display text-xl text-bone md:col-span-9 md:text-2xl">
                    {item.items}
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.1} className="md:col-span-5">
            <div className="relative flex h-full flex-col justify-between gap-10 rounded-2xl border border-bone/10 bg-gradient-to-br from-bone/[0.04] via-bone/[0.02] to-transparent p-8 md:p-10">
              <div className="font-mono text-[11px] uppercase tracking-[0.32em] text-bone/45">
                Полный цикл
              </div>
              <div>
                <div className="font-display text-6xl font-medium leading-none tracking-tight text-bone md:text-8xl">
                  E2E
                </div>
                <div className="mt-4 max-w-xs text-balance text-sm leading-relaxed text-bone/65 md:text-base">
                  Одна инженерная точка ответственности: согласованная работа
                  фронтенда, бэкенда, данных и инфраструктуры от первой задачи
                  до стабильного релиза.
                </div>
              </div>
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.32em] text-bone/35">
                <span>Архитектура → Бэкенд</span>
                <span>→</span>
                <span>Фронтенд → Продакшен</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
