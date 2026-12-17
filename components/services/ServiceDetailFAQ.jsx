"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export function ServiceDetailFAQ({ faqs = [] }) {
  const [openIndex, setOpenIndex] = useState(0);

  if (!faqs.length) return null;

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className={cn(
              "bg-white border rounded-sm transition-colors",
              isOpen ? "border-gold/70" : "border-navy/10"
            )}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
            >
              <span className="text-base font-semibold text-navy leading-snug">
                {faq.question}
              </span>
              <span className="w-8 h-8 rounded-sm bg-offwhite border border-navy/10 flex items-center justify-center text-navy shrink-0">
                {isOpen ? (
                  <Minus className="w-4 h-4 text-gold" />
                ) : (
                  <Plus className="w-4 h-4" />
                )}
              </span>
            </button>
            {isOpen && (
              <div className="px-6 pb-5 pt-1 text-sm text-muted leading-relaxed border-t border-navy/5">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
