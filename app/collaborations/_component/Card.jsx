import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import GlowCard from "@/app/components/ui/GlowCard";

const Card = ({ title, imageSrc, projectName, projectUrl, description }) => {
  return (
    <GlowCard className="mx-auto mt-6 h-full w-full max-w-md">
      <div className="relative h-64 w-full border-b border-[var(--border)] bg-bg-2/30">
        <Image src={imageSrc} alt="card-img" fill className="object-contain p-6" />
      </div>
      {/* Content */}
      <div className="px-6 py-5">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h4 className="font-display text-xl font-semibold text-ink-hi">
              {projectName}
            </h4>
            <Link
              href={projectUrl}
              target="_blank"
              className="mt-1 block truncate text-sm text-blue transition-colors hover:text-gold"
            >
              {projectUrl.replace(/(https?:\/\/)/, "")}
            </Link>
          </div>
          <Link
            href={projectUrl}
            target="_blank"
            className="inline-flex flex-shrink-0 items-center justify-center rounded-full border border-[var(--border-gold)] bg-gold/10 p-2 text-gold transition-all hover:shadow-glow-gold-sm"
          >
            <ArrowUpRight size={22} />
          </Link>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-ink-mid">{description}</p>
      </div>
    </GlowCard>
  );
};

export default Card;
