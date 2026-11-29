"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Award, ShieldCheck, HeartHandshake, Trees, Building2, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-velora-ivory min-h-screen py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-velora-gold uppercase tracking-[0.25em] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Our Heritage</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-velora-charcoal">
            The Velora Story: Stay Beautifully
          </h1>
          <p className="text-sm text-velora-charcoal/80 leading-relaxed font-light">
            An architectural sanctuary honoring space, silence, and genuine human warmth.
          </p>
        </div>

        {/* Narrative & Image Block */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="rounded-3xl overflow-hidden shadow-luxury border-2 border-white h-[400px]">
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200"
              alt="Velora Estate View"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-velora-charcoal/80 leading-relaxed font-light">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-velora-charcoal">
              Reimagining Luxury Hospitality
            </h2>
            <p>
              Velora Hotels &amp; Resorts was conceived as an antidote to frantic modern living. We believe that true hospitality is not defined by excess, but by deliberate restraint, thoughtful attention, and the cultivation of peace.
            </p>
            <p>
              Positioned on the Emerald Coast, our architecture blends warm natural oak, travertine stone, and natural daylight with deep emerald green hues and champagne brass accents.
            </p>
            <div className="pt-2">
              <span className="font-serif text-base italic text-velora-gold block">
                &ldquo;We don&apos;t just host guests; we create space for renewal.&rdquo;
              </span>
              <span className="text-[11px] text-velora-muted uppercase tracking-wider mt-1 block">
                — Eleanor Vance, Founder &amp; Proprietor
              </span>
            </div>
          </div>
        </div>

        {/* Bemrix Digital Showcase Notice */}
        <div className="bg-velora-green-900 text-velora-ivory p-8 sm:p-10 rounded-3xl border border-velora-gold/30 shadow-luxury space-y-4">
          <div className="inline-flex items-center gap-2 text-velora-gold text-xs uppercase tracking-widest font-semibold">
            <Building2 className="w-4 h-4 text-velora-gold" />
            <span>Bemrix Digital Portfolio Project</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
            Commercial Hospitality Technology Solutions
          </h3>
          <p className="text-xs sm:text-sm text-velora-ivory/80 leading-relaxed font-light">
            This application is designed and engineered by <strong>Bemrix Digital</strong> as a flagship portfolio project, demonstrating our ability to build end-to-end commercial software for boutique hotels, luxury resorts, and hospitality management groups.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs text-velora-gold">
            <div className="p-3 bg-velora-green-800 rounded-xl border border-velora-gold/20">
              <span className="font-semibold block text-white">Full-Stack Booking Engine</span>
              <span className="text-[11px] text-velora-ivory/70 mt-1 block">Real-time availability, double booking prevention, rate plans.</span>
            </div>
            <div className="p-3 bg-velora-green-800 rounded-xl border border-velora-gold/20">
              <span className="font-semibold block text-white">Front Desk &amp; PMS Operations</span>
              <span className="text-[11px] text-velora-ivory/70 mt-1 block">Check-in, room assignments, visual matrix calendar.</span>
            </div>
            <div className="p-3 bg-velora-green-800 rounded-xl border border-velora-gold/20">
              <span className="font-semibold block text-white">Housekeeping &amp; Maintenance</span>
              <span className="text-[11px] text-velora-ivory/70 mt-1 block">Mobile task boards, status sync, automated inspection.</span>
            </div>
          </div>
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-velora-charcoal/80">
          <div className="bg-white p-6 rounded-2xl border border-velora-border space-y-2">
            <Trees className="w-5 h-5 text-velora-gold" />
            <h4 className="font-serif text-base font-semibold text-velora-charcoal">Eco-Conscious Sanctuary</h4>
            <p className="text-velora-muted leading-relaxed font-light">
              Zero single-use plastics, geothermal energy systems, and biological water recycling throughout our grounds.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-velora-border space-y-2">
            <HeartHandshake className="w-5 h-5 text-velora-gold" />
            <h4 className="font-serif text-base font-semibold text-velora-charcoal">Intuitive Butler Care</h4>
            <p className="text-velora-muted leading-relaxed font-light">
              Personal hosts assigned to anticipate special dietary preferences, pillow choices, and private itineraries.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-velora-border space-y-2">
            <ShieldCheck className="w-5 h-5 text-velora-gold" />
            <h4 className="font-serif text-base font-semibold text-velora-charcoal">Discreet Privacy</h4>
            <p className="text-velora-muted leading-relaxed font-light">
              Private detached villa enclaves, soundproofed suite perimeters, and discreet VIP arrival pathways.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

