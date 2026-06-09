import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  once?: boolean;
};

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

/**
 * Fade + slide-up reveal triggered when the element enters the viewport.
 * Used everywhere for consistent scroll-driven entrances.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  duration = 1,
  y = 28,
  once = true,
}: Props) {
  const variants: Variants = {
    hidden: { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration, delay, ease: easeOutExpo },
    },
  };

  return (
    <motion.div
      className={cn(className)}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.25 }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Variant where each child reveals with a staggered delay.
 * Wrap items in <Reveal.Item> for the child-level animation to kick in.
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.08,
  delayChildren = 0,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
  once?: boolean;
}) {
  const parent: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren },
    },
  };

  return (
    <motion.div
      className={cn(className)}
      variants={parent}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.2 }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
  y = 28,
  duration = 0.9,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  duration?: number;
}) {
  const child: Variants = {
    hidden: { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration, ease: easeOutExpo },
    },
  };

  return (
    <motion.div className={cn(className)} variants={child}>
      {children}
    </motion.div>
  );
}
