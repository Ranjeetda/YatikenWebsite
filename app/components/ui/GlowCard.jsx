"use client";
import { useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Glassmorphism card with a pointer-tracked radial highlight and a soft gold
 * glow on hover. Replaces the ad-hoc `.card` and `bg-gray-900` cards.
 */
export default function GlowCard({
  children,
  className = "",
  as = "div",
  interactive = true,
  ...rest
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const Tag = as;

  const handleMove = (e) => {
    if (reduce || !interactive || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMove}
      className={`group relative overflow-hidden rounded-xl2 border border-[var(--border)] bg-[var(--glass)] backdrop-blur-md transition-all duration-300 hover:border-[var(--border-gold)] hover:shadow-glow-gold-sm ${className}`}
      {...rest}
    >
      {interactive && !reduce && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(280px circle at var(--mx, 50%) var(--my, 0%), rgba(255,205,41,0.10), transparent 60%)",
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  );
}
