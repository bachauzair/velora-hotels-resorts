"use client";

import React, { useState } from "react";
import {
  Users,
  Search,
  Sparkles,
  Award,
  Phone,
  Mail,
  MapPin,
  Calendar,
  DollarSign,
  Heart,
  Edit,
  X,
  CheckCircle2,
} from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { useHotel } from "@/context/HotelContext";
import { GuestProfile } from "@/types";
import { formatCurrency } from "@/lib/utils";

export default function GuestsAdminPage() {
  const { guests } = useHotel();
  const [searchTerm, setSearchTerm] = useState("");
  const [vipFilter, setVipFilter] = useState<string>("All");
  const [selectedGuest, setSelectedGuest] = useState<GuestProfile | null>(null);

  const filteredGuests = guests.filter((g) => {
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      const name = `${g.firstName} ${g.lastName}`.toLowerCase();
      if (!name.includes(term) && !g.email.toLowerCase().includes(term) && !g.country.toLowerCase().includes(term)) {
        return false;
      }
    }
    if (vipFilter === "VIP" && !g.vipStatus) return false;
    if (vipFilter === "Regular" && g.vipStatus) return false;
    return true;
  });

  return (
    <div className="space-y-6 pb-12">
      <AdminHeader
        title="Guest Profiles &amp; CRM Directory"
        subtitle="Track guest lifetime spending, stay histories, VIP recognition, and personalized hospitality preferences."
      />

      <div className="px-6 space-y-4 max-w-7xl mx-auto">
        {/* Search & Filter Toolbar */}
        <div className="bg-white p-4 rounded-2xl border border-velora-border shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-velora-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name, email, or country..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-velora-ivory/60 text-xs pl-9 pr-4 py-2 rounded-lg border border-velora-border focus:bg-white focus:outline-none focus:border-velora-green"
            />
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-velora-muted font-medium">Guest Tier:</span>
            <select
              value={vipFilter}
              onChange={(e) => setVipFilter(e.target.value)}
              className="bg-velora-ivory px-3 py-1.5 rounded-lg border border-velora-border"
            >
              <option value="All">All Guests ({guests.length})</option>
              <option value="VIP">VIP Privilege Only</option>
              <option value="Regular">Standard Guests</option>
            </select>
          </div>
        </div>

        {/* Guest Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGuests.map((guest) => (
            <div
              key={guest.id}
              onClick={() => setSelectedGuest(guest)}
              className="bg-white p-6 rounded-2xl border border-velora-border hover:border-velora-gold/50 shadow-sm hover:shadow-luxury transition-all cursor-pointer space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-velora-green-900 text-velora-gold font-serif font-bold text-base flex items-center justify-center shrink-0">
                      {guest.firstName.charAt(0)}{guest.lastName.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-bold text-velora-charcoal">
                        {guest.firstName} {guest.lastName}
                      </h4>
                      <span className="text-[11px] text-velora-muted flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-velora-gold" />
                        {guest.country}
                      </span>
                    </div>
                  </div>

                  {guest.vipStatus && (
                    <span className="bg-velora-gold text-velora-green-900 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow-xs">
                      VIP
                    </span>
                  )}
                </div>

                <div className="space-y-1.5 text-xs text-velora-charcoal/80 pt-1">
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-velora-muted shrink-0" />
                    <span className="truncate">{guest.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-velora-muted shrink-0" />
                    <span>{guest.phone}</span>
                  </div>
                </div>

                {guest.notes && (
                  <div className="p-2.5 bg-velora-ivory/60 rounded-lg text-[11px] text-velora-muted line-clamp-2">
                    {guest.notes}
                  </div>
                )}
              </div>

              {/* Lifetime Stats */}
              <div className="pt-3 border-t border-velora-border flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-velora-muted uppercase block">Stays</span>
                  <span className="font-bold text-velora-charcoal">{guest.totalStays} Visits</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-velora-muted uppercase block">Lifetime Value</span>
                  <span className="font-serif font-bold text-velora-green text-sm">
                    {formatCurrency(guest.totalSpent)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Guest Profile Modal */}
      {selectedGuest && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-velora-border pb-3">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-velora-gold font-bold">
                  Guest CRM Folio
                </span>
                <h3 className="font-serif text-xl font-bold">
                  {selectedGuest.firstName} {selectedGuest.lastName}
                </h3>
              </div>
              <button
                onClick={() => setSelectedGuest(null)}
                className="text-velora-muted p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2 bg-velora-ivory p-3 rounded-xl">
                <div>
                  <span className="text-velora-muted block text-[10px] uppercase font-semibold">Total Stays</span>
                  <span className="font-bold text-base text-velora-charcoal">{selectedGuest.totalStays}</span>
                </div>
                <div>
                  <span className="text-velora-muted block text-[10px] uppercase font-semibold">Total Revenue</span>
                  <span className="font-serif font-bold text-base text-velora-green">
                    {formatCurrency(selectedGuest.totalSpent)}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-velora-muted block text-[10px] uppercase font-semibold mb-1">
                  Contact Information
                </span>
                <p>Email: {selectedGuest.email}</p>
                <p>Phone: {selectedGuest.phone}</p>
                <p>Country: {selectedGuest.country}</p>
              </div>

              <div>
                <span className="text-velora-muted block text-[10px] uppercase font-semibold mb-1">
                  Hospitality Preferences &amp; Allergies
                </span>
                <p className="p-3 bg-velora-ivory/60 rounded-lg text-velora-charcoal/80 leading-relaxed">
                  {selectedGuest.notes || "No special requests recorded on profile."}
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-velora-border">
              <button
                onClick={() => setSelectedGuest(null)}
                className="px-4 py-2 bg-velora-green text-velora-ivory text-xs font-semibold rounded-lg"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

