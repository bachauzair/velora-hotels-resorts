"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Utensils, Sparkles, Wine, Clock, Award } from "lucide-react";

export function DiningSection() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Visual Showcase */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4 relative">
            <div className="space-y-4">
              <div className="h-64 rounded-2xl overflow-hidden shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=800&auto=format&fit=crop"
                  alt="The Amber Room Fine Dining Interior"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="h-48 rounded-2xl overflow-hidden shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop"
                  alt="Artisanal Coastal Dish"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            <div className="space-y-4 pt-8">
              <div className="h-48 rounded-2xl overflow-hidden shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=800&auto=format&fit=crop"
                  alt="Curated Wine Cellar Tasting"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="h-64 rounded-2xl overflow-hidden shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop"
                  alt="Gourmet Plating"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            {/* Chef Recognition Badge */}
            <div className="absolute -bottom-4 left-6 bg-velora-green-900 text-velora-ivory p-4 rounded-xl border border-velora-gold/40 shadow-xl hidden sm:flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-velora-green-800 border border-velora-gold/40 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5 text-velora-gold" />
              </div>
              <div>
                <span className="font-serif text-sm font-bold text-velora-gold block">
                  Michelin Guide Recommended
                </span>
                <span className="text-[10px] text-velora-ivory/70 uppercase tracking-widest">
                  Executive Chef Antoine Laurent
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Culinary Narrative */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 text-velora-gold uppercase tracking-[0.25em] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Gastronomy</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-velora-charcoal font-normal leading-[1.2]">
              The Amber Room &amp; <br />
              <span className="italic font-serif text-velora-green">Coastal Cellar</span>
            </h2>

            <p className="text-sm text-velora-charcoal/80 leading-relaxed font-light">
              Dining at Velora is an ode to local provenance and French culinary artistry. Executive Chef Antoine Laurent crafts hyper-seasonal tasting menus driven by daily catches from our local waters and organic produce from our estate gardens.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 p-3 bg-velora-ivory rounded-xl border border-velora-border">
                <Wine className="w-5 h-5 text-velora-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-sm font-semibold text-velora-charcoal">
                    Private Cellar Sommelier Pairings
                  </h4>
                  <p className="text-[11px] text-velora-muted mt-0.5">
                    Over 800 hand-selected biodynamic and vintage bottles resting in our temperature-controlled cellar.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-velora-ivory rounded-xl border border-velora-border">
                <Clock className="w-5 h-5 text-velora-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-sm font-semibold text-velora-charcoal">
                    24-Hour In-Residence Dining
                  </h4>
                  <p className="text-[11px] text-velora-muted mt-0.5">
                    Artisanal midnight menus, champagne service, and balcony breakfasts delivered with white-glove precision.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/dining"
                className="bg-velora-green hover:bg-velora-green-700 text-velora-ivory font-serif text-sm tracking-wider font-semibold px-6 py-3 rounded-lg shadow-md transition-all flex items-center gap-2"
              >
                <span>Explore Menus &amp; Reserve</span>
                <ArrowRight className="w-4 h-4 text-velora-gold" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

