import { ShieldCheck, Sparkles, Globe2, Rocket } from "lucide-react";
import GradientText from "./ui/GradientText";
import GlowCard from "./ui/GlowCard";
import Reveal from "./ui/Reveal";
import { Stagger, StaggerItem } from "./ui/Stagger";

const differentiators = [
  {
    icon: Sparkles,
    title: "Innovative Solutions",
    text: "Tailored, modern builds that fit your business — not the other way around.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by Design",
    text: "Security and reliability baked into every layer of what we ship.",
  },
  {
    icon: Globe2,
    title: "Global Partnerships",
    text: "Teams across India, USA & Canada delivering around the clock.",
  },
  {
    icon: Rocket,
    title: "Future-Ready",
    text: "Scalable, sustainable architecture built to grow with you.",
  },
];

const stats = [
  ["150+", "Satisfied Clients"],
  ["10+", "Years of Experience"],
  ["97.7%", "On-time Delivery"],
];

const WhyUs = () => {
  return (
    <section className="relative overflow-hidden bg-bg-0 px-6 py-24 md:py-32">
      <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-gold/5 blur-[120px]" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
        {/* Left */}
        <Reveal>
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-gold)] bg-gold/5 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-gold">
            Why Choose Us
          </span>
          <h2 className="font-display text-3xl font-bold leading-tight text-ink-hi sm:text-4xl md:text-[2.7rem]">
            <GradientText>Innovative</GradientText> solutions that cater to your{" "}
            <GradientText>business</GradientText> needs
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-ink-mid sm:text-base">
            With decades of combined experience, we put customers first —
            ensuring seamless integration and measurable impact. Committed to
            innovation and sustainability, we deliver future-ready solutions
            backed by global partnerships.
          </p>

          <div className="mt-10 flex flex-wrap gap-8">
            {stats.map(([n, l]) => (
              <div key={l}>
                <p className="font-display text-3xl font-bold text-gold">{n}</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-ink-lo">
                  {l}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Right */}
        <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {differentiators.map((d) => {
            const Icon = d.icon;
            return (
              <StaggerItem key={d.title}>
                <GlowCard className="h-full p-6">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-gold)] bg-gold/10 text-gold">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-ink-hi">
                    {d.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-mid">
                    {d.text}
                  </p>
                </GlowCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
};

export default WhyUs;
