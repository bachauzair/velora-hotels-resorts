"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  CalendarCheck,
  Printer,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  User,
  ShieldCheck,
  CreditCard,
  Building,
  Sparkles,
} from "lucide-react";
import { useHotel } from "@/context/HotelContext";
import { Reservation } from "@/types";
import { formatCurrency, formatDateDisplay } from "@/lib/utils";

function ReservationLookupContent() {
  const searchParams = useSearchParams();
  const initialRef = searchParams.get("ref") || "";
  const { reservations, updateReservationStatus } = useHotel();

  const [reference, setReference] = useState(initialRef);
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [foundReservation, setFoundReservation] = useState<Reservation | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [cancelFeedback, setCancelFeedback] = useState<string | null>(null);

  // If initialRef exists, search immediately
  useEffect(() => {
    if (initialRef) {
      const match = reservations.find(
        (r) => r.bookingReference.toUpperCase() === initialRef.trim().toUpperCase()
      );
      if (match) {
        setFoundReservation(match);
        setHasSearched(true);
      }
    }
  }, [initialRef, reservations]);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
    setCancelFeedback(null);

    const cleanRef = reference.trim().toUpperCase();
    const cleanContact = emailOrPhone.trim().toLowerCase();

    const match = reservations.find((r) => {
      const refMatches = r.bookingReference.toUpperCase() === cleanRef;
      if (!refMatches) return false;
      if (cleanContact) {
        const emailMatches = r.guest.email.toLowerCase().includes(cleanContact);
        const phoneMatches = r.guest.phone.replace(/\D/g, "").includes(cleanContact.replace(/\D/g, ""));
        return emailMatches || phoneMatches;
      }
      return true;
    });

    setFoundReservation(match || null);
  };

  const handleConfirmCancel = () => {
    if (!foundReservation) return;

    // Check cancellation eligibility
    const checkInDate = new Date(foundReservation.checkInDate);
    const now = new Date();
    const diffHours = (checkInDate.getTime() - now.getTime()) / (1000 * 60 * 60);

    if (diffHours < 48) {
      setCancelFeedback(
        "Notice: Your check-in date is within the 48-hour window. This cancellation request will be submitted to the Front Desk for review under hotel policy."
      );
      updateReservationStatus(
        foundReservation.id,
        "Cancelled",
        "Refunded",
        `Guest requested cancellation: ${cancelReason || "Personal reasons"}`
      );
    } else {
      updateReservationStatus(
        foundReservation.id,
        "Cancelled",
        "Refunded",
        `Cancelled by guest online: ${cancelReason || "Personal reasons"}`
      );
      setCancelFeedback("Your reservation has been cancelled. Any pre-paid balance has been refunded.");
    }

    setCancelModalOpen(false);
    // Refresh found record
    const updated = reservations.find((r) => r.id === foundReservation.id);
    if (updated) setFoundReservation(updated);
  };

  return (
    <div className="bg-velora-ivory min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-velora-gold uppercase tracking-[0.25em] text-xs font-semibold">
            <CalendarCheck className="w-4 h-4" />
            <span>Guest Self-Service</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-velora-charcoal">
            Find &amp; Manage Your Reservation
          </h1>
          <p className="text-xs sm:text-sm text-velora-muted max-w-lg mx-auto font-light">
            Look up your booking voucher using your reference number (e.g., VEL-2026-9481) and contact details.
          </p>
        </div>

        {/* Lookup Search Box */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-velora-border shadow-sm">
          <form onSubmit={handleLookup} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-velora-charcoal/80 mb-1">
                  Booking Reference *
                </label>
                <input
                  type="text"
                  required
                  placeholder="E.g. VEL-2026-9481"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  className="w-full bg-velora-ivory/60 uppercase font-mono text-xs px-3.5 py-2.5 rounded-lg border border-velora-border focus:bg-white focus:outline-none focus:border-velora-green"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-velora-charcoal/80 mb-1">
                  Email Address or Phone
                </label>
                <input
                  type="text"
                  placeholder="Optional verification"
                  value={emailOrPhone}
                  onChange={(e) => setEmailOrPhone(e.target.value)}
                  className="w-full bg-velora-ivory/60 text-xs px-3.5 py-2.5 rounded-lg border border-velora-border focus:bg-white focus:outline-none focus:border-velora-green"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-velora-green hover:bg-velora-green-700 text-velora-ivory font-serif text-sm font-semibold tracking-wider uppercase py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4 text-velora-gold" />
              <span>Locate Reservation</span>
            </button>
          </form>
        </div>

        {/* Search Results */}
        {hasSearched && (
          <div>
            {foundReservation ? (
              <div className="bg-white rounded-2xl border border-velora-border shadow-luxury overflow-hidden print-container">
                {/* Header Strip */}
                <div className="bg-velora-green-900 text-velora-ivory p-6 flex flex-wrap items-center justify-between gap-4 border-b border-velora-gold/20">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-velora-gold font-bold block">
                      Confirmed Reservation Voucher
                    </span>
                    <h3 className="font-serif text-2xl font-bold mt-0.5">
                      {foundReservation.roomTypeName}
                    </h3>
                    <p className="font-mono text-xs text-velora-ivory/70 mt-1">
                      Ref: {foundReservation.bookingReference}
                    </p>
                  </div>

                  <div className="text-right">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase ${
                        foundReservation.bookingStatus === "Cancelled"
                          ? "bg-red-900/60 text-red-200 border border-red-500/40"
                          : foundReservation.bookingStatus === "Checked In"
                          ? "bg-emerald-800 text-emerald-200 border border-emerald-400/40"
                          : "bg-velora-gold text-velora-green-900"
                      }`}
                    >
                      {foundReservation.bookingStatus}
                    </span>
                    <span className="block text-[11px] text-velora-ivory/70 mt-1">
                      Payment: {foundReservation.paymentStatus}
                    </span>
                  </div>
                </div>

                {cancelFeedback && (
                  <div className="p-4 bg-amber-50 border-b border-amber-200 text-amber-900 text-xs flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>{cancelFeedback}</span>
                  </div>
                )}

                {/* Details Body */}
                <div className="p-6 sm:p-8 space-y-6 text-xs text-velora-charcoal">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-6 border-b border-velora-border">
                    <div>
                      <span className="text-velora-muted block text-[10px] uppercase font-semibold">Guest Name</span>
                      <span className="font-semibold text-sm">
                        {foundReservation.guest.firstName} {foundReservation.guest.lastName}
                      </span>
                    </div>

                    <div>
                      <span className="text-velora-muted block text-[10px] uppercase font-semibold">Check-In</span>
                      <span className="font-semibold text-sm">
                        {formatDateDisplay(foundReservation.checkInDate)}
                      </span>
                      <span className="text-[10px] text-velora-muted block">From 15:00</span>
                    </div>

                    <div>
                      <span className="text-velora-muted block text-[10px] uppercase font-semibold">Check-Out</span>
                      <span className="font-semibold text-sm">
                        {formatDateDisplay(foundReservation.checkOutDate)}
                      </span>
                      <span className="text-[10px] text-velora-muted block">Until 11:00</span>
                    </div>

                    <div>
                      <span className="text-velora-muted block text-[10px] uppercase font-semibold">Assigned Physical Room</span>
                      <span className="font-semibold text-sm text-velora-green">
                        {foundReservation.physicalRoomNumber ? `Room ${foundReservation.physicalRoomNumber}` : "Allocated at Check-in"}
                      </span>
                    </div>
                  </div>

                  {/* Pricing Breakdown */}
                  <div className="bg-velora-ivory/60 p-4 rounded-xl border border-velora-border space-y-2">
                    <div className="flex justify-between">
                      <span className="text-velora-muted">Rate Plan: {foundReservation.ratePlanName}</span>
                      <span className="font-medium">{formatCurrency(foundReservation.pricing.subtotalNights)}</span>
                    </div>
                    {foundReservation.extras.length > 0 && (
                      <div className="flex justify-between text-velora-gold-dark">
                        <span>Extras &amp; Add-ons ({foundReservation.extras.length})</span>
                        <span>+{formatCurrency(foundReservation.pricing.extrasTotal)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-velora-muted">Taxes &amp; Surcharges (12%)</span>
                      <span className="font-medium">{formatCurrency(foundReservation.pricing.taxesAndFees)}</span>
                    </div>
                    <div className="border-t border-velora-border pt-2 flex justify-between font-serif text-base font-bold text-velora-green">
                      <span>Total Reservation Cost</span>
                      <span>{formatCurrency(foundReservation.pricing.grandTotal)}</span>
                    </div>
                  </div>

                  {/* Actions & Print */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2 no-print">
                    <button
                      onClick={() => window.print()}
                      className="bg-white border border-velora-border hover:bg-velora-ivory text-velora-charcoal text-xs font-semibold px-4 py-2.5 rounded-lg flex items-center gap-2 shadow-sm transition-colors"
                    >
                      <Printer className="w-4 h-4 text-velora-gold" />
                      <span>Print Confirmation Voucher</span>
                    </button>

                    {foundReservation.bookingStatus !== "Cancelled" &&
                      foundReservation.bookingStatus !== "Checked Out" && (
                        <button
                          onClick={() => setCancelModalOpen(true)}
                          className="text-red-700 hover:text-red-800 text-xs font-semibold underline underline-offset-4"
                        >
                          Request Cancellation
                        </button>
                      )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 bg-white rounded-2xl border border-velora-border p-6 space-y-3">
                <XCircle className="w-10 h-10 text-red-500 mx-auto" />
                <h3 className="font-serif text-lg font-semibold text-velora-charcoal">
                  No Reservation Found
                </h3>
                <p className="text-xs text-velora-muted max-w-sm mx-auto">
                  We could not find an active reservation matching reference &ldquo;{reference}&rdquo;. Please verify your booking code.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Cancellation Confirmation Dialog */}
        {cancelModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
              <h3 className="font-serif text-lg font-bold text-red-700">
                Cancel Reservation Confirmation
              </h3>
              <p className="text-xs text-velora-charcoal/80 leading-relaxed">
                Are you sure you wish to cancel reservation <strong>{foundReservation?.bookingReference}</strong>? Under our standard 48-hour policy, eligible pre-paid amounts will be credited back.
              </p>
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-velora-muted mb-1">
                  Reason for Cancellation
                </label>
                <textarea
                  rows={2}
                  value={cancelReason}
                  onChange={(e) => setCancelReason(e.target.value)}
                  placeholder="Optional note for hotel staff..."
                  className="w-full bg-velora-ivory/60 text-xs p-2.5 rounded-lg border border-velora-border"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => setCancelModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-velora-charcoal"
                >
                  Keep Reservation
                </button>
                <button
                  onClick={handleConfirmCancel}
                  className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white text-xs font-semibold rounded-lg"
                >
                  Confirm Cancellation
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ReservationLookupPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center font-serif text-velora-green">Loading booking lookup...</div>}>
      <ReservationLookupContent />
    </Suspense>
  );
}
