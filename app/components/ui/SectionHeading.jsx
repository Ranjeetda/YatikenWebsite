import GradientText from "./GradientText";
import Reveal from "./Reveal";

/**
 * Standardized section heading: optional eyebrow label, a title with an
 * optional gold-gradient highlighted word/phrase, and an optional subtitle.
 */
export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = "center",
  className = "",
}) {
  const alignment =
    align === "left"
      ? "items-start text-left"
      : align === "right"
      ? "items-end text-right"
      : "items-center text-center";

  return (
    <Reveal className={`flex flex-col ${alignment} ${className}`}>
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--border-gold)] bg-gold/5 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-gold">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold leading-tight text-ink-hi sm:text-4xl md:text-5xl">
        {title}
        {highlight && (
          <>
            {" "}
            <GradientText>{highlight}</GradientText>
          </>
        )}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-sm leading-relaxed text-ink-mid sm:text-base ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
