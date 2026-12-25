interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <div className={isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <div
        className={`mb-3 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] ${
          isDark ? "text-marigold-light" : "text-marigold"
        } ${isCenter ? "justify-center" : ""}`}
      >
        <span
          aria-hidden="true"
          className={`h-px w-7 ${isDark ? "bg-marigold-light/70" : "bg-marigold"}`}
        />
        <span>{eyebrow}</span>
        {isCenter && (
          <span
            aria-hidden="true"
            className={`h-px w-7 ${isDark ? "bg-marigold-light/70" : "bg-marigold"}`}
          />
        )}
      </div>

      <h2
        className={`font-serif text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.75rem] ${
          isDark ? "text-sandstone-50" : "text-indigo-deep"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-sandstone-200/90" : "text-ink-muted"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
