"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, X, ShieldCheck, Clock } from "lucide-react";

export function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <aside aria-label="Special Offers and Direct Booking Guarantee" className="bg-velora-green-900 text-velora-ivory/90 text-xs py-2 px-4 border-b border-velora-gold/20 relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap text-ellipsis">
          <span className="inline-flex items-center gap-1 bg-velora-gold/20 text-velora-gold px-2 py-0.5 rounded text-[10px] font-semibold tracking-wider uppercase border border-velora-gold/30">
            <Sparkles className="w-3 h-3 text-velora-gold animate-pulse" /> Direct Privilege
          </span>
          <span className="hidden sm:inline text-velora-ivory/80">
            Book directly online for guaranteed best rates, complimentary artisan breakfast, and flexible 48h cancellation.
          </span>
          <span className="sm:hidden text-velora-ivory/80">
            Book direct: Free breakfast & late checkout
          </span>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <Link
            href="/offers"
            className="text-velora-gold hover:text-velora-gold-light underline underline-offset-2 font-medium transition-colors"
          >
            Explore Packages &rarr;
          </Link>
          <button
            onClick={() => setIsVisible(false)}
            aria-label="Dismiss announcement"
            className="text-velora-ivory/60 hover:text-velora-ivory transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}

