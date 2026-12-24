"use client";
import { useReducedMotion } from "framer-motion";

/**
 * Infinite horizontal marquee for logo rows. Duplicates its children once so
 * the loop is seamless. Pauses on hover; static under reduced-motion.
 */
export default function Marquee({
  children,
  speed = 30,
  className = "",
  fade = true,
}) {
  const reduce = useReducedMotion();
  const items = Array.isArray(children) ? children : [children];

  if (reduce) {
    return (
      <div className={`flex flex-wrap items-center justify-center gap-10 ${className}`}>
        {items}
      </div>
    );
  }

  return (
    <div
      className={`group relative w-full overflow-hidden ${className}`}
      style={
        fade
          ? {
              maskImage:
                "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
              WebkitMaskImage:
                "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
            }
          : undefined
      }
    >
      <div
        className="flex w-max animate-[marquee_linear_infinite] items-center gap-16 group-hover:[animation-play-state:paused]"
        style={{ animationDuration: `${speed}s` }}
      >
        {items}
        {items.map((child, i) => (
          <div key={`dup-${i}`} aria-hidden>
            {child}
          </div>
        ))}
      </div>
      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}
