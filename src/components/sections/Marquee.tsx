const ITEMS = [
  "Available for hire",
  "Open to remote",
  "Ready to relocate",
  "Fullstack",
  "AI-native workflow",
  "Next.js · Python · WebRTC",
  "Astana — Worldwide",
];

function Row() {
  return (
    <div className="flex shrink-0 items-center gap-12 px-6 md:gap-20 md:px-10">
      {ITEMS.map((label) => (
        <div key={label} className="flex items-center gap-12 md:gap-20">
          <span className="font-display text-3xl font-medium uppercase tracking-tight text-bone md:text-5xl">
            {label}
          </span>
          <Star />
        </div>
      ))}
    </div>
  );
}

function Star() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-gold md:h-6 md:w-6"
    >
      <path
        d="M9 0L11 7L18 9L11 11L9 18L7 11L0 9L7 7L9 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Marquee() {
  return (
    <section
      aria-label="Status banner"
      className="relative w-full overflow-hidden border-y border-bone/10 bg-ink-deep py-7 md:py-9"
    >
      <div className="flex w-max animate-marquee items-center gap-12 md:gap-20">
        <Row />
        <Row />
      </div>
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink-deep to-transparent md:w-40" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink-deep to-transparent md:w-40" />
    </section>
  );
}
