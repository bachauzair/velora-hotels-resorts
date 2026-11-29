"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { BookingSearchPanel } from "@/components/home/BookingSearchPanel";
import { BookingFlowModal } from "@/components/booking/BookingFlowModal";
import { Sparkles, ShieldCheck, Check, ArrowRight } from "lucide-react";
import { useHotel } from "@/context/HotelContext";
import { formatCurrency } from "@/lib/utils";

function BookPageContent() {
  const searchParams = useSearchParams();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState<string | undefined>(
    searchParams.get("room") || undefined
  );
  const { roomTypes } = useHotel();

  return (
    <div className="bg-velora-ivory min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-velora-gold uppercase tracking-[0.25em] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Direct Reservation Engine</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-velora-charcoal">
            Reserve Your Velora Residence
          </h1>
          <p className="text-xs sm:text-sm text-velora-muted leading-relaxed font-light">
            Enjoy guaranteed best rates, flexible cancellation privileges, and complimentary signature breakfast when booking direct.
          </p>
        </div>

        {/* Prominent Search Availability Bar */}
        <div className="max-w-5xl mx-auto">
          <BookingSearchPanel />
        </div>

        {/* Quick Room Type Showcase */}
        <div className="space-y-6 pt-6">
          <h3 className="font-serif text-2xl text-velora-charcoal font-semibold text-center">
            Select Your Preferred Accommodation
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {roomTypes.map((room) => (
              <div
                key={room.id}
                className="bg-white rounded-2xl overflow-hidden border border-velora-border shadow-sm flex flex-col justify-between hover:shadow-luxury transition-all"
              >
                <div className="h-48 overflow-hidden relative">
                  <img src={room.featuredImage} alt={room.name} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3 bg-velora-green-900/90 text-velora-gold text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                    {room.category}
                  </div>
                  <div className="absolute bottom-3 left-3 text-white">
                    <span className="font-serif text-lg font-bold text-velora-gold">
                      {formatCurrency(room.basePrice)}
                    </span>
                    <span className="text-[10px] text-velora-ivory/80">/ night</span>
                  </div>
                </div>

                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-serif text-base font-bold text-velora-charcoal">{room.name}</h4>
                    <p className="text-[11px] text-velora-muted line-clamp-2 mt-1">{room.description}</p>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedRoomId(room.id);
                      setModalOpen(true);
                    }}
                    className="w-full bg-velora-green hover:bg-velora-green-700 text-velora-ivory text-xs font-semibold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Book This Suite</span>
                    <ArrowRight className="w-3.5 h-3.5 text-velora-gold" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BookingFlowModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        preSelectedRoomTypeId={selectedRoomId}
      />
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center font-serif text-velora-green">Loading booking engine...</div>}>
      <BookPageContent />
    </Suspense>
  );
}
