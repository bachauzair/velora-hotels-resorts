"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Calendar, CheckCircle2, ArrowRight, Tag, ShieldCheck } from "lucide-react";
import { useHotel } from "@/context/HotelContext";
import { BookingFlowModal } from "@/components/booking/BookingFlowModal";

export default function OffersPage() {
  const { specialOffers } = useHotel();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="bg-velora-ivory min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-velora-gold uppercase tracking-[0.25em] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Privileges</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-velora-charcoal">
            Signature Packages &amp; Seasonal Offers
          </h1>
          <p className="text-xs sm:text-sm text-velora-muted leading-relaxed font-light">
            Indulge in thoughtfully bundled stays featuring bespoke dining credits, private chauffeur transfers, and restorative spa treatments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {specialOffers.map((offer) => (
            <div
              key={offer.id}
              className="bg-white rounded-2xl overflow-hidden border border-velora-border hover:border-velora-gold/50 shadow-sm hover:shadow-luxury transition-all flex flex-col justify-between"
            >
              <div className="relative h-60 overflow-hidden bg-velora-green-900">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                {offer.discountPercentage && (
                  <span className="absolute top-4 right-4 bg-velora-gold text-velora-green-900 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                    {offer.discountPercentage}% Savings
                  </span>
                )}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] uppercase tracking-widest text-velora-gold font-bold block">
                    Special Offer
                  </span>
                  <h3 className="font-serif text-xl font-bold mt-0.5">{offer.title}</h3>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <p className="text-xs text-velora-charcoal/70 line-clamp-2 leading-relaxed font-light">
                    {offer.description}
                  </p>

                  <div className="space-y-1.5 pt-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-velora-charcoal block">
                      Package Inclusions:
                    </span>
                    {offer.inclusions.map((inc, i) => (
                      <div key={i} className="flex items-start gap-1.5 text-[11px] text-velora-charcoal/80">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>

                  <div className="text-[10px] text-velora-muted pt-2 border-t border-velora-border">
                    <span>Terms: {offer.terms}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-velora-border">
                  <button
                    onClick={() => setModalOpen(true)}
                    className="w-full bg-velora-green hover:bg-velora-green-700 text-velora-ivory text-xs font-serif font-semibold tracking-wider py-2.5 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Reserve Package Stay</span>
                    <ArrowRight className="w-3.5 h-3.5 text-velora-gold" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BookingFlowModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

