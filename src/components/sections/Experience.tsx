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
    period: "Сен 2025 — Апр 2026",
    location: "Казахстан",
    bullets: [
      "Разрабатывал и поддерживал библиотеки переиспользуемых компонентов с pixel-perfect точностью на всех устройствах.",
      "Создавал адаптивные и доступные UI-функции на HTML, CSS и TypeScript для веба и мобильных устройств.",
      "Интегрировал Codex и GitHub Copilot в ежедневный процесс: быстрее выпускал функции и сокращал объём шаблонного кода.",
      "Преобразовывал макеты Figma в готовые к продакшену интерфейсы вместе с дизайн-командой.",
      "Проводил code review и создавал общую документацию по фронтенду.",
    ],
  },
  {
    role: "Full-Stack Engineer",
    company: "HexNetGroup",
    period: "Май 2023 — Сен 2025",
    location: "Казахстан",
    bullets: [
      "Разработал полноценную систему видеоконференций на WebRTC: медиастриминг, сигналинг через Django Channels и низкая задержка.",
      "Устранил N+1-запросы к базе данных с помощью select_related / prefetch_related, ускорив выполнение запросов до 2×.",
      "Проектировал REST API для высоконагруженных модулей со стабильной синхронизацией данных между клиентом и сервером.",
      "Настроил Docker-контейнеризацию и CI/CD-пайплайны, сократив цикл выпуска функций примерно на 50%.",
      "Поддерживал архитектуру системы и API-документацию для команды разработки.",
    ],
  },
];

function RoleCard({ role, position }: { role: Role; position: number }) {
  return (
    <RevealItem y={36}>
      <div className="relative grid grid-cols-1 gap-10 border-t border-bone/10 py-12 md:grid-cols-12 md:gap-12 md:py-16">
        <div className="md:col-span-2">
          <div className="font-mono text-[11px] uppercase tracking-[0.32em] text-gold">
            0{position}
          </div>
        </div>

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

        <ul className="space-y-4 md:col-span-5 md:pt-2">
          {role.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex gap-4 text-balance text-sm leading-relaxed text-bone/70 md:text-base"
            >
              <span
                aria-hidden
                className="mt-2 block h-px w-4 shrink-0 bg-bone/30"
              />
              <span>{bullet}</span>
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
      className="relative w-full bg-ink/82 px-6 py-28 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-[1280px]">
      <Reveal>
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <SectionLabel index="03" title="Опыт" />
          <p className="max-w-md text-balance font-sans text-base text-bone/55 md:text-right">
            Две компании, два с половиной года и полная ответственность за
            функциональность от идеи до релиза.
          </p>
        </div>
      </Reveal>

      <RevealGroup className="mt-14 md:mt-20" stagger={0.15}>
        {ROLES.map((role, index) => (
          <RoleCard key={role.company} role={role} position={index + 1} />
        ))}
        <RevealItem>
          <div className="border-t border-bone/10" />
        </RevealItem>
      </RevealGroup>
      </div>
    </section>
  );
}
