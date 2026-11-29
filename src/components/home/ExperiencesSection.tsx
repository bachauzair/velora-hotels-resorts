"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function ExperiencesSection() {
  const experiences = [
    {
      title: "Botanical Spa & Thermal Baths",
      category: "Wellness & Spa",
      description: "Organic hot stone therapies, Himalayan salt vitality rooms, and custom aromatherapy rituals.",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop",
      slug: "spa-wellness",
    },
    {
      title: "Reflection Infinity Pools",
      category: "Recreation",
      description: "Dual-tier heated waters suspended above coastal cliffs with private cabanas and chilled spritzers.",
      image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=800&auto=format&fit=crop",
      slug: "swimming-pool",
    },
    {
      title: "The Amber Room Gastronomy",
      category: "Fine Dining",
      description: "Five-course seasonal tasting menus accompanied by rare biodynamic pairings curated by sommelier masters.",
      image: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=800&auto=format&fit=crop",
      slug: "fine-dining",
    },
    {
      title: "Coastal Sailing & Yacht Slips",
      category: "Outdoor Adventure",
      description: "Private sunset catamaran cruises, secluded cove snorkeling, and dolphin reserve navigation.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
      slug: "outdoor-experiences",
    },
    {
      title: "Mindfulness & Fitness Center",
      category: "Health & Fitness",
      description: "Technogym equipment, private yoga coaching at dawn, and beachfront calisthenics pavilions.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
      slug: "fitness-center",
    },
    {
      title: "Curated Celebrations & Soirées",
      category: "Private Events",
      description: "Lush botanical lawn weddings, intimate acoustic galas, and bespoke milestone anniversary dinners.",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop",
      slug: "celebrations",
    },
  ];

  return (
    <section className="py-24 bg-velora-ivory relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-velora-gold uppercase tracking-[0.25em] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Immersive Living</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-velora-charcoal font-normal">
              Hotel Experiences
            </h2>
            <p className="text-xs sm:text-sm text-velora-muted max-w-xl font-light">
              Elevate your journey beyond accommodation with sensory rituals, culinary mastery, and coastal discovery.
            </p>
          </div>

          <Link
            href="/experiences"
            className="inline-flex items-center gap-2 font-serif text-sm font-semibold text-velora-green hover:text-velora-gold transition-colors tracking-wider uppercase"
          >
            <span>Explore All Experiences</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden bg-white border border-velora-border shadow-sm hover:shadow-luxury transition-all duration-300"
            >
              <div className="h-64 overflow-hidden relative">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <span className="absolute top-4 left-4 bg-white/90 text-velora-green-900 text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full backdrop-blur-md">
                  {exp.category}
                </span>
                <h3 className="absolute bottom-4 left-4 right-4 font-serif text-xl font-medium text-white group-hover:text-velora-gold transition-colors">
                  {exp.title}
                </h3>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-xs text-velora-charcoal/70 leading-relaxed font-light">
                  {exp.description}
                </p>
                <Link
                  href="/experiences"
                  className="inline-flex items-center gap-1.5 text-xs font-serif font-semibold text-velora-green hover:text-velora-gold transition-colors tracking-wider uppercase group-hover:underline"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

