"use client";
import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";

const VARIANTS = {
  gold: "bg-gold text-black hover:shadow-glow-gold",
  ghost:
    "bg-transparent text-ink-hi border border-[var(--border)] hover:border-[var(--border-gold)] hover:text-gold",
  white: "bg-white text-black hover:bg-ink-hi",
};

/**
 * CTA button with a subtle magnetic pull toward the cursor + tap feedback.
 * Renders as a Next <Link> when `href` is provided, else a <button>.
 * Magnet is disabled under prefers-reduced-motion.
 */
export default function MagneticButton({
  children,
  href,
  variant = "gold",
  className = "",
  strength = 0.35,
  ...rest
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 250, damping: 18, mass: 0.4 });

  const handleMove = (e) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold transition-[box-shadow,background-color,border-color] duration-300 ${
    VARIANTS[variant] || VARIANTS.gold
  } ${className}`;

  const inner = (
    <motion.span
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.96 }}
      className={classes}
    >
      {children}
    </motion.span>
  );

  if (href) {
    const isExternal = /^https?:\/\//.test(href);
    if (isExternal) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} {...rest}>
        {inner}
      </Link>
    );
  }

  return (
    <button type="button" {...rest}>
      {inner}
    </button>
  );
}
