"use client";

import React, { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight, Sparkles, ShieldAlert } from "lucide-react";
import { initialTestimonials } from "@/data/seedData";

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? initialTestimonials.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === initialTestimonials.length - 1 ? 0 : prev + 1));
  };

  const current = initialTestimonials[currentIndex];

  return (
    <section className="py-24 bg-velora-green-900 text-velora-ivory relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 text-velora-gold uppercase tracking-[0.25em] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Guest Impressions</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal">
            Voices of Velora
          </h2>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-velora-gold/20 rounded-full text-[10px] text-velora-gold/80">
            <ShieldAlert className="w-3 h-3 text-velora-gold" />
            <span>Fictional sample testimonials crafted for portfolio demonstration</span>
          </div>
        </div>

        {/* Carousel Card */}
        <div className="bg-velora-green-800/80 rounded-3xl p-8 sm:p-12 border border-velora-gold/30 shadow-luxury-lg relative backdrop-blur-md">
          <Quote className="w-12 h-12 text-velora-gold/20 absolute top-8 left-8" />

          <div className="max-w-2xl mx-auto text-center space-y-6 relative z-10">
            {/* 5-star rating */}
            <div className="flex items-center justify-center gap-1 text-velora-gold">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>

            {/* Title & Comment */}
            <h3 className="font-serif text-xl sm:text-2xl italic font-normal text-velora-ivory">
              &ldquo;{current.title}&rdquo;
            </h3>

            <p className="text-xs sm:text-sm text-velora-ivory/80 leading-relaxed font-light">
              {current.comment}
            </p>

            {/* Author Profile */}
            <div className="pt-4 flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-velora-gold/50 shadow-md">
                <img
                  src={current.avatar}
                  alt={current.author}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-serif text-base font-semibold text-velora-ivory">
                  {current.author}
                </h4>
                <div className="text-[11px] text-velora-gold/90 flex items-center justify-center gap-2 mt-0.5">
                  <span>{current.country}</span>
                  <span>•</span>
                  <span>{current.stayType} ({current.stayDate})</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center justify-between absolute inset-x-4 top-1/2 -translate-y-1/2 pointer-events-none">
            <button
              onClick={prevReview}
              aria-label="Previous testimonial"
              className="p-2.5 rounded-full bg-velora-green-900/80 border border-velora-gold/30 text-velora-gold hover:bg-velora-green-700 pointer-events-auto transition-colors shadow-md"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextReview}
              aria-label="Next testimonial"
              className="p-2.5 rounded-full bg-velora-green-900/80 border border-velora-gold/30 text-velora-gold hover:bg-velora-green-700 pointer-events-auto transition-colors shadow-md"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel indicators */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {initialTestimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === currentIndex ? "w-8 bg-velora-gold" : "w-2 bg-velora-ivory/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

