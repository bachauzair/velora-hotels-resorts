"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

export function GallerySection() {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
      title: "Velora Coastal Architecture",
      category: "Estate Exterior",
    },
    {
      url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop",
      title: "Executive Grand Salon Suite",
      category: "Suites",
    },
    {
      url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1200&auto=format&fit=crop",
      title: "Suspended Cliffside Infinity Pool",
      category: "Recreation",
    },
    {
      url: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1200&auto=format&fit=crop",
      title: "The Amber Room Gastronomic Dining",
      category: "Dining",
    },
    {
      url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop",
      title: "Botanical Thermal Spa Pavilions",
      category: "Wellness",
    },
    {
      url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1200&auto=format&fit=crop",
      title: "Azure Pool Villa Plunge Sanctuary",
      category: "Villas",
    },
  ];

  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex === null) return;
    setActiveImageIndex(activeImageIndex === 0 ? images.length - 1 : activeImageIndex - 1);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex === null) return;
    setActiveImageIndex(activeImageIndex === images.length - 1 ? 0 : activeImageIndex + 1);
  };

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-velora-gold uppercase tracking-[0.25em] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Visual Poise</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-velora-charcoal font-normal">
              Atmosphere &amp; Estates
            </h2>
            <p className="text-xs sm:text-sm text-velora-muted max-w-xl font-light">
              Explore the tactile textures, luminous daylight, and serene vistas that define the Velora sanctuary.
            </p>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 font-serif text-sm font-semibold text-velora-green hover:text-velora-gold transition-colors tracking-wider uppercase"
          >
            <span>View Complete Gallery</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, idx) => (
            <div
              key={idx}
              onClick={() => setActiveImageIndex(idx)}
              className="group relative h-72 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-luxury border border-velora-border"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              <span className="absolute top-4 left-4 bg-white/90 text-velora-green-900 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full backdrop-blur-md">
                {img.category}
              </span>

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                <div>
                  <h4 className="font-serif text-base font-semibold text-white group-hover:text-velora-gold transition-colors">
                    {img.title}
                  </h4>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-velora-gold group-hover:text-velora-green-900 transition-colors">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeImageIndex !== null && (
        <div
          onClick={() => setActiveImageIndex(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
        >
          <button
            onClick={() => setActiveImageIndex(null)}
            aria-label="Close fullscreen gallery viewer"
            className="absolute top-6 right-6 text-white/70 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={prevImage}
            aria-label="Previous image"
            className="absolute left-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextImage}
            aria-label="Next image"
            className="absolute right-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl max-h-[85vh] flex flex-col items-center"
          >
            <img
              src={images[activeImageIndex].url}
              alt={images[activeImageIndex].title}
              className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl"
            />
            <div className="mt-4 text-center text-white">
              <h4 className="font-serif text-lg font-medium text-velora-gold">
                {images[activeImageIndex].title}
              </h4>
              <p className="text-xs text-white/60">
                {images[activeImageIndex].category} • {activeImageIndex + 1} of {images.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

