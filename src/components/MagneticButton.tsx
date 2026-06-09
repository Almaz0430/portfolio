import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ReactNode, type MouseEvent } from "react";
import { cn } from "../lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
  as?: "button" | "a";
  href?: string;
};

export function MagneticButton({
  children,
  className,
  strength = 0.35,
  onClick,
  as = "button",
  href,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const sx = useSpring(x, { stiffness: 250, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 250, damping: 18, mass: 0.4 });

  const handleMove = (e: MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Inner = as === "a" ? motion.a : motion.button;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: sx, y: sy }}
      className="inline-block"
    >
      <Inner
        href={href}
        onClick={onClick}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 400, damping: 22 }}
        className={cn(
          "group relative inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-bone/15 bg-bone/[0.03] px-7 py-4 text-sm font-medium uppercase tracking-[0.18em] text-bone backdrop-blur-md transition-colors duration-300 hover:border-bone/30 hover:bg-bone/[0.06]",
          className
        )}
      >
        <span className="relative z-10">{children}</span>
        <span className="absolute inset-0 -z-0 bg-gradient-to-r from-transparent via-gold/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </Inner>
    </motion.div>
  );
}
