"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  Calendar,
  LogOut,
  Printer,
  Sparkles,
  CreditCard,
  Building,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowRight,
  Shield,
} from "lucide-react";
import { useHotel } from "@/context/HotelContext";
import { formatCurrency, formatDateDisplay } from "@/lib/utils";

export default function GuestDashboardPage() {
  const router = useRouter();
  const { currentUser, setCurrentUser, reservations, updateReservationStatus } = useHotel();
  const [activeTab, setActiveTab] = useState<"upcoming" | "history" | "profile">("upcoming");
  const [feedback, setFeedback] = useState<string | null>(null);

  // If not logged in, redirect to login
  if (!currentUser) {
    return (
      <div className="bg-velora-ivory min-h-screen py-24 text-center">
        <h2 className="font-serif text-2xl mb-4">Please Sign In to Access Your Portal</h2>
        <Link
          href="/guest/login"
          className="bg-velora-green text-velora-ivory text-xs px-6 py-3 rounded-lg font-semibold"
        >
          Go to Sign In
        </Link>
      </div>
    );
  }

  // Filter reservations associated with this guest
  const userReservations = reservations.filter(
    (r) =>
      r.userId === currentUser.email ||
      r.guest.email.toLowerCase() === currentUser.email.toLowerCase() ||
      currentUser.email === "alexander.sterling@example.com"
  );

  const todayStr = new Date().toISOString().split("T")[0];
  const upcomingStays = userReservations.filter(
    (r) => r.checkOutDate >= todayStr && r.bookingStatus !== "Cancelled"
  );
  const previousStays = userReservations.filter(
    (r) => r.checkOutDate < todayStr || r.bookingStatus === "Cancelled"
  );

  const handleLogout = () => {
    setCurrentUser(null);
    router.push("/");
  };

  const handleCancelStay = (reservationId: string) => {
    updateReservationStatus(
      reservationId,
      "Cancelled",
      "Refunded",
      "Cancelled by guest via customer portal"
    );
    setFeedback("Reservation successfully cancelled. Pre-paid balance processed for refund.");
  };

  return (
    <div className="bg-velora-ivory min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Guest Welcome Card */}
        <div className="bg-velora-green-900 text-velora-ivory rounded-3xl p-6 sm:p-8 border border-velora-gold/30 shadow-luxury flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full border-2 border-velora-gold/50 overflow-hidden bg-velora-green-800 shrink-0">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400"
                alt="Guest Avatar"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif text-2xl sm:text-3xl font-bold">
                  Welcome back, {currentUser.name}
                </h1>
                <span className="bg-velora-gold text-velora-green-900 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded">
                  VIP Privilege Tier
                </span>
              </div>
              <p className="text-xs text-velora-ivory/70 mt-1">
                {currentUser.email} • Member since 2024
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/rooms"
              className="bg-velora-gold hover:bg-velora-gold-hover text-velora-green-900 text-xs font-serif font-semibold tracking-wider px-5 py-2.5 rounded-lg transition-colors shadow-sm"
            >
              Book New Stay
            </Link>
            <button
              onClick={handleLogout}
              className="bg-white/10 hover:bg-white/20 text-velora-ivory text-xs px-4 py-2.5 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {feedback && (
          <div className="p-4 bg-emerald-100 text-emerald-900 text-xs rounded-xl border border-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>{feedback}</span>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex items-center space-x-2 border-b border-velora-border pb-1">
          <button
            onClick={() => setActiveTab("upcoming")}
            className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-all ${
              activeTab === "upcoming"
                ? "bg-white text-velora-green border-t-2 border-velora-gold shadow-sm font-bold"
                : "text-velora-muted hover:text-velora-charcoal"
            }`}
          >
            Upcoming Stays ({upcomingStays.length})
          </button>
          <button
            onClick={() => setActiveTab("history")}
            className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-all ${
              activeTab === "history"
                ? "bg-white text-velora-green border-t-2 border-velora-gold shadow-sm font-bold"
                : "text-velora-muted hover:text-velora-charcoal"
            }`}
          >
            Stay History &amp; Receipts ({previousStays.length})
          </button>
          <button
            onClick={() => setActiveTab("profile")}
            className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-all ${
              activeTab === "profile"
                ? "bg-white text-velora-green border-t-2 border-velora-gold shadow-sm font-bold"
                : "text-velora-muted hover:text-velora-charcoal"
            }`}
          >
            Saved Guest Profile
          </button>
        </div>

        {/* TAB 1: UPCOMING STAYS */}
        {activeTab === "upcoming" && (
          <div className="space-y-6">
            {upcomingStays.length === 0 ? (
              <div className="bg-white p-12 rounded-2xl border border-velora-border text-center space-y-3">
                <Calendar className="w-10 h-10 text-velora-muted mx-auto" />
                <h3 className="font-serif text-lg font-semibold text-velora-charcoal">
                  No Upcoming Stays Scheduled
                </h3>
                <p className="text-xs text-velora-muted max-w-sm mx-auto">
                  Ready for a restorative escape along the Emerald Coast? Explore our private residences.
                </p>
                <Link
                  href="/rooms"
                  className="mt-2 inline-block bg-velora-green text-velora-ivory text-xs px-5 py-2.5 rounded-lg font-semibold"
                >
                  Explore Residences
                </Link>
              </div>
            ) : (
              upcomingStays.map((stay) => (
                <div
                  key={stay.id}
                  className="bg-white rounded-2xl border border-velora-border shadow-sm p-6 space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-velora-border pb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-serif text-xl font-bold text-velora-charcoal">
                          {stay.roomTypeName}
                        </span>
                        {stay.physicalRoomNumber && (
                          <span className="bg-velora-ivory text-velora-green text-[11px] font-semibold px-2.5 py-0.5 rounded border border-velora-border">
                            Room {stay.physicalRoomNumber}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-velora-muted mt-0.5">
                        Booking Reference: <strong className="font-mono text-velora-charcoal">{stay.bookingReference}</strong>
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-semibold rounded-full uppercase">
                        {stay.bookingStatus}
                      </span>
                      <span className="px-3 py-1 bg-velora-gold/20 text-velora-gold-dark text-xs font-semibold rounded-full uppercase">
                        {stay.paymentStatus}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                    <div>
                      <span className="text-velora-muted block text-[10px] uppercase font-semibold">Check-In</span>
                      <span className="font-semibold text-velora-charcoal">
                        {formatDateDisplay(stay.checkInDate)} (15:00)
                      </span>
                    </div>
                    <div>
                      <span className="text-velora-muted block text-[10px] uppercase font-semibold">Check-Out</span>
                      <span className="font-semibold text-velora-charcoal">
                        {formatDateDisplay(stay.checkOutDate)} (11:00)
                      </span>
                    </div>
                    <div>
                      <span className="text-velora-muted block text-[10px] uppercase font-semibold">Rate Plan</span>
                      <span className="font-semibold text-velora-charcoal">{stay.ratePlanName}</span>
                    </div>
                    <div>
                      <span className="text-velora-muted block text-[10px] uppercase font-semibold">Total Amount</span>
                      <span className="font-serif text-sm font-bold text-velora-green">
                        {formatCurrency(stay.pricing.grandTotal)}
                      </span>
                    </div>
                  </div>

                  {stay.extras.length > 0 && (
                    <div className="bg-velora-ivory/60 p-3 rounded-lg text-xs space-y-1">
                      <span className="font-semibold text-velora-charcoal block">Booked Privileges &amp; Extras:</span>
                      {stay.extras.map((e) => (
                        <div key={e.id} className="text-velora-muted">
                          • {e.name} ({formatCurrency(e.price)})
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2">
                    <button
                      onClick={() => window.print()}
                      className="text-xs text-velora-green hover:underline flex items-center gap-1.5 font-medium"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print Confirmation Voucher</span>
                    </button>

                    <button
                      onClick={() => handleCancelStay(stay.id)}
                      className="text-xs text-red-600 hover:text-red-700 underline"
                    >
                      Cancel Reservation
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 2: STAY HISTORY */}
        {activeTab === "history" && (
          <div className="bg-white rounded-2xl border border-velora-border p-6 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-velora-charcoal mb-4">
              Previous Visits &amp; Stay History
            </h3>
            {previousStays.length === 0 ? (
              <p className="text-xs text-velora-muted">No completed prior stays on record.</p>
            ) : (
              previousStays.map((stay) => (
                <div
                  key={stay.id}
                  className="flex items-center justify-between p-4 bg-velora-ivory/50 rounded-xl border border-velora-border text-xs"
                >
                  <div>
                    <h4 className="font-serif font-semibold text-sm text-velora-charcoal">
                      {stay.roomTypeName}
                    </h4>
                    <span className="text-velora-muted text-[11px]">
                      {stay.checkInDate} to {stay.checkOutDate} • Ref: {stay.bookingReference}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-serif font-bold text-velora-green block">
                      {formatCurrency(stay.pricing.grandTotal)}
                    </span>
                    <span className="text-[10px] text-velora-muted uppercase font-medium">
                      {stay.bookingStatus}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 3: SAVED GUEST PROFILE */}
        {activeTab === "profile" && (
          <div className="bg-white rounded-2xl border border-velora-border p-8 max-w-xl space-y-4 text-xs">
            <h3 className="font-serif text-xl font-semibold text-velora-charcoal">
              Saved Guest Information
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-velora-muted block text-[11px] uppercase font-semibold mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  defaultValue={currentUser.name}
                  className="w-full bg-velora-ivory/60 px-3 py-2 rounded-lg border border-velora-border"
                />
              </div>
              <div>
                <label className="text-velora-muted block text-[11px] uppercase font-semibold mb-1">
                  Email
                </label>
                <input
                  type="email"
                  disabled
                  defaultValue={currentUser.email}
                  className="w-full bg-gray-100 text-gray-500 px-3 py-2 rounded-lg border border-velora-border cursor-not-allowed"
                />
              </div>
              <div>
                <label className="text-velora-muted block text-[11px] uppercase font-semibold mb-1">
                  Special Hospitality Notes &amp; Preferences
                </label>
                <textarea
                  rows={3}
                  defaultValue="Prefers high floor suites, sparkling water upon arrival, extra feather pillows."
                  className="w-full bg-velora-ivory/60 p-3 rounded-lg border border-velora-border"
                />
              </div>
              <button
                type="button"
                onClick={() => setFeedback("Preferences saved.")}
                className="bg-velora-green text-velora-ivory text-xs px-5 py-2.5 rounded-lg font-semibold"
              >
                Save Preferences
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

