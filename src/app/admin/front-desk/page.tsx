"use client";

import React, { useState } from "react";
import {
  ConciergeBell,
  CheckCircle2,
  LogOut,
  LogIn,
  BedDouble,
  User,
  Clock,
  Printer,
  Sparkles,
  ArrowRight,
  Shield,
  Key,
} from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { useHotel } from "@/context/HotelContext";
import { formatCurrency, formatDateDisplay } from "@/lib/utils";

export default function FrontDeskAdminPage() {
  const {
    reservations,
    physicalRooms,
    updateReservationStatus,
    assignRoomToReservation,
  } = useHotel();

  const [activeTab, setActiveTab] = useState<"arrivals" | "inhouse" | "departures">("arrivals");
  const [toast, setToast] = useState<string | null>(null);
  const [regCardReservation, setRegCardReservation] = useState<(typeof reservations)[0] | null>(null);

  // Group reservations
  const todayStr = new Date().toISOString().split("T")[0];

  // Arrivals: checking in today or confirmed
  const arrivals = reservations.filter(
    (r) =>
      r.checkInDate === todayStr &&
      r.bookingStatus === "Confirmed"
  );

  // In-House: currently checked in
  const inHouse = reservations.filter((r) => r.bookingStatus === "Checked In");

  // Departures: departures today
  const departures = reservations.filter(
    (r) =>
      r.checkOutDate === todayStr &&
      r.bookingStatus === "Checked In"
  );

  const handlePerformCheckIn = (resId: string, physicalRoomId?: string) => {
    updateReservationStatus(resId, "Checked In");
    setToast("Guest successfully checked in. Digital room key activated.");
    setTimeout(() => setToast(null), 3500);
  };

  const handlePerformCheckOut = (resId: string) => {
    updateReservationStatus(resId, "Checked Out");
    setToast("Guest successfully checked out. Housekeeping cleaning task automatically generated.");
    setTimeout(() => setToast(null), 3500);
  };

  return (
    <div className="space-y-6 pb-12">
      <AdminHeader
        title="Front Desk Reception Operations"
        subtitle="Manage daily guest arrivals, room allocation, check-ins, departures, and key issuance."
      />

      <div className="px-6 space-y-4 max-w-7xl mx-auto">
        {toast && (
          <div className="p-3.5 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        {/* Tab switcher */}
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => setActiveTab("arrivals")}
            className={`p-4 rounded-2xl border text-left transition-all ${
              activeTab === "arrivals"
                ? "bg-white border-velora-green shadow-md ring-1 ring-velora-green"
                : "bg-white/70 border-velora-border hover:bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase text-velora-muted flex items-center gap-1.5">
                <LogIn className="w-4 h-4 text-emerald-600" />
                Today&apos;s Arrivals
              </span>
              <span className="font-serif text-2xl font-bold text-velora-charcoal">
                {arrivals.length}
              </span>
            </div>
            <p className="text-[10px] text-velora-muted mt-1">Pending check-in registration</p>
          </button>

          <button
            onClick={() => setActiveTab("inhouse")}
            className={`p-4 rounded-2xl border text-left transition-all ${
              activeTab === "inhouse"
                ? "bg-white border-velora-green shadow-md ring-1 ring-velora-green"
                : "bg-white/70 border-velora-border hover:bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase text-velora-muted flex items-center gap-1.5">
                <BedDouble className="w-4 h-4 text-velora-green" />
                Current In-House
              </span>
              <span className="font-serif text-2xl font-bold text-velora-charcoal">
                {inHouse.length}
              </span>
            </div>
            <p className="text-[10px] text-velora-muted mt-1">Active guests currently on property</p>
          </button>

          <button
            onClick={() => setActiveTab("departures")}
            className={`p-4 rounded-2xl border text-left transition-all ${
              activeTab === "departures"
                ? "bg-white border-velora-green shadow-md ring-1 ring-velora-green"
                : "bg-white/70 border-velora-border hover:bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase text-velora-muted flex items-center gap-1.5">
                <LogOut className="w-4 h-4 text-amber-600" />
                Today&apos;s Departures
              </span>
              <span className="font-serif text-2xl font-bold text-velora-charcoal">
                {departures.length}
              </span>
            </div>
            <p className="text-[10px] text-velora-muted mt-1">Due for check-out settlement</p>
          </button>
        </div>

        {/* Tab 1: Arrivals */}
        {activeTab === "arrivals" && (
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-velora-charcoal">
              Expected Arrivals Today ({arrivals.length})
            </h3>
            {arrivals.length === 0 ? (
              <div className="bg-white p-8 rounded-2xl border border-velora-border text-center text-xs text-velora-muted">
                All scheduled arrivals for today have been checked in.
              </div>
            ) : (
              arrivals.map((res) => (
                <div
                  key={res.id}
                  className="bg-white p-5 rounded-2xl border border-velora-border shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-serif text-base font-bold text-velora-charcoal">
                        {res.guest.firstName} {res.guest.lastName}
                      </h4>
                      <span className="bg-emerald-100 text-emerald-800 text-[10px] font-semibold px-2.5 py-0.5 rounded-full uppercase">
                        {res.bookingStatus}
                      </span>
                    </div>
                    <p className="text-xs text-velora-muted">
                      {res.roomTypeName} • Ref: <span className="font-mono text-velora-charcoal">{res.bookingReference}</span> • {res.pricing.nights} Nights
                    </p>
                    <div className="text-[11px] text-velora-charcoal/70 flex items-center gap-3 pt-1">
                      <span>Room: <strong>{res.physicalRoomNumber || "Assign Room"}</strong></span>
                      <span>Payment: <strong className="text-emerald-700">{res.paymentStatus}</strong></span>
                      {res.guest.specialRequests && (
                        <span className="text-velora-gold-dark truncate max-w-xs">
                          Req: {res.guest.specialRequests}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setRegCardReservation(res)}
                      className="border border-velora-border hover:bg-velora-ivory text-velora-charcoal text-xs font-semibold px-3 py-2.5 rounded-lg transition-colors flex items-center gap-1.5"
                      title="Print Guest Registration Card"
                    >
                      <Printer className="w-3.5 h-3.5 text-velora-gold" />
                      <span>Reg Card</span>
                    </button>
                    <button
                      onClick={() => handlePerformCheckIn(res.id, res.physicalRoomId)}
                      className="bg-velora-green hover:bg-velora-green-700 text-velora-ivory text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors flex items-center gap-1.5"
                    >
                      <Key className="w-3.5 h-3.5 text-velora-gold" />
                      <span>Complete Check-In</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 2: In-House Guests */}
        {activeTab === "inhouse" && (
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-velora-charcoal">
              Currently In-House Guests ({inHouse.length})
            </h3>
            {inHouse.map((res) => (
              <div
                key={res.id}
                className="bg-white p-5 rounded-2xl border border-velora-border shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-serif text-base font-bold text-velora-charcoal">
                      {res.guest.firstName} {res.guest.lastName}
                    </h4>
                    <span className="bg-velora-green text-velora-ivory text-[10px] font-semibold px-2 py-0.5 rounded">
                      Room {res.physicalRoomNumber || "101"}
                    </span>
                  </div>
                  <p className="text-xs text-velora-muted">
                    {res.roomTypeName} • Stay: {res.checkInDate} to {res.checkOutDate}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handlePerformCheckOut(res.id)}
                    className="border border-velora-green text-velora-green hover:bg-velora-green hover:text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
                  >
                    Check Out Guest
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Departures */}
        {activeTab === "departures" && (
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-velora-charcoal">
              Scheduled Departures ({departures.length})
            </h3>
            {departures.length === 0 ? (
              <div className="bg-white p-8 rounded-2xl border border-velora-border text-center text-xs text-velora-muted">
                No departures due today.
              </div>
            ) : (
              departures.map((res) => (
                <div
                  key={res.id}
                  className="bg-white p-5 rounded-2xl border border-velora-border shadow-sm flex items-center justify-between"
                >
                  <div>
                    <h4 className="font-serif font-bold text-sm">
                      {res.guest.firstName} {res.guest.lastName} (Room {res.physicalRoomNumber})
                    </h4>
                    <span className="text-xs text-velora-muted">
                      Balance: {res.paymentStatus === "Paid" ? "Settled ($0)" : formatCurrency(res.pricing.grandTotal)}
                    </span>
                  </div>
                  <button
                    onClick={() => handlePerformCheckOut(res.id)}
                    className="bg-velora-green hover:bg-velora-green-700 text-velora-ivory text-xs px-4 py-2 rounded-lg font-semibold"
                  >
                    Process Check-Out
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Guest Check-In Registration Card Modal */}
      {regCardReservation && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 print-container">
            <div className="flex items-center justify-between border-b border-velora-border pb-3 no-print">
              <span className="font-serif text-base font-bold text-velora-charcoal">
                Guest Registration Card Preview
              </span>
              <button
                onClick={() => setRegCardReservation(null)}
                className="text-velora-muted hover:text-velora-charcoal text-xs font-semibold"
              >
                Close
              </button>
            </div>

            <div className="border-2 border-velora-green-900/20 p-5 rounded-xl space-y-4 text-xs">
              <div className="flex items-center justify-between border-b border-velora-border pb-3">
                <div>
                  <h4 className="font-serif text-lg font-bold text-velora-green">
                    VELORA HOTELS &amp; RESORTS
                  </h4>
                  <span className="text-[10px] uppercase tracking-widest text-velora-gold block font-semibold">
                    Official Guest Registration Card
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-velora-muted uppercase block">Booking Reference</span>
                  <span className="font-mono font-bold text-sm text-velora-charcoal">
                    {regCardReservation.bookingReference}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[10px] uppercase text-velora-muted block">Guest Full Name</span>
                  <span className="font-semibold text-velora-charcoal text-sm">
                    {regCardReservation.guest.firstName} {regCardReservation.guest.lastName}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-velora-muted block">Assigned Residence</span>
                  <span className="font-semibold text-velora-green text-sm">
                    Room {regCardReservation.physicalRoomNumber || "TBD"} ({regCardReservation.roomTypeName})
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-velora-muted block">Arrival Date</span>
                  <span className="font-medium text-velora-charcoal">{regCardReservation.checkInDate} (15:00)</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-velora-muted block">Departure Date</span>
                  <span className="font-medium text-velora-charcoal">{regCardReservation.checkOutDate} (11:00)</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-velora-muted block">Nationality</span>
                  <span className="font-medium text-velora-charcoal">{regCardReservation.guest.country}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-velora-muted block">Contact Phone</span>
                  <span className="font-medium text-velora-charcoal">{regCardReservation.guest.phone}</span>
                </div>
              </div>

              <div className="p-2.5 bg-velora-ivory/60 rounded text-[10px] text-velora-muted leading-relaxed">
                By signing below, the guest agrees to hotel safety regulations, 100% non-smoking suite policy, and settles all incidentals incurred during occupancy.
              </div>

              <div className="pt-6 grid grid-cols-2 gap-6">
                <div className="border-t border-velora-charcoal pt-1 text-[10px] text-velora-muted text-center">
                  Guest Signature
                </div>
                <div className="border-t border-velora-charcoal pt-1 text-[10px] text-velora-muted text-center">
                  Front Desk Agent Stamp &amp; Date
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-velora-border no-print">
              <button
                onClick={() => window.print()}
                className="bg-velora-green text-velora-ivory text-xs px-4 py-2 rounded-lg font-semibold flex items-center gap-1.5 shadow-sm"
              >
                <Printer className="w-3.5 h-3.5 text-velora-gold" />
                <span>Print Registration Card</span>
              </button>
              <button
                onClick={() => setRegCardReservation(null)}
                className="px-4 py-2 text-xs font-medium text-velora-muted"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

