"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Bell,
  RefreshCw,
  Plus,
  Shield,
  Sparkles,
  Building,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import { useHotel } from "@/context/HotelContext";
import { BookingFlowModal } from "@/components/booking/BookingFlowModal";

interface AdminHeaderProps {
  title: string;
  subtitle?: string;
}

export function AdminHeader({ title, subtitle }: AdminHeaderProps) {
  const { analytics, resetToSeedData, currentUser } = useHotel();
  const [newBookingModalOpen, setNewBookingModalOpen] = useState(false);
  const [resetNotice, setResetNotice] = useState(false);

  const handleResetData = () => {
    if (confirm("Reset hotel PMS database back to initial fictional demo seed data?")) {
      resetToSeedData();
      setResetNotice(true);
      setTimeout(() => setResetNotice(false), 3000);
    }
  };

  return (
    <header className="bg-white border-b border-velora-border sticky top-0 z-30 px-6 py-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Title area */}
        <div>
          <h1 className="font-serif text-2xl font-bold text-velora-charcoal">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs text-velora-muted mt-0.5">{subtitle}</p>
          )}
        </div>

        {/* Live operational KPIs & quick actions */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Live telemetry badges */}
          <div className="hidden sm:flex items-center gap-2 text-[11px] bg-velora-ivory/80 px-3 py-1.5 rounded-lg border border-velora-border">
            <span className="text-velora-muted">Occupancy:</span>
            <span className="font-bold text-velora-green">{analytics.occupancyRate}%</span>
            <span className="text-velora-border">|</span>
            <span className="text-velora-muted">Available:</span>
            <span className="font-bold text-emerald-700">{analytics.availableRooms}</span>
            <span className="text-velora-border">|</span>
            <span className="text-velora-muted">Check-ins:</span>
            <span className="font-bold text-velora-gold-dark">{analytics.todayCheckInsCount}</span>
          </div>

          {/* Reset Demo Data button */}
          <button
            onClick={handleResetData}
            title="Reset to fresh demo seed state"
            className="text-[11px] text-velora-charcoal/70 hover:text-velora-green bg-white hover:bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <RefreshCw className="w-3.5 h-3.5 text-velora-gold" />
            <span className="hidden md:inline">Reset Demo Data</span>
          </button>

          {/* New Reservation Action */}
          <button
            onClick={() => setNewBookingModalOpen(true)}
            className="bg-velora-green hover:bg-velora-green-700 text-velora-ivory text-xs font-serif font-semibold tracking-wider px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <Plus className="w-3.5 h-3.5 text-velora-gold" />
            <span>Create Reservation</span>
          </button>
        </div>
      </div>

      {resetNotice && (
        <div className="mt-3 p-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-lg flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Demo database restored to default seed records.</span>
        </div>
      )}

      {/* Booking Engine Launcher */}
      <BookingFlowModal
        isOpen={newBookingModalOpen}
        onClose={() => setNewBookingModalOpen(false)}
      />
    </header>
  );
}

