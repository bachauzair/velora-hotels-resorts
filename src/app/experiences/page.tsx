"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Clock, CheckCircle2, ArrowRight } from "lucide-react";
import { useHotel } from "@/context/HotelContext";
import { formatCurrency } from "@/lib/utils";

export default function ExperiencesPage() {
  const { hotelServices } = useHotel();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Wellness & Spa", "Dining", "Transport", "Concierge"];

  const filtered = selectedCategory === "All"
    ? hotelServices
    : hotelServices.filter((s) => s.category === selectedCategory);

  return (
    <div className="bg-velora-ivory min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-velora-gold uppercase tracking-[0.25em] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Unrivaled Moments</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-velora-charcoal">
            Hotel Experiences &amp; Holistic Services
          </h1>
          <p className="text-xs sm:text-sm text-velora-muted leading-relaxed font-light">
            Indulge in tailored sensory rituals, private sailboat charters, restorative spa treatments, and Michelin-caliber dining arranged by our personal concierge.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs px-4 py-2 rounded-full font-medium transition-all ${
                selectedCategory === cat
                  ? "bg-velora-green text-velora-ivory shadow-sm font-semibold"
                  : "bg-white hover:bg-velora-border text-velora-charcoal/80 border border-velora-border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((service) => (
            <div
              key={service.id}
              className="bg-white p-6 rounded-2xl border border-velora-border shadow-sm hover:shadow-luxury transition-all flex flex-col justify-between space-y-4"
            >
              <div>
                <span className="text-[10px] uppercase tracking-widest text-velora-gold font-bold block mb-1">
                  {service.category}
                </span>
                <h3 className="font-serif text-xl font-semibold text-velora-charcoal mb-2">
                  {service.name}
                </h3>
                <p className="text-xs text-velora-charcoal/70 leading-relaxed font-light">
                  {service.description}
                </p>
              </div>

              <div className="pt-4 border-t border-velora-border flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-velora-muted uppercase block">Experience Fee</span>
                  <span className="font-serif text-xl font-bold text-velora-green">
                    {formatCurrency(service.price)}
                  </span>
                  <span className="text-[10px] text-velora-muted ml-1 font-normal">
                    /{service.priceType}
                  </span>
                </div>

                <Link
                  href="/contact"
                  className="bg-velora-green hover:bg-velora-green-700 text-velora-ivory text-xs font-serif font-semibold tracking-wider px-4 py-2 rounded-lg transition-colors"
                >
                  Reserve with Concierge
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

