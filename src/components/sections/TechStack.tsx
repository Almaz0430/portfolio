import { TiltCard } from "../unlumen-ui/tilt-card";
import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

type Group = {
  label: string;
  items: string[];
  span: string;
  image: string;
};

const UNSPLASH_PARAMS = "?w=1200&q=70&auto=format&fit=crop";
const u = (id: string) => `https://images.unsplash.com/${id}${UNSPLASH_PARAMS}`;

const GROUPS: Group[] = [
  {
    label: "Фронтенд",
    items: ["Next.js", "React", "TypeScript", "HTML5", "CSS3", "Tailwind"],
    span: "md:col-span-7 md:row-span-2",
    image: u("photo-1608501821300-4f99e58bba77"),
  },
  {
    label: "Бэкенд",
    items: ["Node.js", "Python", "Django", "REST API", "WebRTC"],
    span: "md:col-span-5",
    image: u("photo-1693648793394-0b76b7eb042e"),
  },
  {
    label: "Базы данных",
    items: ["PostgreSQL", "SQL", "Оптимизация запросов"],
    span: "md:col-span-5",
    image: u("photo-1533134486753-c833f0ed4866"),
  },
  {
    label: "DevOps",
    items: ["Docker", "CI/CD", "Git", "GitHub"],
    span: "md:col-span-4",
    image: u("photo-1710438399422-2fca27686bcd"),
  },
  {
    label: "Инфраструктура",
    items: ["Linux", "Базовые знания AWS", "Деплой серверов"],
    span: "md:col-span-4",
    image: u("photo-1709377058964-929af7f2d02f"),
  },
  {
    label: "Практики",
    items: ["Адаптивный дизайн", "PWA", "Профилирование производительности"],
    span: "md:col-span-4",
    image: u("photo-1556139930-c23fa4a4f934"),
  },
];

function StackCard({ group }: { group: Group }) {
  return (
    <RevealItem className={`h-full ${group.span}`}>
      <TiltCard
        title={group.label}
        tiltProps={{
          rotationFactor: 6,
          springOptions: { stiffness: 180, damping: 18, mass: 0.7 },
        }}
        className="relative h-full min-h-[260px] rounded-2xl border-bone/10 bg-ink-deep text-bone hover:scale-100 hover:border-bone/30 hover:shadow-none sm:h-full md:h-full [&_h2]:relative [&_h2]:z-20 [&_h2]:font-mono [&_h2]:text-[11px] [&_h2]:uppercase [&_h2]:tracking-[0.32em] [&_h2]:text-bone/75"
      >
        <div
          aria-hidden
          className="absolute inset-0 z-0 bg-cover bg-center opacity-60 transition-all duration-700 group-hover:scale-[1.05] group-hover:opacity-80"
          style={{
            backgroundImage: `url(${group.image})`,
            filter: "grayscale(55%) contrast(1.05) brightness(0.7)",
          }}
        />

        <div
          aria-hidden
          className="absolute inset-0 z-0 mix-blend-overlay opacity-60 transition-opacity duration-700 group-hover:opacity-90"
          style={{
            background:
              "radial-gradient(circle at 75% 20%, rgba(79,169,255,0.45), transparent 55%), radial-gradient(circle at 10% 90%, rgba(37,96,180,0.25), transparent 55%)",
          }}
        />

        <div
          aria-hidden
          className="absolute inset-0 z-0 bg-gradient-to-t from-ink-deep/95 via-ink-deep/55 to-ink-deep/20"
        />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 grain-overlay opacity-[0.16] mix-blend-overlay"
        />

        <ul className="relative z-20 mt-auto flex flex-wrap gap-2.5">
          {group.items.map((item) => (
            <li
              key={item}
              className="rounded-full border border-bone/15 bg-ink/55 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-bone/90 backdrop-blur-md transition-colors duration-300 hover:border-gold/40 hover:bg-gold/[0.12] hover:text-gold"
            >
              {item}
            </li>
          ))}
        </ul>
      </TiltCard>
    </RevealItem>
  );
}

export function TechStack() {
  return (
    <section
      id="stack"
      className="relative w-full bg-ink/82 px-6 py-28 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-[1280px]">
      <Reveal>
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <SectionLabel index="05" title="Технологии" />
          <p className="max-w-md text-balance font-sans text-base text-bone/55 md:text-right">
            Инструменты, которыми я пользуюсь каждый день: выбраны для
            быстрой разработки и долгосрочной поддержки.
          </p>
        </div>
      </Reveal>

      <RevealGroup
        className="mt-16 grid auto-rows-fr grid-cols-1 gap-4 md:mt-20 md:grid-cols-12 md:gap-5"
        stagger={0.06}
      >
        {GROUPS.map((group) => (
          <StackCard key={group.label} group={group} />
        ))}
      </RevealGroup>
      </div>
    </section>
  );
}
