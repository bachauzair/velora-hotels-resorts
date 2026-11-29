"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, ShieldCheck, Star, Sun } from "lucide-react";
import { BookingSearchPanel } from "./BookingSearchPanel";
import { BookingFlowModal } from "@/components/booking/BookingFlowModal";

export function HeroSection() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-between pt-16 pb-20 overflow-hidden bg-velora-green-900">
      {/* Background Image with Cinematic Luxury Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000&auto=format&fit=crop"
          alt="Velora Hotels & Resorts Luxury Estate"
          className="w-full h-full object-cover object-center scale-105 animate-pulse duration-[10000ms]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-velora-green-900 via-velora-green-900/60 to-velora-green-900/40 backdrop-blur-[1px]" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto text-center space-y-6 pt-10">
        {/* Luxury Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-velora-green-800/80 border border-velora-gold/30 text-velora-gold text-xs uppercase tracking-[0.25em] shadow-gold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>A Bemrix Digital Luxury Hospitality Showcase</span>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal text-velora-ivory tracking-tight max-w-4xl mx-auto leading-[1.1]">
          Your Escape. <br />
          <span className="italic font-light gold-gradient-text">Your Perfect Stay.</span>
        </h1>

        {/* Supporting Subtext */}
        <p className="text-sm sm:text-base md:text-lg text-velora-ivory/80 max-w-2xl mx-auto font-light leading-relaxed">
          Discover thoughtfully designed spaces, exceptional personalized hospitality, and unforgettable moments in our tranquil coastal sanctuary.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/rooms"
            className="bg-velora-gold hover:bg-velora-gold-hover text-velora-green-900 font-serif text-sm uppercase tracking-widest font-semibold px-8 py-3.5 rounded-lg shadow-gold transition-all duration-200 transform hover:-translate-y-0.5 flex items-center gap-2"
          >
            <span>Explore Rooms &amp; Suites</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            onClick={() => setBookingModalOpen(true)}
            className="bg-white/10 hover:bg-white/20 text-velora-ivory border border-velora-ivory/30 font-serif text-sm uppercase tracking-widest px-8 py-3.5 rounded-lg backdrop-blur-md transition-all duration-200 flex items-center gap-2"
          >
            <span>Instant Reservation</span>
          </button>
        </div>

        {/* Micro Credibility Indicators */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-velora-ivory/70">
          <div className="flex items-center gap-1.5">
            <div className="flex text-velora-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span>5-Star Luxury Standards</span>
          </div>
          <span className="hidden sm:inline">•</span>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-velora-gold" />
            <span>Guaranteed Direct Best Rate</span>
          </div>
          <span className="hidden sm:inline">•</span>
          <span>Complimentary Artisan Breakfast</span>
        </div>

        {/* Live Resort Atmospheric Conditions Widget */}
        <div className="pt-2">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-black/40 border border-velora-gold/30 text-velora-ivory/90 text-xs backdrop-blur-md">
            <span className="flex items-center gap-1.5 text-velora-gold font-medium">
              <Sun className="w-3.5 h-3.5 text-amber-400" />
              <span>78°F / 25°C &bull; Sunny</span>
            </span>
            <span className="text-white/40">&bull;</span>
            <span className="text-velora-ivory/80 hidden sm:inline">Coastal Breeze 8 kts</span>
            <span className="text-white/40 hidden sm:inline">&bull;</span>
            <span className="text-velora-ivory/80">Ocean: 74°F</span>
            <span className="text-white/40">&bull;</span>
            <span className="text-velora-gold">Sunset: 18:42</span>
          </div>
        </div>
      </div>

      {/* Floating Booking Search Engine Bar */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-12">
        <BookingSearchPanel />
      </div>

      {/* Instant Booking Modal */}
      <BookingFlowModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
      />
    </section>
  );
}

