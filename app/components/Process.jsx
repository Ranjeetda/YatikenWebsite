"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Search, PenTool, Rocket } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { Stagger, StaggerItem } from "./ui/Stagger";

const steps = [
  {
    icon: Search,
    title: "Discover",
    text: "We start by understanding your unique requirements and objectives to shape a tailored solution.",
  },
  {
    icon: PenTool,
    title: "Design & Build",
    text: "Our team designs and develops a strategy to implement the most effective, scalable solutions.",
  },
  {
    icon: Rocket,
    title: "Optimize & Scale",
    text: "We continuously analyze and optimize to ensure long-term success and adaptability.",
  },
];

const Process = () => {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-bg-1 px-6 py-24 md:py-28">
      <SectionHeading
        eyebrow="How We Work"
        title="A smart and effective"
        highlight="process"
      />

      <div className="relative mx-auto mt-20 max-w-5xl">
        {/* connecting line */}
        <div className="absolute left-0 right-0 top-7 hidden h-px md:block">
          <div className="mx-auto h-full w-[70%] bg-gradient-to-r from-transparent via-[var(--border-gold)] to-transparent" />
        </div>

        <Stagger className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <StaggerItem
                key={s.title}
                className="relative flex flex-col items-center text-center"
              >
                <motion.div
                  whileHover={reduce ? undefined : { scale: 1.08 }}
                  className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--border-gold)] bg-surface-2 text-gold shadow-glow-gold-sm"
                >
                  <Icon size={24} />
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-black">
                    {i + 1}
                  </span>
                </motion.div>
                <h3 className="mt-6 font-display text-lg font-semibold text-ink-hi">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-mid">
                  {s.text}
                </p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
};

export default Process;
