"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck, Check } from "lucide-react";
import { BookingFlowModal } from "@/components/booking/BookingFlowModal";

export function FinalBookingCTA() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="py-24 bg-velora-green-900 text-velora-ivory relative overflow-hidden text-center">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1600&auto=format&fit=crop"
          alt="Velora Penthouse Dusk"
          className="w-full h-full object-cover filter brightness-[0.25]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-velora-green-900 via-velora-green-900/80 to-velora-green-900/60" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
        <div className="inline-flex items-center gap-2 text-velora-gold uppercase tracking-[0.25em] text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Begin Your Journey</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight text-velora-ivory leading-tight">
          Experience the Art of <br />
          <span className="italic font-light gold-gradient-text">Unrushed Hospitality</span>
        </h2>

        <p className="text-sm sm:text-base text-velora-ivory/80 max-w-2xl mx-auto font-light leading-relaxed">
          Whether planning an intimate weekend retreat or an extended coastal residence, your personal sanctuary awaits.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={() => setModalOpen(true)}
            className="bg-velora-gold hover:bg-velora-gold-hover text-velora-green-900 font-serif text-sm uppercase tracking-widest font-semibold px-8 py-3.5 rounded-lg shadow-gold transition-all duration-200 transform hover:-translate-y-0.5 flex items-center gap-2"
          >
            <span>Check Real-Time Availability</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <Link
            href="/contact"
            className="bg-transparent hover:bg-white/10 text-velora-ivory border border-velora-ivory/30 font-serif text-sm uppercase tracking-widest px-8 py-3.5 rounded-lg transition-colors"
          >
            <span>Inquire with Concierge</span>
          </Link>
        </div>

        <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-velora-ivory/60">
          <span className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-velora-gold" /> Best Rate Direct Guarantee
          </span>
          <span className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-velora-gold" /> No Hidden Resort Fees
          </span>
          <span className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-velora-gold" /> Complimentary High-Speed Wi-Fi
          </span>
        </div>
      </div>

      <BookingFlowModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}

