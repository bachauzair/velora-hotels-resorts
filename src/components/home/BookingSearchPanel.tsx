"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, Users, Home, Search, AlertCircle } from "lucide-react";

interface BookingSearchPanelProps {
  className?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialAdults?: number;
  initialChildren?: number;
  initialRooms?: number;
  onSearch?: (params: {
    checkIn: string;
    checkOut: string;
    adults: number;
    children: number;
    rooms: number;
  }) => void;
}

export function BookingSearchPanel({
  className = "",
  initialCheckIn,
  initialCheckOut,
  initialAdults = 2,
  initialChildren = 0,
  initialRooms = 1,
  onSearch,
}: BookingSearchPanelProps) {
  const router = useRouter();

  // Default dates: tomorrow for check-in, +3 days for check-out
  const getTomorrow = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  };

  const getThreeDaysLater = () => {
    const d = new Date();
    d.setDate(d.getDate() + 4);
    return d.toISOString().split("T")[0];
  };

  const [checkIn, setCheckIn] = useState(initialCheckIn || getTomorrow());
  const [checkOut, setCheckOut] = useState(initialCheckOut || getThreeDaysLater());
  const [adults, setAdults] = useState(initialAdults);
  const [children, setChildren] = useState(initialChildren);
  const [rooms, setRooms] = useState(initialRooms);
  const [error, setError] = useState<string | null>(null);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Date validations
    if (!checkIn || !checkOut) {
      setError("Please select both check-in and check-out dates.");
      return;
    }

    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);
    if (outDate <= inDate) {
      setError("Check-out date must be after check-in date.");
      return;
    }

    if (adults < 1) {
      setError("At least one adult guest is required.");
      return;
    }

    if (onSearch) {
      onSearch({ checkIn, checkOut, adults, children, rooms });
    } else {
      // Navigate to /rooms with search parameters
      const params = new URLSearchParams({
        checkIn,
        checkOut,
        adults: String(adults),
        children: String(children),
        rooms: String(rooms),
      });
      router.push(`/rooms?${params.toString()}`);
    }
  };

  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <div
      className={`bg-white/95 backdrop-blur-md rounded-xl shadow-luxury-lg border border-velora-border/80 p-4 sm:p-6 ${className}`}
    >
      <form onSubmit={handleSearchSubmit} className="space-y-4">
        {error && (
          <div className="flex items-center gap-2 p-3 bg-red-50 text-red-700 text-xs rounded-lg border border-red-200">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 lg:gap-4 items-end">
          {/* Check-In Date */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-velora-charcoal/80 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-velora-gold" />
              Check-In Date
            </label>
            <input
              type="date"
              min={todayStr}
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full bg-velora-ivory/60 hover:bg-velora-ivory focus:bg-white text-velora-charcoal text-xs sm:text-sm font-medium px-3.5 py-2.5 rounded-lg border border-velora-border focus:outline-none focus:border-velora-green focus:ring-1 focus:ring-velora-green transition-colors"
            />
          </div>

          {/* Check-Out Date */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-velora-charcoal/80 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-velora-gold" />
              Check-Out Date
            </label>
            <input
              type="date"
              min={checkIn || todayStr}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-velora-ivory/60 hover:bg-velora-ivory focus:bg-white text-velora-charcoal text-xs sm:text-sm font-medium px-3.5 py-2.5 rounded-lg border border-velora-border focus:outline-none focus:border-velora-green focus:ring-1 focus:ring-velora-green transition-colors"
            />
          </div>

          {/* Adults & Children */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-velora-charcoal/80 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-velora-gold" />
              Guests (Adults / Kids)
            </label>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={adults}
                onChange={(e) => setAdults(Number(e.target.value))}
                className="w-full bg-velora-ivory/60 hover:bg-velora-ivory focus:bg-white text-velora-charcoal text-xs sm:text-sm font-medium px-2.5 py-2.5 rounded-lg border border-velora-border focus:outline-none focus:border-velora-green"
              >
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <option key={num} value={num}>
                    {num} Adult{num > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
              <select
                value={children}
                onChange={(e) => setChildren(Number(e.target.value))}
                className="w-full bg-velora-ivory/60 hover:bg-velora-ivory focus:bg-white text-velora-charcoal text-xs sm:text-sm font-medium px-2.5 py-2.5 rounded-lg border border-velora-border focus:outline-none focus:border-velora-green"
              >
                {[0, 1, 2, 3, 4].map((num) => (
                  <option key={num} value={num}>
                    {num} Child{num !== 1 ? "ren" : ""}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Number of Rooms */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-velora-charcoal/80 flex items-center gap-1.5">
              <Home className="w-3.5 h-3.5 text-velora-gold" />
              Rooms Required
            </label>
            <select
              value={rooms}
              onChange={(e) => setRooms(Number(e.target.value))}
              className="w-full bg-velora-ivory/60 hover:bg-velora-ivory focus:bg-white text-velora-charcoal text-xs sm:text-sm font-medium px-3 py-2.5 rounded-lg border border-velora-border focus:outline-none focus:border-velora-green"
            >
              {[1, 2, 3, 4].map((num) => (
                <option key={num} value={num}>
                  {num} Room{num > 1 ? "s" : ""}
                </option>
              ))}
            </select>
          </div>

          {/* Submit Search Button */}
          <div>
            <button
              type="submit"
              className="w-full bg-velora-green hover:bg-velora-green-700 text-velora-ivory font-serif text-sm tracking-wider font-semibold py-3 px-5 rounded-lg shadow-md transition-all duration-200 flex items-center justify-center gap-2 hover:shadow-lg transform active:scale-[0.98]"
            >
              <Search className="w-4 h-4 text-velora-gold" />
              <span>Search Availability</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

