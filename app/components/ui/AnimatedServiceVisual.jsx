"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Theme-consistent animated hero visual that replaces stock service imagery.
 * Renders a large lucide icon inside a gold glow orb with slowly rotating
 * orbit rings and a gentle float. Pure vector + motion — no images.
 * Pass a lucide icon component via `Icon`.
 */
export default function AnimatedServiceVisual({ Icon, className = "" }) {
  const reduce = useReducedMotion();

  return (
    <div
      className={`relative flex h-full min-h-[260px] w-full items-center justify-center ${className}`}
    >
      <div className="relative aspect-square w-[78%] max-w-[400px]">
        {/* ambient glow */}
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(255,205,41,0.22),rgba(18,18,56,0.35)_55%,transparent_72%)]" />
        <div className="absolute inset-[12%] rounded-full shadow-glow-gold" />

        {/* orbit rings */}
        <div
          className={`absolute inset-[6%] rounded-full border border-[var(--border-gold)] opacity-40 ${
            reduce ? "" : "animate-spin-slow"
          }`}
        />
        <div className="absolute inset-[6%] rotate-45 scale-110 rounded-full border border-[var(--border)] opacity-50" />
        <div
          className={`absolute inset-[18%] -rotate-12 rounded-[48%] border border-blue/20 ${
            reduce ? "" : "animate-spin-slow"
          }`}
          style={reduce ? undefined : { animationDirection: "reverse", animationDuration: "32s" }}
        />

        {/* floating icon core */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={reduce ? undefined : { y: [-8, 8, -8] }}
          transition={
            reduce
              ? undefined
              : { duration: 6, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <div className="flex h-28 w-28 items-center justify-center rounded-3xl border border-[var(--border-gold)] bg-gold/10 text-gold backdrop-blur-sm sm:h-32 sm:w-32">
            {Icon ? <Icon size={56} strokeWidth={1.5} /> : null}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
