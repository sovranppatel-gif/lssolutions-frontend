import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const VARIANTS = {
  gold: "bg-gold text-navy hover:bg-champagne border border-gold hover:border-champagne shadow-[0_10px_30px_-10px_rgba(214,170,83,0.45)]",
  navy: "bg-navy text-white hover:bg-navy-light border border-navy hover:border-navy-light",
  outlineLight:
    "bg-transparent text-white border border-white/30 hover:border-gold hover:text-champagne",
  outlineDark:
    "bg-transparent text-navy border border-navy/25 hover:border-navy hover:bg-navy hover:text-white",
  ghostLight: "bg-transparent text-champagne hover:text-gold",
};

const SIZES = {
  sm: "px-4 py-2 text-xs tracking-[0.12em]",
  md: "px-6 py-3 text-xs sm:text-sm tracking-[0.1em]",
  lg: "px-7 py-3.5 text-sm tracking-[0.1em]",
};

export function Button({
  children,
  href,
  variant = "gold",
  size = "md",
  className = "",
  showArrow = false,
  external = false,
  type = "button",
  onClick,
  disabled = false,
  ...props
}) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2.5 font-semibold uppercase transition-all duration-300 ease-out rounded-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed group",
    VARIANTS[variant] || VARIANTS.gold,
    SIZES[size] || SIZES.md,
    className
  );

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight
          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...props}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      {...props}
    >
      {content}
    </button>
  );
}
