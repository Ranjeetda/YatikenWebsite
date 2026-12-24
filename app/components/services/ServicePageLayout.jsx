"use client";
import Image from "next/image";
import Quote from "@/app/components/custom/Quote";
import GradientText from "@/app/components/ui/GradientText";
import GlowCard from "@/app/components/ui/GlowCard";
import MagneticButton from "@/app/components/ui/MagneticButton";
import SectionHeading from "@/app/components/ui/SectionHeading";
import Reveal from "@/app/components/ui/Reveal";
import AnimatedServiceVisual from "@/app/components/ui/AnimatedServiceVisual";
import { Stagger, StaggerItem } from "@/app/components/ui/Stagger";

const scrollToQuote = () => {
  const el = document.getElementById("quote-section");
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

export default function ServicePageLayout({
  hero,
  featuresTitle,
  features = [],
  processTitle = "Our",
  process = [],
  partners = [],
}) {
  return (
    <div className="bg-bg-0">
      {/* Hero */}
      <section className="relative overflow-hidden bg-bg-0 pt-32 pb-20">
        <div className="pointer-events-none absolute inset-0 bg-radial-glow" />
        <div className="pointer-events-none absolute -left-20 top-20 h-80 w-80 rounded-full bg-gold/10 blur-[120px]" />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 md:grid-cols-2">
          <Reveal>
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink-hi md:text-6xl">
              {hero.title} <GradientText>{hero.highlight}</GradientText>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-mid">
              {hero.subtitle}
            </p>
            <div className="mt-8">
              <MagneticButton variant="gold" onClick={scrollToQuote}>
                Get Started
              </MagneticButton>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative h-[300px] w-full md:h-[380px]">
            <AnimatedServiceVisual Icon={hero.icon} />
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section className="bg-bg-1 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Why choose our" highlight={featuresTitle} />
          <Stagger className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <StaggerItem key={f.title}>
                  <GlowCard className="h-full p-7">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-gold)] bg-gold/10 text-gold">
                      <Icon size={22} />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-ink-hi">
                      {f.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-mid">
                      {f.description}
                    </p>
                  </GlowCard>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Process */}
      <section className="bg-bg-0 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title={processTitle} highlight="Process" />
          <Stagger className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((p) => (
              <StaggerItem key={p.step}>
                <GlowCard className="h-full p-6">
                  <div className="font-display text-3xl font-bold text-gold/80">
                    {p.step}
                  </div>
                  <h3 className="mt-3 font-display text-base font-semibold text-ink-hi">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-mid">
                    {p.description}
                  </p>
                </GlowCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Success stories */}
      {partners && partners.length > 0 && (
        <section className="bg-bg-0 px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <SectionHeading title="Our success" highlight="stories" />
            <Stagger className="mt-14 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
              {partners.map((p) => (
                <StaggerItem key={p.alt}>
                  <Image
                    src={p.src}
                    width={140}
                    height={60}
                    alt={p.alt}
                    className="h-12 w-auto rounded-lg object-contain opacity-80 transition hover:opacity-100 md:h-16"
                  />
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {/* Quote */}
      <section id="quote-section" className="bg-bg-1 px-4 py-24">
        <Quote />
      </section>
    </div>
  );
}
