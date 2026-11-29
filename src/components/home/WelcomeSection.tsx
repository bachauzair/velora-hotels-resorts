"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Award, HeartHandshake, Compass } from "lucide-react";

export function WelcomeSection() {
  return (
    <section className="py-24 bg-velora-ivory relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Imagery Grid with Layered Luxury Styling */}
          <div className="relative">
            <div className="relative z-10 w-4/5 rounded-2xl overflow-hidden shadow-luxury border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop"
                alt="Velora Luxury Suite Interior"
                className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="absolute -bottom-8 -right-4 z-20 w-3/5 rounded-2xl overflow-hidden shadow-luxury-lg border-4 border-white hidden sm:block">
              <img
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop"
                alt="Velora Botanical Spa"
                className="w-full h-[280px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Floating Luxury Seal */}
            <div className="absolute top-6 right-8 z-30 bg-velora-green-900 text-velora-ivory p-4 rounded-xl border border-velora-gold/40 shadow-xl hidden md:flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-velora-green-800 border border-velora-gold/50 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5 text-velora-gold" />
              </div>
              <div>
                <span className="font-serif text-sm font-bold block text-velora-gold">
                  World Luxury Hotel
                </span>
                <span className="text-[10px] text-velora-ivory/70 uppercase tracking-widest">
                  Nominee 2026
                </span>
              </div>
            </div>
          </div>

          {/* Right: Narrative Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 text-velora-gold uppercase tracking-[0.25em] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Welcome to Velora</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-velora-charcoal font-normal leading-[1.2]">
              A Sanctuary of <br />
              <span className="italic font-serif text-velora-green">Elegance &amp; Gentle Tranquility</span>
            </h2>

            <p className="text-sm sm:text-base text-velora-charcoal/80 leading-relaxed font-light">
              Founded on the belief that true luxury lies in quiet moments, Velora Hotels &amp; Resorts creates a harmonious dialogue between modern architectural refinement and pristine coastal nature.
            </p>

            <p className="text-xs sm:text-sm text-velora-charcoal/70 leading-relaxed font-light">
              Every detail—from hand-selected Egyptian linens and bespoke organic amenities to personalized culinary voyages crafted by our master sommeliers—has been curated to ensure your stay is not merely comfortable, but deeply transformative.
            </p>

            {/* Three Pillar Points */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-velora-green-100 rounded-lg text-velora-green shrink-0">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-velora-charcoal">
                    Idyllic Setting
                  </h4>
                  <p className="text-[11px] text-velora-muted leading-tight mt-0.5">
                    Private coastline &amp; botanical flora.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-velora-green-100 rounded-lg text-velora-green shrink-0">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-velora-charcoal">
                    Intuitive Service
                  </h4>
                  <p className="text-[11px] text-velora-muted leading-tight mt-0.5">
                    Attentive 24/7 dedicated concierge.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Link */}
            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 font-serif text-sm font-semibold text-velora-green hover:text-velora-green-700 tracking-wider group border-b border-velora-green pb-1"
              >
                <span>Discover Our Heritage &amp; Philosophy</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

