"use client";

import React, { useState } from "react";
import { UtensilsCrossed, Plus, DollarSign, CheckCircle2, User, BedDouble } from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { useHotel } from "@/context/HotelContext";
import { formatCurrency } from "@/lib/utils";

export default function ServicesAdminPage() {
  const { hotelServices, reservations } = useHotel();
  const [toast, setToast] = useState<string | null>(null);

  // In-house reservations eligible for room charge
  const inHouseGuests = reservations.filter((r) => r.bookingStatus === "Checked In");

  const [selectedServiceId, setSelectedServiceId] = useState(hotelServices[0]?.id || "");
  const [selectedResId, setSelectedResId] = useState(inHouseGuests[0]?.id || "");

  const handleChargeToRoom = (e: React.FormEvent) => {
    e.preventDefault();
    const service = hotelServices.find((s) => s.id === selectedServiceId);
    const reservation = reservations.find((r) => r.id === selectedResId);
    if (!service || !reservation) return;

    setToast(
      `Successfully billed ${formatCurrency(service.price)} for "${service.name}" to Room ${
        reservation.physicalRoomNumber || "Guest"
      } (${reservation.guest.lastName}).`
    );
    setTimeout(() => setToast(null), 3500);
  };

  return (
    <div className="space-y-6 pb-12">
      <AdminHeader
        title="Dining, Spa &amp; Additional Services"
        subtitle="Catalogue of revenue-generating auxiliary hotel experiences and direct guest room folio billing."
      />

      <div className="px-6 space-y-6 max-w-7xl mx-auto">
        {toast && (
          <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        {/* Charge to Room Folio Box */}
        <div className="bg-white p-6 rounded-2xl border border-velora-border shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <UtensilsCrossed className="w-5 h-5 text-velora-gold" />
            <h3 className="font-serif text-lg font-bold text-velora-charcoal">
              Charge Experience / Service to In-House Guest Folio
            </h3>
          </div>

          <form onSubmit={handleChargeToRoom} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end text-xs">
            <div>
              <label className="block text-[11px] uppercase font-semibold text-velora-muted mb-1">
                Select Service / Experience
              </label>
              <select
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border"
              >
                {hotelServices.map((svc) => (
                  <option key={svc.id} value={svc.id}>
                    {svc.name} — {formatCurrency(svc.price)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase font-semibold text-velora-muted mb-1">
                Target Guest Room (In-House)
              </label>
              <select
                value={selectedResId}
                onChange={(e) => setSelectedResId(e.target.value)}
                className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border"
              >
                {inHouseGuests.length === 0 ? (
                  <option value="">No in-house guests currently</option>
                ) : (
                  inHouseGuests.map((g) => (
                    <option key={g.id} value={g.id}>
                      Room {g.physicalRoomNumber || "Desk"} — {g.guest.firstName} {g.guest.lastName}
                    </option>
                  ))
                )}
              </select>
            </div>

            <div>
              <button
                type="submit"
                disabled={inHouseGuests.length === 0}
                className="w-full bg-velora-green hover:bg-velora-green-700 text-velora-ivory text-xs font-semibold py-2.5 px-4 rounded-lg transition-colors shadow-sm disabled:opacity-40"
              >
                Post Charge to Folio
              </button>
            </div>
          </form>
        </div>

        {/* Services Catalogue Grid */}
        <div className="space-y-3">
          <h3 className="font-serif text-lg font-semibold text-velora-charcoal">
            Active Hotel Services Catalogue
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hotelServices.map((svc) => (
              <div
                key={svc.id}
                className="bg-white p-6 rounded-2xl border border-velora-border shadow-sm space-y-3 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-velora-gold block mb-1">
                    {svc.category}
                  </span>
                  <h4 className="font-serif text-lg font-bold text-velora-charcoal">{svc.name}</h4>
                  <p className="text-xs text-velora-muted leading-relaxed mt-1 font-light">
                    {svc.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-velora-border flex items-center justify-between">
                  <span className="font-serif text-lg font-bold text-velora-green">
                    {formatCurrency(svc.price)}
                    <span className="text-[10px] text-velora-muted ml-1 font-normal font-sans">
                      /{svc.priceType}
                    </span>
                  </span>
                  <span className="text-[10px] uppercase font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    Active
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

