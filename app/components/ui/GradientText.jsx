/**
 * Gold gradient text. Replaces the inline `bg-gradient-to-r from-yellow-400
 * to-yellow-600 bg-clip-text text-transparent` pattern repeated across pages.
 */
export default function GradientText({ children, className = "", as = "span" }) {
  const Tag = as;
  return (
    <Tag
      className={`bg-gold-gradient bg-clip-text text-transparent ${className}`}
    >
      {children}
    </Tag>
  );
}
