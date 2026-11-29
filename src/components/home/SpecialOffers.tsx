"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Calendar, Tag, ArrowRight, CheckCircle2 } from "lucide-react";
import { useHotel } from "@/context/HotelContext";
import { BookingFlowModal } from "@/components/booking/BookingFlowModal";

export function SpecialOffers() {
  const { specialOffers } = useHotel();
  const [activeBookingOffer, setActiveBookingOffer] = useState<string | null>(null);

  const activeOffers = specialOffers.filter((o) => o.isActive).slice(0, 3);

  return (
    <section className="py-24 bg-velora-ivory relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-velora-gold uppercase tracking-[0.25em] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Exclusive Privileges</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-velora-charcoal font-normal">
              Curated Special Offers
            </h2>
            <p className="text-xs sm:text-sm text-velora-muted max-w-xl font-light">
              Elevate your stay with thoughtfully bundled signature privileges, private experiences, and seasonal advantages.
            </p>
          </div>

          <Link
            href="/offers"
            className="inline-flex items-center gap-2 font-serif text-sm font-semibold text-velora-green hover:text-velora-gold transition-colors tracking-wider uppercase"
          >
            <span>View All Packages</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {activeOffers.map((offer) => (
            <div
              key={offer.id}
              className="group bg-white rounded-2xl overflow-hidden border border-velora-border hover:border-velora-gold/50 shadow-sm hover:shadow-luxury transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative h-60 overflow-hidden bg-velora-green-900">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {offer.discountPercentage && (
                  <span className="absolute top-4 right-4 bg-velora-gold text-velora-green-900 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                    {offer.discountPercentage}% Savings
                  </span>
                )}

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] uppercase tracking-widest text-velora-gold block font-semibold">
                    Signature Package
                  </span>
                  <h3 className="font-serif text-xl font-bold leading-tight mt-0.5">
                    {offer.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <p className="text-xs text-velora-charcoal/70 line-clamp-2 leading-relaxed font-light">
                    {offer.description}
                  </p>

                  <div className="space-y-1.5 pt-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-velora-charcoal block">
                      Inclusions:
                    </span>
                    {offer.inclusions.slice(0, 3).map((inc, i) => (
                      <div key={i} className="flex items-start gap-1.5 text-[11px] text-velora-charcoal/80">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-velora-border flex items-center justify-between">
                  <div className="text-[11px] text-velora-muted flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-velora-gold" />
                    <span>Valid through 2026</span>
                  </div>

                  <button
                    onClick={() => setActiveBookingOffer(offer.id)}
                    className="bg-velora-green hover:bg-velora-green-700 text-velora-ivory text-xs font-serif font-semibold tracking-wider px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5"
                  >
                    <span>Reserve Package</span>
                    <ArrowRight className="w-3 h-3 text-velora-gold" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeBookingOffer && (
        <BookingFlowModal
          isOpen={Boolean(activeBookingOffer)}
          onClose={() => setActiveBookingOffer(null)}
        />
      )}
    </section>
  );
}

