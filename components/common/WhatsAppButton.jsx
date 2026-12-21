"use client";

import { COMPANY } from "@/data/company";
import { cn, formatWhatsAppUrl } from "@/lib/utils";

export function WhatsAppIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 2C8.268 2 2 8.268 2 16c0 2.467.644 4.877 1.868 7.002L2 30l7.185-1.836A13.94 13.94 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2Z"
        fill="#25D366"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M22.587 19.342c-.355-.178-2.104-1.038-2.43-1.157-.326-.119-.563-.178-.8.178-.237.356-.918 1.157-1.125 1.394-.207.238-.415.267-.77.089-.356-.178-1.501-.553-2.86-1.765-1.057-.943-1.771-2.108-1.978-2.464-.208-.356-.022-.548.156-.725.16-.16.356-.415.533-.623.178-.207.237-.355.356-.593.118-.237.059-.444-.03-.622-.089-.178-.8-1.928-1.096-2.64-.289-.693-.582-.6-.8-.61-.207-.01-.445-.013-.682-.013-.237 0-.622.089-.948.445-.326.356-1.244 1.216-1.244 2.966 0 1.75 1.274 3.44 1.452 3.677.177.238 2.507 3.828 6.074 5.369.849.366 1.511.585 2.027.749.852.27 1.628.232 2.241.141.684-.102 2.104-.86 2.4-1.691.296-.831.296-1.543.207-1.691-.088-.149-.325-.238-.681-.416Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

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
          "fixed bottom-20 sm:bottom-24 right-5 sm:right-6 z-30 inline-flex items-center gap-2.5 bg-navy text-champagne border border-gold/50 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-sm shadow-[0_12px_30px_-8px_rgba(11,23,48,0.65)] hover:bg-navy-light hover:border-gold transition-all duration-300 group",
          className
        )}
      >
        <WhatsAppIcon className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:scale-110" />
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
        "inline-flex items-center justify-center gap-2.5 px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] rounded-sm border border-navy/25 bg-white text-navy hover:border-gold hover:bg-navy hover:text-champagne transition-all duration-300 group",
        className
      )}
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:scale-110" />
      <span>{label}</span>
    </a>
  );
}
