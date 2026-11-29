"use client";

import React, { useState } from "react";
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";

export default function GalleryPage() {
  const allImages = [
    { url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200", title: "Velora Estate Grounds & Architecture", category: "Grounds" },
    { url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200", title: "Deluxe King Master Bedroom", category: "Suites" },
    { url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200", title: "Executive Grand Salon Living Room", category: "Suites" },
    { url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1200", title: "Cliffside Reflection Infinity Pool", category: "Pools" },
    { url: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1200", title: "The Amber Room Fine Dining Room", category: "Dining" },
    { url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200", title: "Botanical Thermal Spa Pavilions", category: "Wellness" },
    { url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1200", title: "Azure Private Pool Villa", category: "Villas" },
    { url: "https://images.unsplash.com/photo-1591088398332-8a7791972843?q=80&w=1200", title: "Superior Ocean Horizon Veranda", category: "Suites" },
    { url: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?q=80&w=1200", title: "Travertine Soaking Bath Suite", category: "Suites" },
    { url: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1200", title: "Underground Coastal Cellar Tasting", category: "Dining" },
    { url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200", title: "Emerald Coast Shoreline at Sunset", category: "Grounds" },
    { url: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1200", title: "The Royal Penthouse Panoramic Terrace", category: "Villas" },
  ];

  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ["All", "Suites", "Villas", "Dining", "Wellness", "Pools", "Grounds"];

  const filtered = activeCategory === "All"
    ? allImages
    : allImages.filter((img) => img.category === activeCategory);

  return (
    <div className="bg-velora-ivory min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-velora-gold uppercase tracking-[0.25em] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Visual Elegance</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-velora-charcoal">
            The Velora Visual Gallery
          </h1>
          <p className="text-xs sm:text-sm text-velora-muted leading-relaxed font-light">
            Immerse yourself in high-definition photography capturing the soul, design, and atmosphere of our boutique coastal retreat.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-xs px-4 py-2 rounded-full font-medium transition-all ${
                activeCategory === cat
                  ? "bg-velora-green text-velora-ivory shadow-sm font-semibold"
                  : "bg-white hover:bg-velora-border text-velora-charcoal/80 border border-velora-border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((img, idx) => (
            <div
              key={idx}
              onClick={() => setLightboxIndex(idx)}
              className="group relative h-64 rounded-xl overflow-hidden cursor-pointer shadow-sm hover:shadow-luxury border border-velora-border"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4 text-white">
                <span className="bg-velora-green-900/90 text-velora-gold text-[9px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full w-fit">
                  {img.category}
                </span>
                <div className="flex items-end justify-between">
                  <h4 className="font-serif text-sm font-semibold line-clamp-1">
                    {img.title}
                  </h4>
                  <Maximize2 className="w-4 h-4 text-velora-gold shrink-0" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxIndex !== null && (
        <div
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
        >
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) => (prev === 0 ? filtered.length - 1 : prev! - 1));
            }}
            className="absolute left-6 top-1/2 -translate-y-1/2 text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) => (prev === filtered.length - 1 ? 0 : prev! + 1));
            }}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div onClick={(e) => e.stopPropagation()} className="max-w-5xl max-h-[85vh] flex flex-col items-center">
            <img
              src={filtered[lightboxIndex].url}
              alt={filtered[lightboxIndex].title}
              className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl"
            />
            <div className="mt-4 text-center text-white">
              <h4 className="font-serif text-lg font-medium text-velora-gold">
                {filtered[lightboxIndex].title}
              </h4>
              <p className="text-xs text-white/60">
                {filtered[lightboxIndex].category} • {lightboxIndex + 1} of {filtered.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

