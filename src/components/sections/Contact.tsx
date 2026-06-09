import { motion } from "framer-motion";
import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";
import { MagneticButton } from "../MagneticButton";
import { LocalClock } from "../LocalClock";

const CONTACTS = [
  {
    label: "Email",
    value: "almaz.zh7@gmail.com",
    href: "mailto:almaz.zh7@gmail.com",
  },
  {
    label: "Phone",
    value: "+7 (705) 709-07-65",
    href: "tel:+77057090765",
  },
  {
    label: "Instagram",
    value: "@almazsw",
    href: "https://instagram.com/almazsw",
  },
];

export function Contact() {
  return (
    <footer
      id="contact"
      className="relative w-full overflow-hidden bg-ink px-6 pb-12 pt-28 md:px-12 md:pb-16 md:pt-40"
    >
      {/* Backdrop glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-0 left-1/2 h-[60vmax] w-[60vmax] -translate-x-1/2 translate-y-1/3 rounded-full bg-[radial-gradient(circle,rgba(212,165,116,0.18)_0%,transparent_55%)] blur-3xl" />
      </div>

      <div className="relative">
        <Reveal>
          <SectionLabel index="07" title="Contact" />
        </Reveal>

        {/* Hero CTA */}
        <Reveal delay={0.08}>
          <h2 className="mt-12 font-display text-balance text-5xl font-medium leading-[0.92] tracking-tight text-bone md:mt-16 md:text-[clamp(4rem,11vw,12rem)]">
            Let's build{" "}
            <span className="font-serif-italic font-normal italic text-gold">
              something
            </span>{" "}
            real.
          </h2>
        </Reveal>

        <Reveal delay={0.18}>
          <p className="mt-8 max-w-xl text-balance font-sans text-base leading-relaxed text-bone/65 md:mt-10 md:text-lg">
            Open to remote, ready to relocate, replying within a day. Pitch
            me a problem worth shipping fast.
          </p>
        </Reveal>

        <Reveal delay={0.28}>
          <div className="mt-10 flex flex-wrap items-center gap-3 md:mt-14">
            <MagneticButton as="a" href="mailto:almaz.zh7@gmail.com">
              Start a conversation
              <Arrow />
            </MagneticButton>
            <MagneticButton
              as="a"
              href="https://instagram.com/almazsw"
              className="border-transparent bg-transparent hover:border-bone/15 hover:bg-bone/[0.04]"
            >
              @almazsw
            </MagneticButton>
          </div>
        </Reveal>

        {/* Contact details grid */}
        <RevealGroup
          className="mt-24 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-bone/10 bg-bone/10 md:mt-32 md:grid-cols-3"
          stagger={0.08}
        >
          {CONTACTS.map((c) => (
            <RevealItem key={c.label} className="bg-ink">
              <motion.a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                whileHover={{ y: -2 }}
                className="group flex h-full flex-col justify-between gap-8 p-8 transition-colors duration-500 hover:bg-bone/[0.03] md:p-10"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-bone/45">
                  {c.label}
                </span>
                <span className="flex items-end justify-between gap-4">
                  <span className="font-display text-2xl text-bone md:text-3xl">
                    {c.value}
                  </span>
                  <Arrow />
                </span>
              </motion.a>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Signature row */}
        <div className="mt-24 flex flex-col gap-10 border-t border-bone/10 pt-10 md:mt-32 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <div className="font-display text-[clamp(5rem,18vw,18rem)] font-black uppercase leading-[0.82] tracking-ultra text-bone">
              Almaz<span className="text-gold">.</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-col gap-2 font-mono text-[11px] uppercase tracking-[0.32em] text-bone/45">
              <LocalClock className="text-bone/70" />
              <span>Astana — Open to remote</span>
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
