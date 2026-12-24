import { Check } from "lucide-react";
import Link from "next/link";

const PricingCards = ({ title, price, features, highlighted, icon }) => {
  return (
    <div
      className={`relative flex w-full flex-col justify-between rounded-xl2 border p-6 backdrop-blur-md transition-all duration-300 sm:w-72 lg:w-80
      ${
        highlighted
          ? "border-[var(--border-gold)] bg-surface-2 shadow-glow-gold"
          : "border-[var(--border)] bg-[var(--glass)] hover:border-[var(--border-gold)]"
      }`}
    >
      {highlighted && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-black">
          Popular
        </span>
      )}

      <div className="w-full border-b border-[var(--border)] pb-5">
        <div className="flex items-center gap-3">
          <span className={highlighted ? "text-gold" : "text-ink-hi"}>{icon}</span>
          <h3
            className={`font-display text-lg font-semibold ${
              highlighted ? "text-gold" : "text-ink-hi"
            }`}
          >
            {title}
          </h3>
        </div>
        <p className="mt-5 text-xs uppercase tracking-wider text-ink-lo">
          Starting from
        </p>
        <p className="mt-1 font-display text-3xl font-bold text-ink-hi">
          ${price}
        </p>
      </div>

      <ul className="mt-5 flex-grow space-y-3">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-ink-mid">
            <Check
              size={18}
              className={`mt-0.5 shrink-0 ${highlighted ? "text-gold" : "text-blue"}`}
            />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <Link href="/getQuote" className="mt-6">
        <button
          className={`w-full rounded-full py-2.5 text-sm font-semibold transition-all duration-300 ${
            highlighted
              ? "bg-gold text-black hover:shadow-glow-gold"
              : "bg-white/10 text-ink-hi hover:bg-white/20"
          }`}
        >
          Get Started
        </button>
      </Link>
    </div>
  );
};

export default PricingCards;
