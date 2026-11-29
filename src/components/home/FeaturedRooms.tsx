"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Users, Bed, Maximize2, ArrowRight, Sparkles, Check, Calendar } from "lucide-react";
import { useHotel } from "@/context/HotelContext";
import { formatCurrency } from "@/lib/utils";
import { BookingFlowModal } from "@/components/booking/BookingFlowModal";

export function FeaturedRooms() {
  const { roomTypes } = useHotel();
  const [selectedRoomIdForBooking, setSelectedRoomIdForBooking] = useState<string | null>(null);

  // Show popular/featured rooms on homepage
  const featured = roomTypes.filter((r) => r.isFeatured).slice(0, 6);

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-velora-gold uppercase tracking-[0.25em] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Accommodations</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-velora-charcoal font-normal">
              Featured Rooms &amp; Suites
            </h2>
            <p className="text-xs sm:text-sm text-velora-muted max-w-xl font-light">
              Each private residence blends timeless architectural poise with contemporary comforts, tailored for restorative stays.
            </p>
          </div>

          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 font-serif text-sm font-semibold text-velora-green hover:text-velora-gold transition-colors tracking-wider uppercase"
          >
            <span>View All 8 Residences</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((room) => (
            <div
              key={room.id}
              className="group bg-velora-ivory/40 rounded-2xl overflow-hidden border border-velora-border hover:border-velora-gold/50 shadow-sm hover:shadow-luxury transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image & Price Overlay */}
              <div className="relative h-64 overflow-hidden bg-velora-green-900">
                <img
                  src={room.featuredImage}
                  alt={room.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Category Pill */}
                <div className="absolute top-4 left-4">
                  <span className="bg-velora-green-900/90 text-velora-gold text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full border border-velora-gold/30 backdrop-blur-md">
                    {room.category}
                  </span>
                </div>

                {/* Price Tag */}
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="text-[10px] uppercase tracking-wider text-velora-ivory/80 block">
                    From
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="font-serif text-2xl font-bold text-velora-gold">
                      {formatCurrency(room.basePrice)}
                    </span>
                    <span className="text-xs text-velora-ivory/70">/ night</span>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-medium text-velora-charcoal group-hover:text-velora-green transition-colors">
                    {room.name}
                  </h3>
                  <p className="text-xs text-velora-charcoal/70 line-clamp-2 leading-relaxed">
                    {room.description}
                  </p>
                </div>

                {/* Key Spec Badges */}
                <div className="grid grid-cols-3 gap-2 py-3 border-y border-velora-border/70 text-[11px] text-velora-charcoal/80">
                  <div className="flex items-center gap-1.5" title="Maximum Capacity">
                    <Users className="w-3.5 h-3.5 text-velora-gold shrink-0" />
                    <span>Up to {room.maxOccupancy}</span>
                  </div>
                  <div className="flex items-center gap-1.5" title="Room Size">
                    <Maximize2 className="w-3.5 h-3.5 text-velora-gold shrink-0" />
                    <span>{room.sizeSqFt} sq ft</span>
                  </div>
                  <div className="flex items-center gap-1.5" title="Bed Arrangement">
                    <Bed className="w-3.5 h-3.5 text-velora-gold shrink-0" />
                    <span className="truncate">{room.bedType.split(" ")[0]}</span>
                  </div>
                </div>

                {/* Amenities bullet list */}
                <div className="space-y-1">
                  {room.amenities.slice(0, 3).map((amenity, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-[11px] text-velora-muted">
                      <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                      <span className="truncate">{amenity}</span>
                    </div>
                  ))}
                </div>

                {/* Action CTA Buttons */}
                <div className="pt-2 grid grid-cols-2 gap-2">
                  <Link
                    href={`/rooms/${room.id}`}
                    className="w-full text-center py-2.5 px-3 rounded-lg border border-velora-green/30 text-velora-green hover:bg-velora-green hover:text-white text-xs font-serif font-semibold tracking-wider transition-all"
                  >
                    View Details
                  </Link>

                  <button
                    onClick={() => setSelectedRoomIdForBooking(room.id)}
                    className="w-full py-2.5 px-3 rounded-lg bg-velora-gold hover:bg-velora-gold-hover text-velora-green-900 text-xs font-serif font-semibold tracking-wider transition-all flex items-center justify-center gap-1 shadow-sm"
                  >
                    <Calendar className="w-3 h-3" />
                    <span>Book Now</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Modal on Demand */}
      {selectedRoomIdForBooking && (
        <BookingFlowModal
          isOpen={Boolean(selectedRoomIdForBooking)}
          onClose={() => setSelectedRoomIdForBooking(null)}
          preSelectedRoomTypeId={selectedRoomIdForBooking}
        />
      )}
    </section>
  );
}

