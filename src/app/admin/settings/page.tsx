"use client";

import React, { useState } from "react";
import { Settings, Save, CheckCircle2, RotateCcw, Building, Shield } from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { useHotel } from "@/context/HotelContext";

export default function SettingsAdminPage() {
  const { settings, updateSettings, resetToSeedData } = useHotel();
  const [toast, setToast] = useState<string | null>(null);

  const [hotelName, setHotelName] = useState(settings.hotelName);
  const [tagline, setTagline] = useState(settings.tagline);
  const [address, setAddress] = useState(settings.address);
  const [city, setCity] = useState(settings.city);
  const [country, setCountry] = useState(settings.country);
  const [phone, setPhone] = useState(settings.phone);
  const [email, setEmail] = useState(settings.email);
  const [checkInTime, setCheckInTime] = useState(settings.checkInTime);
  const [checkOutTime, setCheckOutTime] = useState(settings.checkOutTime);
  const [currency, setCurrency] = useState(settings.currency);
  const [taxRate, setTaxRate] = useState(settings.taxRate * 100);
  const [cancellationWindow, setCancellationWindow] = useState(settings.cancellationWindowHours);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      hotelName,
      tagline,
      address,
      city,
      country,
      phone,
      email,
      checkInTime,
      checkOutTime,
      currency,
      taxRate: Number(taxRate) / 100,
      cancellationWindowHours: Number(cancellationWindow),
    });
    setToast("Hotel operational parameters updated successfully.");
    setTimeout(() => setToast(null), 3000);
  };

  const handleResetData = () => {
    if (confirm("Reset all PMS records, bookings, and rooms back to clean demo seed state?")) {
      resetToSeedData();
      setToast("Database restored to default demo state.");
      setTimeout(() => setToast(null), 3000);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <AdminHeader
        title="Hotel Operations &amp; Property Settings"
        subtitle="Manage brand identity, tax policies, check-in schedules, and system defaults."
      />

      <div className="px-6 space-y-6 max-w-4xl mx-auto">
        {toast && (
          <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        <form onSubmit={handleSaveSettings} className="bg-white p-8 rounded-3xl border border-velora-border shadow-sm space-y-6 text-xs">
          <div className="border-b border-velora-border pb-4">
            <h3 className="font-serif text-lg font-bold text-velora-charcoal">
              Brand Profile &amp; Contact Details
            </h3>
            <p className="text-[11px] text-velora-muted">Public facing identity appearing across vouchers and receipts.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] uppercase font-semibold text-velora-muted mb-1">
                Hotel Brand Name
              </label>
              <input
                type="text"
                value={hotelName}
                onChange={(e) => setHotelName(e.target.value)}
                className="w-full bg-velora-ivory px-3.5 py-2.5 rounded-lg border border-velora-border font-bold"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase font-semibold text-velora-muted mb-1">
                Official Tagline
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full bg-velora-ivory px-3.5 py-2.5 rounded-lg border border-velora-border"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] uppercase font-semibold text-velora-muted mb-1">
                Street Address
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-velora-ivory px-3.5 py-2.5 rounded-lg border border-velora-border"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase font-semibold text-velora-muted mb-1">
                City / Region
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-velora-ivory px-3.5 py-2.5 rounded-lg border border-velora-border"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase font-semibold text-velora-muted mb-1">
                Country
              </label>
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full bg-velora-ivory px-3.5 py-2.5 rounded-lg border border-velora-border"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] uppercase font-semibold text-velora-muted mb-1">
                Concierge Contact Phone
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-velora-ivory px-3.5 py-2.5 rounded-lg border border-velora-border"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase font-semibold text-velora-muted mb-1">
                Official Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-velora-ivory px-3.5 py-2.5 rounded-lg border border-velora-border"
              />
            </div>
          </div>

          {/* Operational Policy Section */}
          <div className="border-t border-velora-border pt-6 space-y-4">
            <h3 className="font-serif text-lg font-bold text-velora-charcoal">
              Operational Schedules &amp; Tax Policies
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-[11px] uppercase font-semibold text-velora-muted mb-1">
                  Default Check-In Time
                </label>
                <input
                  type="time"
                  value={checkInTime}
                  onChange={(e) => setCheckInTime(e.target.value)}
                  className="w-full bg-velora-ivory px-3.5 py-2 rounded-lg border border-velora-border font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase font-semibold text-velora-muted mb-1">
                  Default Check-Out Time
                </label>
                <input
                  type="time"
                  value={checkOutTime}
                  onChange={(e) => setCheckOutTime(e.target.value)}
                  className="w-full bg-velora-ivory px-3.5 py-2 rounded-lg border border-velora-border font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase font-semibold text-velora-muted mb-1">
                  Tax Rate (%)
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={taxRate}
                  onChange={(e) => setTaxRate(Number(e.target.value))}
                  className="w-full bg-velora-ivory px-3.5 py-2 rounded-lg border border-velora-border font-bold"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase font-semibold text-velora-muted mb-1">
                  Cancellation Policy (Hours)
                </label>
                <input
                  type="number"
                  value={cancellationWindow}
                  onChange={(e) => setCancellationWindow(Number(e.target.value))}
                  className="w-full bg-velora-ivory px-3.5 py-2 rounded-lg border border-velora-border"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-velora-border">
            <button
              type="button"
              onClick={handleResetData}
              className="text-xs text-red-600 hover:text-red-700 font-semibold flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset All Data to Demo Seed</span>
            </button>

            <button
              type="submit"
              className="bg-velora-green hover:bg-velora-green-700 text-velora-ivory font-serif text-xs font-semibold uppercase tracking-wider px-6 py-2.5 rounded-lg shadow-sm flex items-center gap-1.5 transition-colors"
            >
              <Save className="w-4 h-4 text-velora-gold" />
              <span>Save System Settings</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

