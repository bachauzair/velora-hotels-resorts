"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Sparkles,
  Utensils,
  Waves,
  HeartHandshake,
  Compass,
  ArrowRight,
  Eye,
  Info,
} from "lucide-react";

interface ResortLocation {
  id: string;
  name: string;
  category: string;
  x: number; // percentage from left
  y: number; // percentage from top
  image: string;
  description: string;
  hours: string;
  highlight: string;
  linkText: string;
  linkHref: string;
}

const RESORT_LOCATIONS: ResortLocation[] = [
  {
    id: "lobby",
    name: "Main Pavilion & Grand Reception",
    category: "Arrival & Concierge",
    x: 48,
    y: 78,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800",
    description: "Our welcome sanctuary featuring botanical water courts, check-in lounge, and 24-hour private concierge.",
    hours: "Open 24 Hours",
    highlight: "Welcome Champagne & Fresh Towel Ceremony",
    linkText: "Meet Our Team",
    linkHref: "/about",
  },
  {
    id: "amber-room",
    name: "The Amber Room Dining",
    category: "Gastronomy",
    x: 32,
    y: 54,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800",
    description: "Michelin-inspired coastal seafood, artisan grill, and an underground sommelier cellar containing 1,200 vintages.",
    hours: "Dinner: 18:30 – 22:30",
    highlight: "5-Course Tasting Menu with Wine Pairing",
    linkText: "View Dining Menus",
    linkHref: "/dining",
  },
  {
    id: "pool",
    name: "Horizon Infinity Pool & Cabanas",
    category: "Leisure & Swim",
    x: 55,
    y: 42,
    image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=800",
    description: "60-meter heated oceanfront infinity pool flanked by teak sunbeds, private cabanas, and swim-up spritz bar.",
    hours: "07:00 – 20:00 Daily",
    highlight: "Complimentary Evian mists & chilled fruit skewers",
    linkText: "Explore Pool & Beach",
    linkHref: "/experiences",
  },
  {
    id: "spa",
    name: "Serenity Botanical Spa & Thermal Baths",
    category: "Wellness & Holistic Care",
    x: 72,
    y: 62,
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800",
    description: "Ancient thermal bathing circuits, aromatherapy saunas, Himalayan salt lounge, and couples' massage pavilions.",
    hours: "08:00 – 20:00 Daily",
    highlight: "90-Min Marine Algae Detox Ritual",
    linkText: "Discover Spa Journeys",
    linkHref: "/experiences",
  },
  {
    id: "villas",
    name: "Private Oceanfront Villas",
    category: "Exclusive Accommodations",
    x: 78,
    y: 28,
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=800",
    description: "Secluded multi-bedroom sanctuaries with private infinity plunge pools, outdoor rainfall showers, and butler service.",
    hours: "Private Guest Access",
    highlight: "Direct Ocean Access & Sunset Terrace",
    linkText: "Reserve Private Villa",
    linkHref: "/rooms",
  },
  {
    id: "beach",
    name: "Private White Sand Shore & Marina",
    category: "Water Sports & Yachting",
    x: 24,
    y: 24,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800",
    description: "Pristine protected coral lagoon offering paddleboarding, snorkeling gear, and sunset catamaran charters.",
    hours: "Dawn to Dusk",
    highlight: "Private Catamaran Sunset Sailing",
    linkText: "Plan Experiences",
    linkHref: "/experiences",
  },
  {
    id: "helipad",
    name: "Helipad & VIP Chauffeur Courtyard",
    category: "Arrival & Transfers",
    x: 18,
    y: 84,
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=800",
    description: "Private executive heliport for direct 12-minute transfers from international terminals, paired with Mercedes S-Class fleets.",
    hours: "On Demand",
    highlight: "Curbside Luggage Valet & Jet Transfers",
    linkText: "Arrange Chauffeur",
    linkHref: "/contact",
  },
];

