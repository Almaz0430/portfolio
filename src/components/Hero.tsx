import { motion } from "framer-motion";
import { MagneticButton } from "./MagneticButton";
import { LocalClock } from "./LocalClock";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-ink/82 text-bone">
      <div className="relative h-[56svh] min-h-[380px] max-h-[680px] w-full overflow-hidden">
        <img
          src="/background.png"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: easeOutExpo }}
        className="absolute inset-x-0 top-0 z-20 border-b border-bone/10 bg-ink/85 px-6 py-4 text-bone backdrop-blur-md md:px-12 md:py-5"
      >
        <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em]">
            Almaz Zhanat
          </div>

          <nav className="hidden items-center gap-9 font-mono text-[11px] uppercase tracking-[0.22em] text-bone/55 md:flex">
            <a className="cursor-pointer transition-colors hover:text-bone">Проекты</a>
            <a className="cursor-pointer transition-colors hover:text-bone">Обо мне</a>
            <a className="cursor-pointer transition-colors hover:text-bone">Подход</a>
            <a className="cursor-pointer transition-colors hover:text-bone">Контакты</a>
          </nav>

          <LocalClock className="font-mono text-[11px] uppercase tracking-[0.22em] text-bone/70" />
        </div>
      </motion.div>

      <div className="border-t border-bone/10">
        <div className="mx-auto grid max-w-[1376px] grid-cols-1 gap-12 px-6 py-16 md:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.65fr)] md:items-end md:gap-16 md:px-12 md:py-24">
          <h1 className="font-display font-medium uppercase leading-[0.84] tracking-ultra text-bone">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.15, delay: 0.45, ease: easeOutExpo }}
                className="block text-[clamp(3rem,5.5vw,6.5rem)]"
              >
                Fullstack
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.15, delay: 0.6, ease: easeOutExpo }}
                className="block text-[clamp(3rem,5.5vw,6.5rem)]"
              >
                <span className="font-serif-italic font-normal italic text-gold">
                  Eng
                </span>
                <span>ineer.</span>
              </motion.span>
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.95, ease: easeOutExpo }}
            className="max-w-md md:justify-self-end md:pb-2"
          >
            <p className="text-balance font-sans text-base leading-relaxed text-bone/65 md:text-lg">
              Создаю готовые к продакшену веб-продукты с AI-native подходом:
              Next.js, React и Python — от архитектуры до стабильного релиза.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
              <MagneticButton
                as="a"
                href="#work"
                className="border-gold bg-gold text-white hover:border-gold/80 hover:bg-gold/90"
              >
                Проекты
                <Arrow />
              </MagneticButton>
              <MagneticButton
                as="a"
                href="#contact"
                className="border-bone/20 bg-transparent text-bone hover:border-bone/40 hover:bg-bone/[0.05]"
              >
                Связаться
              </MagneticButton>
            </div>
          </motion.div>
        </div>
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
      className="ml-3 inline-block transition-transform duration-500 group-hover:translate-x-1"
      aria-hidden="true"
    >
      <path
        d="M1 7H13M13 7L7.5 1.5M13 7L7.5 12.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
