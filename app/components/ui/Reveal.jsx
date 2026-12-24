"use client";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Scroll-triggered fade/slide-in wrapper. Replaces the dead `animate-fade-up`
 * utility and ad-hoc IntersectionObserver boilerplate across the site.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 24,
  once = true,
  amount = 0.3,
  as = "div",
  className = "",
  ...rest
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] || motion.div;

  if (reduce) {
    const Tag = as;
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
