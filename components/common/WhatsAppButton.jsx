"use client";

import { MessageCircle } from "lucide-react";
import { COMPANY } from "@/data/company";
import { cn, formatWhatsAppUrl } from "@/lib/utils";

export function WhatsAppButton({
  message = "Hello LS Solutions, I would like to discuss a media, branding, or campaign project.",
  label = "Chat on WhatsApp",
  variant = "inline",
  className = "",
}) {
  const href = formatWhatsAppUrl(COMPANY.whatsappNumber, message);

  if (variant === "floating") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with LS Solutions on WhatsApp"
        className={cn(
          "fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 bg-navy text-champagne border border-gold/50 px-4 py-3 rounded-sm shadow-[0_12px_30px_-8px_rgba(11,23,48,0.65)] hover:bg-gold hover:text-navy transition-all duration-300 group",
          className
        )}
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-[0.14em] hidden sm:inline">
          WhatsApp
        </span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2.5 px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] rounded-sm border border-navy/25 bg-white text-navy hover:border-gold hover:bg-navy hover:text-champagne transition-all duration-300",
        className
      )}
    >
      <MessageCircle className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
