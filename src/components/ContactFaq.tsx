"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { CONTACT_FAQS } from "@/data/site";

export function ContactFaq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-graphite-200 border-y border-graphite-200">
      {CONTACT_FAQS.map((faq, i) => {
        const isOpen = open === i;
        return (
          <div key={faq.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span className="font-display text-base font-bold text-navy-900">{faq.q}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-graphite-500 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && <p className="pb-5 text-sm leading-relaxed text-graphite-600">{faq.a}</p>}
          </div>
        );
      })}
    </div>
  );
}
