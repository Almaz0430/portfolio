import { motion } from "framer-motion";
import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";
import { MagneticButton } from "../MagneticButton";
import { LocalClock } from "../LocalClock";

const CONTACTS = [
  {
    label: "Эл. почта",
    value: "almaz.zh7@gmail.com",
    href: "mailto:almaz.zh7@gmail.com",
  },
  {
    label: "Телефон",
    value: "+7 (705) 709-07-65",
    href: "tel:+77057090765",
  },
  {
    label: "Telegram",
    value: "@almazsw",
    href: "https://t.me/almazsw",
  },
];

export function Contact() {
  return (
    <footer
      id="contact"
      className="relative w-full overflow-hidden bg-ink px-6 pb-12 pt-28 md:px-12 md:pb-16 md:pt-40"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-0 left-1/2 h-[60vmax] w-[60vmax] -translate-x-1/2 translate-y-1/3 rounded-full bg-[radial-gradient(circle,rgba(79,169,255,0.18)_0%,transparent_55%)] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1280px]">
        <Reveal>
          <SectionLabel index="07" title="Контакты" />
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="mt-12 font-display text-balance text-4xl font-medium leading-[0.95] tracking-tight text-bone md:mt-16 md:text-[clamp(3rem,6vw,7rem)]">
            Давайте создадим{" "}
            <span className="font-serif-italic font-normal italic text-gold">
              что-то
            </span>{" "}
            настоящее.
          </h2>
        </Reveal>

        <Reveal delay={0.18}>
          <p className="mt-8 max-w-xl text-balance font-sans text-base leading-relaxed text-bone/65 md:mt-10 md:text-lg">
            Открыт к удалённой работе, готов к переезду, отвечаю в течение
            дня. Расскажите о задаче, которую стоит быстро воплотить в жизнь.
          </p>
        </Reveal>

        <Reveal delay={0.28}>
          <div className="mt-10 flex flex-wrap items-center gap-3 md:mt-14">
            <MagneticButton as="a" href="mailto:almaz.zh7@gmail.com">
              Начать разговор
              <Arrow />
            </MagneticButton>
            <MagneticButton
              as="a"
              href="https://t.me/almazsw"
              className="border-transparent bg-transparent hover:border-bone/15 hover:bg-bone/[0.04]"
            >
              @almazsw
            </MagneticButton>
          </div>
        </Reveal>

        <RevealGroup
          className="mt-24 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-bone/10 bg-bone/10 md:mt-32 md:grid-cols-3"
          stagger={0.08}
        >
          {CONTACTS.map((contact) => (
            <RevealItem key={contact.label} className="bg-ink">
              <motion.a
                href={contact.href}
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                rel={contact.href.startsWith("http") ? "noreferrer" : undefined}
                whileHover={{ y: -2 }}
                className="group flex h-full flex-col justify-between gap-8 p-8 transition-colors duration-500 hover:bg-bone/[0.03] md:p-10"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-bone/45">
                  {contact.label}
                </span>
                <span className="flex items-end justify-between gap-4">
                  <span className="font-display text-2xl text-bone md:text-3xl">
                    {contact.value}
                  </span>
                  <Arrow />
                </span>
              </motion.a>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-24 flex flex-col gap-10 border-t border-bone/10 pt-10 md:mt-32 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <div className="font-display text-[clamp(5rem,18vw,18rem)] font-black uppercase leading-[0.82] tracking-ultra text-bone">
              Almaz<span className="text-gold">.</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-col gap-2 font-mono text-[11px] uppercase tracking-[0.32em] text-bone/45">
              <LocalClock className="text-bone/70" />
              <span>Астана — открыт к удалённой работе</span>
              <span>© {new Date().getFullYear()} Almaz Zhanat</span>
            </div>
          </Reveal>
        </div>
      </div>
    </footer>
  );
}

function Arrow() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      className="text-bone/55 transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-bone"
      aria-hidden="true"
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
