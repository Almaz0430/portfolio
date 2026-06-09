import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { VideoBackground } from "./VideoBackground";
import { MagneticButton } from "./MagneticButton";
import { LocalClock } from "./LocalClock";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax — content drifts up, bg drifts slightly down, depth illusion
  const yContent = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-ink text-bone"
    >
      {/* Background — cyclic looping video with overlays */}
      <motion.div style={{ y: yBg }} className="absolute inset-0">
        <VideoBackground />
      </motion.div>

      {/* Top bar — brand · nav · live clock */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: easeOutExpo }}
        className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-6 md:px-12 md:py-8"
      >
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-bone">
          Almaz Zhanat
        </div>

        <nav className="hidden items-center gap-9 font-mono text-[11px] uppercase tracking-[0.22em] text-bone/55 md:flex">
          <a className="cursor-pointer transition-colors hover:text-bone">Work</a>
          <a className="cursor-pointer transition-colors hover:text-bone">Studio</a>
          <a className="cursor-pointer transition-colors hover:text-bone">Journal</a>
          <a className="cursor-pointer transition-colors hover:text-bone">Contact</a>
        </nav>

        <LocalClock className="font-mono text-[11px] uppercase tracking-[0.22em] text-bone/70" />
      </motion.div>

      {/* Main content */}
      <motion.div
        style={{ y: yContent, opacity }}
        className="relative z-10 flex h-full w-full flex-col justify-center px-6 md:px-12"
      >
        {/* Eyebrow — positioning */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: easeOutExpo }}
          className="mb-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.32em] text-bone/55"
        >
          <span className="h-px w-10 bg-bone/30" />
          Independent · Open to remote
        </motion.div>

        {/* Headline */}
        <h1 className="font-display font-black uppercase leading-[0.82] tracking-ultra text-bone">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.15, delay: 0.55, ease: easeOutExpo }}
              className="block text-[clamp(2.5rem,9vw,10rem)]"
            >
              Fullstack
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.15, delay: 0.7, ease: easeOutExpo }}
              className="block text-[clamp(2.5rem,9vw,10rem)]"
            >
              <span className="font-serif-italic font-normal italic text-gold">
                Eng
              </span>
              <span>ineer.</span>
            </motion.span>
          </span>
        </h1>

        {/* Sub-row */}
        <div className="mt-8 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.05, ease: easeOutExpo }}
            className="max-w-lg text-balance font-sans text-base text-bone/70 md:text-lg"
          >
            I ship production-grade web products with{" "}
            <span className="font-serif-italic text-bone">AI-native</span>{" "}
            workflows — Next.js, React, Python — 2–5× faster than traditional
            solo coding.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2, ease: easeOutExpo }}
            className="flex items-center gap-3"
          >
            <MagneticButton as="a" href="#work">
              Selected work
              <Arrow />
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#contact"
              className="border-transparent bg-transparent hover:border-bone/15 hover:bg-bone/[0.04]"
            >
              Get in touch
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom — centered scroll cue only */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.6, ease: easeOutExpo }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center pb-8 md:pb-10"
      >
        <div className="flex flex-col items-center gap-3 font-mono text-[10px] uppercase tracking-[0.32em] text-bone/55 md:text-[11px]">
          <span>Scroll</span>
          <span className="relative block h-10 w-px overflow-hidden bg-gradient-to-b from-bone/40 to-transparent">
            <motion.span
              className="block h-2 w-px bg-bone"
              animate={{ y: [-8, 32, -8] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </div>
      </motion.div>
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
      className="transition-transform duration-500 group-hover:translate-x-1"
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
