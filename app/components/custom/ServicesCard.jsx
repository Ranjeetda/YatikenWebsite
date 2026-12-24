"use client";
import { MoveRight } from "lucide-react";
import { useRouter } from "next/navigation";
import GlowCard from "../ui/GlowCard";

const ServicesCard = ({ Icon, title, description, link }) => {
  const router = useRouter();
  return (
    <GlowCard className="group flex h-full w-full max-w-sm flex-col p-7 text-left">
      <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--border-gold)] bg-gold/10 text-gold transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105">
        {Icon ? <Icon size={32} strokeWidth={1.5} /> : null}
      </div>
      <h3 className="font-display text-xl font-semibold text-ink-hi">{title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-mid">
        {description}
      </p>
      <button
        onClick={() => (link ? router.push(link) : router.push("/getQuote"))}
        className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-black transition hover:bg-gold-600"
      >
        Get Started <MoveRight size={18} className="animate-bounce-right" />
      </button>
    </GlowCard>
  );
};

export default ServicesCard;
