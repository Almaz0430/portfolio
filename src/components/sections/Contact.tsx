import { motion } from "framer-motion";
import { MagneticButton } from "../MagneticButton";
import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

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
    <section
      id="contact"
      className="relative overflow-hidden bg-ink/82 px-6 pb-20 pt-28 md:px-12 md:pb-28 md:pt-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[32rem] bg-[radial-gradient(ellipse_at_50%_100%,rgba(79,169,255,0.32)_0%,rgba(79,169,255,0.12)_32%,transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-52 w-[70vw] max-w-4xl -translate-x-1/2 translate-y-1/2 rounded-full bg-gold/25 blur-3xl"
      />
      <div className="relative mx-auto max-w-[1280px]">
        <Reveal>
          <SectionLabel index="07" title="Контакты" />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-10 md:mt-14 md:grid-cols-12 md:items-end md:gap-16">
          <div className="md:col-span-7">
            <Reveal delay={0.08}>
              <h2 className="max-w-3xl font-display text-3xl font-medium leading-[0.95] tracking-tight text-bone md:text-[clamp(2.75rem,4.5vw,5.5rem)]">
                Есть идея?{" "}
                <span className="font-serif-italic font-normal italic text-gold">
                  Обсудим.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-balance font-sans text-base leading-relaxed text-bone/65 md:text-lg">
                Напишите в Telegram или на почту — отвечу в течение дня и
                предложу следующий шаг.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
                <MagneticButton
                  as="a"
                  href="https://t.me/almazsw"
                  className="border-gold bg-gold text-ink hover:border-gold/80 hover:bg-gold/90"
                >
                  Написать в Telegram
                  <Arrow />
                </MagneticButton>
                <MagneticButton
                  as="a"
                  href="mailto:almaz.zh7@gmail.com"
                  className="border-bone/20 bg-transparent text-bone hover:border-bone/40 hover:bg-bone/[0.05]"
                >
                  Написать на почту
                </MagneticButton>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.16} className="md:col-span-5">
            <a
              href="https://t.me/almazsw"
              target="_blank"
              rel="noreferrer"
              className="group relative block overflow-hidden rounded-2xl border border-bone/10 bg-bone/[0.03] p-7 transition-colors duration-500 hover:border-gold/45 hover:bg-bone/[0.05] md:p-9"
            >
              <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-gold/20 blur-3xl transition-transform duration-700 group-hover:scale-125" />
              <div className="relative flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-bone/50">
                <span>Быстрая связь</span>
                <span className="flex items-center gap-2 text-gold">
                  <span className="h-2 w-2 rounded-full bg-gold shadow-[0_0_16px_currentColor]" />
                  На связи
                </span>
              </div>
              <div className="relative mt-14 font-display text-4xl tracking-tight text-bone md:text-5xl">
                Telegram
              </div>
              <div className="relative mt-2 font-serif-italic text-2xl italic text-gold md:text-3xl">
                @almazsw
              </div>
              <div className="relative mt-8 flex items-center justify-between border-t border-bone/10 pt-5 font-mono text-[10px] uppercase tracking-[0.24em] text-bone/50">
                <span>Открыть чат</span>
                <Arrow />
              </div>
            </a>
          </Reveal>
        </div>

        <RevealGroup
          className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-bone/10 bg-bone/10 md:mt-24 md:grid-cols-3"
          stagger={0.08}
        >
          {CONTACTS.map((contact) => (
            <RevealItem key={contact.label} className="bg-ink">
              <motion.a
                href={contact.href}
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                rel={contact.href.startsWith("http") ? "noreferrer" : undefined}
                whileHover={{ y: -2 }}
                className="group flex h-full flex-col justify-between gap-8 p-7 transition-colors duration-500 hover:bg-bone/[0.03] md:p-9"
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
      </div>

    </section>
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
