import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className = "",
}) {
  const isDark = theme === "dark";
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "max-w-3xl",
        isCenter ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "inline-flex items-center gap-3 mb-4",
            isCenter && "justify-center"
          )}
        >
          <span className="h-px w-8 bg-gold inline-block" aria-hidden="true" />
          <span
            className={cn(
              "text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em]",
              isDark ? "text-champagne" : "text-navy/70"
            )}
          >
            {eyebrow}
          </span>
        </div>
      )}

      <h2
        className={cn(
          "text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold tracking-tight leading-[1.12]",
          isDark ? "text-white" : "text-navy"
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "mt-4 sm:mt-5 text-base sm:text-lg leading-relaxed",
            isDark ? "text-white/75" : "text-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
