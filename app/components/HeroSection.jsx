"use client";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import GlobeCanvas from "./three/GlobeCanvas";
import GradientText from "./ui/GradientText";
import MagneticButton from "./ui/MagneticButton";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const HeroSection = () => {
  const reduce = useReducedMotion();

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-bg-0 pt-20">
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" />
      <div className="pointer-events-none absolute inset-0 bg-grid-faint bg-[size:60px_60px] opacity-[0.15]" />
      <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-gold/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-blue/10 blur-[120px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-6 py-10 sm:py-16 lg:grid-cols-2">
        {/* Copy */}
        <motion.div
          variants={reduce ? undefined : container}
          initial={reduce ? false : "hidden"}
          animate={reduce ? false : "show"}
          className="text-center lg:text-left"
        >
          <motion.span
            variants={reduce ? undefined : item}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-gold)] bg-gold/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold"
          >
            <Sparkles size={14} /> Where Strategy Meets Success
          </motion.span>

          <motion.h1
            variants={reduce ? undefined : item}
            className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink-hi sm:text-5xl lg:text-6xl"
          >
            Your one-stop partner for{" "}
            <GradientText>cutting-edge IT</GradientText> solutions
          </motion.h1>

          <motion.p
            variants={reduce ? undefined : item}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-mid lg:mx-0"
          >
            From web &amp; app development to AI automation, cybersecurity, and
            digital marketing — we design, build, and scale technology that
            drives real growth.
          </motion.p>

          <motion.div
            variants={reduce ? undefined : item}
            className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:justify-start"
          >
            <MagneticButton href="/getQuote" variant="gold">
              Get a quote <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton href="/services" variant="ghost">
              Explore services
            </MagneticButton>
          </motion.div>

          {/* quick stats */}
          <motion.div
            variants={reduce ? undefined : item}
            className="mt-12 flex items-center justify-center gap-8 lg:justify-start"
          >
            {[
              ["150+", "Clients"],
              ["10+", "Years"],
              ["97.7%", "On-time"],
            ].map(([n, l]) => (
              <div key={l} className="text-center lg:text-left">
                <p className="font-display text-2xl font-bold text-gold">{n}</p>
                <p className="text-xs uppercase tracking-wider text-ink-lo">{l}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Globe */}
        <div className="relative h-[360px] w-full sm:h-[460px] lg:h-[560px]">
          <GlobeCanvas />
        </div>
      </div>

      {/* scroll cue */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-lo md:flex">
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="h-10 w-px bg-gradient-to-b from-gold/60 to-transparent" />
      </div>
    </section>
  );
};

export default HeroSection;
