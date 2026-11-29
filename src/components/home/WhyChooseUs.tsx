"use client";

import React from "react";
import {
  Bed,
  HeartHandshake,
  Trees,
  UtensilsCrossed,
  Sparkles,
  Smartphone,
} from "lucide-react";

export function WhyChooseUs() {
  const pillars = [
    {
      icon: Bed,
      title: "Premium Accommodation",
      description: "Artisanal custom furniture, organic Egyptian linens, acoustic soundproofing, and deep travertine soaking baths.",
    },
    {
      icon: HeartHandshake,
      title: "Personalized Hospitality",
      description: "Intuitive butler and concierge care anticipating preferences before arrival with genuine warmth.",
    },
    {
      icon: Trees,
      title: "Enchanting Surroundings",
      description: "Nestled along tranquil azure coastlines, framed by preserved botanical palms and meditative gardens.",
    },
    {
      icon: UtensilsCrossed,
      title: "Exceptional Dining",
      description: "Five-star culinary journeys led by master chefs, celebrating farm-to-table coastal delicacies and vintage cellar reserves.",
    },
    {
      icon: Sparkles,
      title: "Modern Holistic Facilities",
      description: "Vitality thermal pools, private yacht slips, open-air yoga pavilions, and state-of-the-art wellness technology.",
    },
    {
      icon: Smartphone,
      title: "Effortless Online Booking",
      description: "Real-time room availability, guaranteed best rates, transparent pricing, and instant front desk confirmation.",
    },
  ];

  return (
    <section className="py-24 bg-velora-green-900 text-velora-ivory relative overflow-hidden">
      {/* Subtle gold ornamental accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-velora-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-velora-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 text-velora-gold uppercase tracking-[0.25em] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Velora Distinction</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight">
            Why Choose Velora?
          </h2>
          <p className="text-xs sm:text-sm text-velora-ivory/70 font-light leading-relaxed">
            Every element of the guest journey is thoughtfully composed to create harmony, ease, and timeless memories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-velora-green-800/60 p-8 rounded-2xl border border-velora-gold/20 hover:border-velora-gold/50 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="w-12 h-12 rounded-xl bg-velora-green-700/80 border border-velora-gold/30 flex items-center justify-center mb-5 text-velora-gold group-hover:scale-110 group-hover:bg-velora-gold group-hover:text-velora-green-900 transition-all">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-velora-ivory mb-2 group-hover:text-velora-gold transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-velora-ivory/70 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
