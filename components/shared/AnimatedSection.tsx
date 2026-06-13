"use client";

import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";

/* ── Shared animation variants ───────────────────────────── */
export const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" },
  viewport: { once: true, margin: "-60px" },
};

export const fadeIn = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  transition: { duration: 0.5, ease: "easeOut" },
  viewport: { once: true },
};

export const stagger = {
  initial: {},
  whileInView: {},
  transition: { staggerChildren: 0.08 },
  viewport: { once: true, margin: "-60px" },
};

export const cardHover = {
  scale: 1.02,
  transition: { duration: 0.2 },
};

export const childFadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.45, ease: "easeOut" },
};

/* ── AnimatedSection component ───────────────────────────── */
interface AnimatedSectionProps extends HTMLMotionProps<"section"> {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function AnimatedSection({
  children,
  className,
  id,
  ...props
}: AnimatedSectionProps) {
  return (
    <motion.section
      id={id}
      className={className}
      initial="initial"
      whileInView="whileInView"
      viewport={{ once: true, margin: "-60px" }}
      {...props}
    >
      {children}
    </motion.section>
  );
}
