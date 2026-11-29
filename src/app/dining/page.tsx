"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Utensils, Wine, Clock, Award, ArrowRight, Check } from "lucide-react";

export default function DiningPage() {
  const menus = [
    {
      name: "The 5-Course Autumn Tasting Menu",
      price: "$145 per guest",
      winePairing: "+$85 Grand Cru Pairing",
      courses: [
        "Amuse-Bouche: Chilled Emerald Oyster with Sea Kelp & Yuzu Emulsion",
        "First: Heirloom Beet Carpaccio, Truffled Goat Curd, Roasted Hazelnuts",
        "Second: Pan-Seared Wild Turbot, Saffron Sunchoke Velouté, Sea Herbs",
        "Main: Roasted Heritage Duck Breast, Blackberry Port Reduction, Parsnip Mousseline",
        "Dessert: Smoked Madagascar Vanilla Soufflé, 70% Single-Origin Cocoa Sorbet",
      ],
    },
    {
      name: "Coastal Cellar À La Carte",
      price: "À La Carte Selection",
      winePairing: "Sommelier by the Glass Available",
      courses: [
        "Crispy Sea Bream Tartare with Golden Osetra Caviar ($38)",
        "Handmade Agnolotti with Wild Morel Mushrooms & Aged Parmigiano ($42)",
        "Prime Wagyu Striploin A5 with Bone Marrow Glaze ($78)",
        "Wood-Fired Wild Mediterranean Langoustines with Garlic Herb Butter ($65)",
        "Meyer Lemon & Thyme Tart with Crème Fraîche Gelato ($22)",
      ],
    },
  ];

  return (
    <div className="bg-velora-ivory min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-velora-gold uppercase tracking-[0.25em] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Gastronomic Mastery</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-velora-charcoal">
            The Amber Room &amp; Coastal Cellar
          </h1>
          <p className="text-xs sm:text-sm text-velora-muted leading-relaxed font-light">
            A celebration of hyper-seasonal coastal produce, French technique, and rare biodynamic vintages curated under the vision of Executive Chef Antoine Laurent.
          </p>
        </div>

        {/* Hero Feature Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="rounded-3xl overflow-hidden shadow-luxury border-2 border-white h-[440px]">
            <img
              src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1200&auto=format&fit=crop"
              alt="The Amber Room Dining Room"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-6">
            <span className="text-xs font-serif text-velora-gold tracking-widest uppercase">
              Michelin Guide Recommended • 2026
            </span>
            <h2 className="font-serif text-3xl text-velora-charcoal font-semibold">
              The Philosophy of Flavor &amp; Provenance
            </h2>
            <p className="text-xs sm:text-sm text-velora-charcoal/80 leading-relaxed font-light">
              We work in direct partnership with local sustainable fishermen and artisanal biodynamic growers. Each dish is composed to honor the pristine freshness of the Emerald Coast.
            </p>

            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-2 text-velora-charcoal">
                <Clock className="w-4 h-4 text-velora-gold" />
                <span>Dinner Service: Daily 18:00 – 22:30 (Reservations required)</span>
              </div>
              <div className="flex items-center gap-2 text-velora-charcoal">
                <Clock className="w-4 h-4 text-velora-gold" />
                <span>Artisan Breakfast: Daily 07:00 – 11:00 (À la carte &amp; buffet)</span>
              </div>
              <div className="flex items-center gap-2 text-velora-charcoal">
                <Wine className="w-4 h-4 text-velora-gold" />
                <span>Private Sommelier Cellar Tours: By appointment</span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <Link
                href="/contact"
                className="bg-velora-green hover:bg-velora-green-700 text-velora-ivory font-serif text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-lg shadow-md transition-all flex items-center gap-2"
              >
                <span>Book a Table with Concierge</span>
                <ArrowRight className="w-3.5 h-3.5 text-velora-gold" />
              </Link>
            </div>
          </div>
        </div>

        {/* Sample Tasting Menus */}
        <div className="space-y-8">
          <h3 className="font-serif text-2xl sm:text-3xl text-velora-charcoal font-semibold text-center">
            Curated Tasting Menus
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {menus.map((menu, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-2xl border border-velora-border shadow-sm space-y-6"
              >
                <div className="flex items-start justify-between border-b border-velora-border pb-4">
                  <div>
                    <h4 className="font-serif text-xl font-bold text-velora-charcoal">
                      {menu.name}
                    </h4>
                    <p className="text-[11px] text-velora-gold-dark font-medium mt-0.5">
                      {menu.winePairing}
                    </p>
                  </div>
                  <span className="font-serif text-lg font-bold text-velora-green">
                    {menu.price}
                  </span>
                </div>

                <div className="space-y-3">
                  {menu.courses.map((course, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-velora-charcoal/80">
                      <span className="font-serif text-velora-gold font-bold">•</span>
                      <span className="leading-relaxed">{course}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

