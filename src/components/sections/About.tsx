import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

const STATS = [
  { value: "2+", label: "Лет разработки production-систем" },
  { value: "4", label: "Продукта запущено под ключ" },
  { value: "11k+", label: "Пользователей на одной платформе" },
  { value: "2–5×", label: "Быстрее выход в прод, чем в одиночку" },
];

export function About() {
  return (
    <section
      id="about"
      className="relative w-full bg-ink/82 px-6 py-28 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-[1280px]">
      <Reveal>
        <SectionLabel index="01" title="Обо мне" />
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-14 md:mt-20 md:grid-cols-12 md:gap-20">
        <div className="md:col-span-8">
          <Reveal delay={0.05}>
            <p className="font-display text-balance text-3xl font-medium leading-[1.1] tracking-tight text-bone md:text-5xl">
              Fullstack-разработчик с{" "}
              <span className="font-serif-italic font-normal italic text-gold">
                более чем двумя годами опыта
              </span>{" "}
              в создании высоконагруженных веб-платформ для финтеха,
              e-commerce и SaaS — под ключ, от архитектуры REST API до
              pixel-perfect фронтенда.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-8 max-w-2xl font-sans text-base leading-relaxed text-bone/70 md:mt-10 md:text-lg">
              Работаю с AI-native подходом: Codex, Claude Code и GitHub
              Copilot — основные инструменты, а не редкие помощники. Задачи
              формулируются на естественном языке, ИИ создаёт каркас кода, а
              архитектура и качество остаются под моим контролем. Результат —
              более быстрый выход на рынок без потери ясности.
            </p>
          </Reveal>
        </div>

        <div className="md:col-span-4 md:pt-3">
          <Reveal delay={0.25}>
            <div className="space-y-6 border-l border-bone/10 pl-6 font-mono text-[11px] uppercase tracking-[0.22em]">
              <div>
                <div className="text-bone/40">Город</div>
                <div className="mt-1 text-bone">Астана, Казахстан</div>
              </div>
              <div>
                <div className="text-bone/40">Статус</div>
                <div className="mt-1 text-bone">
                  Открыт к удалённой работе · Готов к переезду
                </div>
              </div>
              <div>
                <div className="text-bone/40">Фокус</div>
                <div className="mt-1 text-bone">
                  Next.js · Python · WebRTC · AI-assisted разработка
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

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
      </div>
    </section>
  );
}
