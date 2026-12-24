"use client";

import GlowCard from "../ui/GlowCard";

const ValueCards = ({ title, description, Icon }) => {
  return (
    <GlowCard className="group h-full w-full max-w-md p-8">
      <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border-gold)] bg-gold/10 text-gold transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105">
        {Icon ? <Icon size={28} strokeWidth={1.6} /> : null}
      </div>
      <h2 className="font-display text-2xl font-bold tracking-tight text-ink-hi">
        {title}
      </h2>
      <p className="mt-3 text-base leading-relaxed text-ink-mid">
        {description}
      </p>
    </GlowCard>
  );
};

export default ValueCards;
