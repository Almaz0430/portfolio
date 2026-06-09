import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// Aerial glass corporate skyscrapers at night (CC0, Mixkit, 720p, ~7MB).
const VIDEO_SRC = "https://assets.mixkit.co/videos/49845/49845-720.mp4";

type Props = {
  src?: string;
  /** Tone the video down so foreground type stays crisp. 0..1 */
  brightness?: number;
};

export function VideoBackground({ src = VIDEO_SRC, brightness = 0.55 }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  // Mouse parallax — gentle, premium drift
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 22, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 50, damping: 22, mass: 0.6 });
  const x = useTransform(sx, [-1, 1], ["-2.5%", "2.5%"]);
  const y = useTransform(sy, [-1, 1], ["-2.5%", "2.5%"]);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const tryPlay = () => v.play().catch(() => {});
    tryPlay();
    document.addEventListener("visibilitychange", tryPlay);
    return () => document.removeEventListener("visibilitychange", tryPlay);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-ink-deep">
      {!failed && (
        <motion.video
          ref={videoRef}
          style={{
            x,
            y,
            filter: `brightness(${brightness}) saturate(0.85) contrast(1.05)`,
          }}
          src={src}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-[110%] w-[110%] -translate-x-[5%] -translate-y-[5%] object-cover"
        />
      )}

      {/* Fallback gradient when video fails / loading */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,#1a1a22_0%,#0a0a0b_55%,#050506_100%)]"
        aria-hidden
        style={{ opacity: failed ? 1 : 0.4 }}
      />

      {/* Brand color cast — gold side glow + violet counter-glow */}
      <div className="absolute inset-0 mix-blend-overlay opacity-40 bg-[radial-gradient(circle_at_85%_25%,rgba(212,165,116,0.35)_0%,transparent_45%)]" />
      <div className="absolute inset-0 mix-blend-overlay opacity-30 bg-[radial-gradient(circle_at_10%_85%,rgba(91,58,168,0.35)_0%,transparent_45%)]" />

      {/* Dark scrim — bottom-heavy so type stays legible */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/30 to-ink/85" />

      {/* Hairline grid (very subtle, tech feel) */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #f5f2ec 1px, transparent 1px), linear-gradient(to bottom, #f5f2ec 1px, transparent 1px)",
          backgroundSize: "96px 96px",
          maskImage:
            "radial-gradient(ellipse at center, black 25%, transparent 75%)",
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 vignette" />

      {/* Film grain */}
      <div className="absolute inset-0 grain-overlay opacity-[0.18] mix-blend-overlay animate-grain" />
    </div>
  );
}
