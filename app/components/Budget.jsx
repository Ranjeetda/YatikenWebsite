"use client";
import { useState, useEffect } from "react";
import { AppWindowIcon, Code2Icon, LucidePresentation } from "lucide-react";
import PricingCards from "./custom/PricingCards";
import SectionHeading from "./ui/SectionHeading";
import { Stagger, StaggerItem } from "./ui/Stagger";

const plans = [
  {
    icon: <Code2Icon size={28} />,
    title: "Web Development",
    price: 599,
    features: [
      "Custom & Responsive Designs",
      "SEO & Performance Optimization",
      "Modern Frameworks Integration",
      "Secure & Scalable Architecture",
    ],
  },
  {
    icon: <AppWindowIcon size={28} />,
    title: "App Development",
    price: 849,
    features: [
      "Cross-Platform Solutions",
      "Intuitive UI/UX Design",
      "Robust Security & API Integration",
      "High Performance & Scalability",
    ],
  },
  {
    icon: <LucidePresentation size={28} />,
    title: "Digital Marketing",
    price: 349,
    features: [
      "Targeted Social Media Strategies",
      "Content & SEO Optimization",
      "Analytics-Driven Campaigns",
      "Brand Building & Engagement",
    ],
  },
];

const Budget = () => {
  const [active, setActive] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % plans.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-bg-0 px-6 py-24 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Pricing"
          title="Empowering your"
          highlight="budget"
          subtitle="Transparent starting points for every kind of project. Final quotes are tailored to your scope."
        />

        <Stagger className="mt-16 flex flex-col items-center justify-center gap-6 md:flex-row md:items-stretch">
          {plans.map((plan, i) => (
            <StaggerItem
              key={plan.title}
              className={`w-full transition-transform duration-500 md:w-auto ${
                active === i ? "md:-translate-y-3" : ""
              }`}
            >
              <PricingCards {...plan} highlighted={active === i} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
};

export default Budget;
