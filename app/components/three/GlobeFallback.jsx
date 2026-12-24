/**
 * Lightweight, WebGL-free stand-in for the 3D globe. Shown during the lazy
 * chunk load, on mobile, and under prefers-reduced-motion.
 */
export default function GlobeFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="relative aspect-square w-[78%] max-w-[460px]">
        {/* core orb */}
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(255,205,41,0.28),rgba(18,18,56,0.4)_55%,transparent_72%)]" />
        {/* glow */}
        <div className="absolute inset-0 rounded-full shadow-glow-gold" />
        {/* orbit rings */}
        <div className="absolute inset-[8%] rounded-full border border-[var(--border-gold)] opacity-40" />
        <div className="absolute inset-[8%] rotate-45 scale-110 rounded-full border border-[var(--border)] opacity-50" />
        <div className="absolute inset-[8%] -rotate-12 scale-125 rounded-[50%] border border-blue/20" />
      </div>
    </div>
  );
}
