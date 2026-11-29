"use client";

import React from "react";
import { MapPin, Plane, Car, Sparkles, Navigation, Phone, Mail, Clock, Info } from "lucide-react";
import { useHotel } from "@/context/HotelContext";

export function LocationSection() {
  const { settings } = useHotel();

  const attractions = [
    { name: "Azure Bay Coral Reef Sanctuary", distance: "0.8 miles", time: "5 min boat charter" },
    { name: "Emerald Bluff Lighthouse & Lookout", distance: "2.4 miles", time: "8 min private transfer" },
    { name: "Old Port Artisanal Marina & Market", distance: "4.1 miles", time: "12 min private transfer" },
    { name: "Azure Bay International Airport (AZB)", distance: "14.2 miles", time: "25 min chauffeur" },
  ];

  return (
    <section className="py-24 bg-velora-ivory relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Details & Travel information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 text-velora-gold uppercase tracking-[0.25em] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Location &amp; Access</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl text-velora-charcoal font-normal leading-[1.2]">
              Secluded Coastal Enclave, <br />
              <span className="italic font-serif text-velora-green">Effortlessly Accessible</span>
            </h2>

            <div className="p-4 bg-amber-50/80 rounded-xl border border-amber-200/80 text-amber-900 text-xs flex items-start gap-2.5">
              <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold block">Fictional Demo Location</span>
                <span>
                  Velora Hotels &amp; Resorts is an illustrative showcase property engineered by Bemrix Digital for hospitality demonstrations.
                </span>
              </div>
            </div>

            <div className="space-y-3 text-xs text-velora-charcoal/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-velora-gold shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block text-velora-charcoal">Resort Address</span>
                  <span>{settings.address}, {settings.city}, {settings.country}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Plane className="w-4 h-4 text-velora-gold shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block text-velora-charcoal">Arrival by Air</span>
                  <span>
                    Direct regional flights arriving into Azure Bay International (AZB). Complimentary private Mercedes chauffeur for Executive Suite &amp; Villa guests.
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Car className="w-4 h-4 text-velora-gold shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block text-velora-charcoal">Valet &amp; Parking</span>
                  <span>
                    24/7 complimentary secure valet parking with EV superchargers.
                  </span>
                </div>
              </div>
            </div>

            {/* Nearby Points of Interest */}
            <div className="pt-2">
              <h4 className="font-serif text-sm font-semibold text-velora-charcoal uppercase tracking-wider mb-2">
                Curated Nearby Discoveries
              </h4>
              <div className="space-y-2">
                {attractions.map((att, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-velora-border text-xs"
                  >
                    <span className="text-velora-charcoal font-medium">{att.name}</span>
                    <span className="text-velora-muted text-[11px]">{att.distance} ({att.time})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Stylized Visual Map Representation */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden border-2 border-white shadow-luxury bg-velora-green-900 h-[480px]">
              {/* Simulated Coastal Topographic Satellite Map */}
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop"
                alt="Azure Bay Map Aerial"
                className="w-full h-full object-cover filter brightness-[0.75] contrast-[1.1]"
              />
              <div className="absolute inset-0 bg-velora-green-900/30 backdrop-blur-[0.5px]" />

              {/* Pinpoint Indicator */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center group cursor-pointer">
                <div className="relative flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-velora-gold/30 animate-ping absolute" />
                  <div className="w-10 h-10 rounded-full bg-velora-gold text-velora-green-900 flex items-center justify-center shadow-gold border-2 border-white relative z-10 font-serif font-bold text-lg">
                    V
                  </div>
                </div>

                <div className="mt-2 bg-velora-green-900/95 text-velora-ivory px-4 py-2 rounded-xl shadow-xl border border-velora-gold/40 text-xs backdrop-blur-md">
                  <span className="font-serif font-bold text-velora-gold block text-sm">
                    Velora Hotels &amp; Resorts
                  </span>
                  <span className="text-[10px] text-velora-ivory/80">
                    Emerald Coast Shoreline, Azure Bay
                  </span>
                </div>
              </div>

              {/* Map Floating Tools */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-3.5 rounded-xl border border-velora-border flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-velora-charcoal">
                  <Navigation className="w-4 h-4 text-velora-green" />
                  <span className="font-medium">Coordinates: 24°32&apos;18.4&quot;N 81°48&apos;02.1&quot;W</span>
                </div>
                <span className="text-[11px] text-velora-gold-dark font-semibold">
                  Private Coastline Access
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

