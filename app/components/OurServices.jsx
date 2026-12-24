"use client";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Smartphone,
  Megaphone,
  Users,
  Network,
  BrainCircuit,
} from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import GlowCard from "./ui/GlowCard";
import MagneticButton from "./ui/MagneticButton";
import Reveal from "./ui/Reveal";
import { Stagger, StaggerItem } from "./ui/Stagger";

const services = [
  { Icon: Code2, title: "Website Development", href: "/services/web-development" },
  { Icon: Smartphone, title: "Mobile App Development", href: "/services/app-development" },
  { Icon: Megaphone, title: "Digital Marketing", href: "/services/digital-marketing" },
  { Icon: Users, title: "Consulting Services", href: "/services/consulting" },
  { Icon: Network, title: "Networking Services", href: "/services/networking" },
  { Icon: BrainCircuit, title: "Blockchain & AI", href: "/services/ai-blockchain" },
];

const OurServices = () => {
  return (
    <section className="bg-bg-1 px-6 py-24 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our Services"
          title="What do we"
          highlight="offer"
          subtitle="End-to-end technology services to design, build, and scale your digital presence."
        />

        {/* Services grid */}
        <Stagger className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {services.map((s) => (
            <StaggerItem key={s.title}>
              <Link href={s.href}>
                <GlowCard className="flex h-full flex-col items-center gap-3 p-5 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-[var(--border-gold)] bg-gold/10 text-gold transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105">
                    <s.Icon size={30} strokeWidth={1.6} />
                  </div>
                  <h3 className="text-xs font-medium text-ink-mid transition-colors group-hover:text-gold sm:text-sm">
                    {s.title}
                  </h3>
                </GlowCard>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Build showcase */}
        <Reveal className="mx-auto mt-20 max-w-2xl text-center">
          <h3 className="font-display text-2xl font-bold leading-tight text-ink-hi sm:text-3xl">
            Need a website that works as hard as you do?
          </h3>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-ink-mid">
            Your website is more than a digital presence — it&apos;s a growth
            engine. We craft stunning, high-performing sites tailored to your
            brand, built for a seamless experience that drives engagement and
            conversions.
          </p>
          <div className="mt-7 flex justify-center">
            <MagneticButton href="/getQuote" variant="ghost">
              See our best crafted sites <ArrowRight size={16} />
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default OurServices;