export default function ResortMapPage() {
  const [selectedLocation, setSelectedLocation] = useState<ResortLocation>(RESORT_LOCATIONS[0]);
  const [hoveredLocation, setHoveredLocation] = useState<ResortLocation | null>(null);

  const active = hoveredLocation || selectedLocation;

  return (
    <div className="min-h-screen bg-velora-ivory">
      {/* Page Header */}
      <section className="pt-28 pb-12 bg-velora-green-900 text-velora-ivory relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C5A46D_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="text-velora-gold text-xs uppercase tracking-[0.3em] font-semibold block">
              Architectural Tour
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-light tracking-wide">
              Interactive Resort Campus Map
            </h1>
            <p className="text-sm text-velora-ivory/70 max-w-xl">
              Explore Velora&apos;s 45-acre oceanfront coastal enclave, from our private coral lagoon and Michelin dining pavilion to secluded clifftop villas.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs text-velora-gold/90 bg-white/5 border border-velora-gold/30 px-4 py-2.5 rounded-xl">
            <Info className="w-4 h-4 text-velora-gold shrink-0" />
            <span>Click or hover on map pins to reveal sanctuary details</span>
          </div>
        </div>
      </section>

      {/* Interactive Map Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Map Canvas (2 Columns) */}
          <div className="lg:col-span-2 relative rounded-3xl overflow-hidden shadow-2xl border-2 border-velora-gold/30 bg-velora-green-950 aspect-[4/3] group">
            {/* Background High-Res Aerial Resort Canvas */}
            <div className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1600"
                alt="Velora Resort Campus Aerial Canvas"
                fill
                priority
                className="object-cover opacity-85 group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-velora-green-950/80 via-transparent to-velora-green-950/40" />
            </div>

            {/* Compass Rose */}
            <div className="absolute top-6 left-6 z-20 bg-velora-green-900/80 backdrop-blur-md border border-velora-gold/40 p-3 rounded-full text-velora-gold flex items-center justify-center shadow-lg">
              <Compass className="w-6 h-6 animate-spin-slow" />
            </div>

            {/* Interactive Pins */}
            {RESORT_LOCATIONS.map((loc) => {
              const isSelected = selectedLocation.id === loc.id;
              const isHovered = hoveredLocation?.id === loc.id;

              return (
                <div
                  key={loc.id}
                  style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 z-30"
                  onMouseEnter={() => setHoveredLocation(loc)}
                  onMouseLeave={() => setHoveredLocation(null)}
                >
                  <button
                    onClick={() => setSelectedLocation(loc)}
                    aria-label={`View details for ${loc.name}`}
                    className={`relative flex items-center justify-center transition-transform duration-300 ${
                      isSelected || isHovered ? "scale-125" : "scale-100 hover:scale-110"
                    }`}
                  >
                    {/* Pulsing ring */}
                    <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-velora-gold opacity-60"></span>
                    {/* Pin badge */}
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shadow-2xl border-2 transition-colors ${
                        isSelected || isHovered
                          ? "bg-velora-gold text-velora-green-950 border-white"
                          : "bg-velora-green-900 text-velora-gold border-velora-gold"
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5 fill-current" />
                    </div>
                  </button>

                  {/* Micro label pill */}
                  <div
                    className={`absolute top-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase backdrop-blur-md transition-all pointer-events-none shadow-md ${
                      isSelected || isHovered
                        ? "bg-velora-green-900 text-velora-gold border border-velora-gold opacity-100"
                        : "bg-black/60 text-white/90 border border-white/20 opacity-0 group-hover:opacity-80"
                    }`}
                  >
                    {loc.name.split(" ")[0]} {loc.name.split(" ")[1] || ""}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Location Detail Card (1 Column) */}
          <div className="bg-white rounded-3xl p-6 border border-velora-gold/40 shadow-xl space-y-5 animate-in fade-in duration-300">
            <div className="relative h-48 rounded-2xl overflow-hidden border border-velora-border">
              <Image
                src={active.image}
                alt={active.name}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute top-3 right-3 bg-velora-green-900/90 text-velora-gold px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase border border-velora-gold/40">
                {active.category}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-widest text-velora-gold font-bold block">
                Highlighted Landmark
              </span>
              <h3 className="font-serif text-2xl text-velora-green-900 leading-snug">
                {active.name}
              </h3>
              <p className="text-xs text-velora-charcoal/80 leading-relaxed">
                {active.description}
              </p>
            </div>

            <div className="p-3.5 bg-velora-ivory/60 rounded-xl border border-velora-border space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-velora-charcoal/70">
                <span className="font-medium text-velora-green-900">Operating Schedule:</span>
                <span>{active.hours}</span>
              </div>
              <div className="flex items-center justify-between text-velora-charcoal/70">
                <span className="font-medium text-velora-green-900">Signature Amenity:</span>
                <span className="text-velora-gold-hover font-medium">{active.highlight}</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href={active.linkHref}
                className="w-full flex items-center justify-center gap-2 bg-velora-green-900 hover:bg-velora-green-800 text-velora-gold py-3 rounded-xl text-xs font-semibold tracking-wider uppercase transition-colors shadow-sm"
              >
                <span>{active.linkText}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Quick Location Carousel / Selector */}
            <div className="pt-4 border-t border-velora-border space-y-2">
              <span className="text-[10px] uppercase tracking-wider text-velora-charcoal/60 font-semibold block">
                Jump To Landmark:
              </span>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                {RESORT_LOCATIONS.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => setSelectedLocation(l)}
                    className={`text-left p-2 rounded-lg border transition-all truncate ${
                      selectedLocation.id === l.id
                        ? "bg-velora-gold/15 text-velora-green-900 border-velora-gold font-medium"
                        : "bg-velora-ivory/40 text-velora-charcoal/70 border-velora-border hover:border-velora-gold/40"
                    }`}
                  >
                    {l.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

