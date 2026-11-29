"use client";

import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Filter,
  Sparkles,
  BedDouble,
  Wrench,
  CheckCircle2,
} from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { useHotel } from "@/context/HotelContext";
import { formatCurrency } from "@/lib/utils";

export default function CalendarAdminPage() {
  const { physicalRooms, roomTypes, reservations, maintenanceTasks } = useHotel();

  // Days offset from today
  const [startDateOffset, setStartDateOffset] = useState(0);
  const [viewDays, setViewDays] = useState<7 | 14 | 30>(14);

  // Generate date array based on offset
  const dates = Array.from({ length: viewDays }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + startDateOffset + i);
    return {
      dateObj: d,
      dateString: d.toISOString().split("T")[0],
      dayName: d.toLocaleDateString("en-US", { weekday: "short" }),
      dayNumber: d.getDate(),
      monthName: d.toLocaleDateString("en-US", { month: "short" }),
      isToday: d.toISOString().split("T")[0] === new Date().toISOString().split("T")[0],
      isWeekend: d.getDay() === 0 || d.getDay() === 6,
    };
  });

  return (
    <div className="space-y-6 pb-12">
      <AdminHeader
        title="Visual Room Calendar &amp; Matrix"
        subtitle="Timeline view of room occupancy, check-in arrivals, departures, and engineering maintenance."
      />

      <div className="px-6 space-y-4 max-w-7xl mx-auto">
        {/* Navigation & View Controls Bar */}
        <div className="bg-white p-4 rounded-2xl border border-velora-border shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setStartDateOffset((prev) => prev - 7)}
              className="p-2 rounded-lg bg-velora-ivory hover:bg-velora-border text-velora-charcoal"
              title="Previous 7 Days"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setStartDateOffset(0)}
              className="px-3 py-1.5 rounded-lg bg-velora-ivory hover:bg-velora-border text-xs font-semibold text-velora-green"
            >
              Jump to Today
            </button>
            <button
              onClick={() => setStartDateOffset((prev) => prev + 7)}
              className="p-2 rounded-lg bg-velora-ivory hover:bg-velora-border text-velora-charcoal"
              title="Next 7 Days"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <span className="font-serif text-sm font-bold text-velora-charcoal ml-2">
              {dates[0].monthName} {dates[0].dayNumber} – {dates[dates.length - 1].monthName}{" "}
              {dates[dates.length - 1].dayNumber}, {dates[0].dateObj.getFullYear()}
            </span>
          </div>

          {/* View duration switcher */}
          <div className="flex items-center space-x-2 text-xs">
            <span className="text-velora-muted font-medium">Timeline View:</span>
            {[
              { label: "7 Days", val: 7 },
              { label: "14 Days", val: 14 },
              { label: "30 Days", val: 30 },
            ].map((v) => (
              <button
                key={v.val}
                onClick={() => setViewDays(v.val as any)}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  viewDays === v.val
                    ? "bg-velora-green text-velora-ivory shadow-sm"
                    : "bg-velora-ivory text-velora-charcoal hover:bg-velora-border"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 text-[11px] text-velora-muted bg-white p-3 rounded-xl border border-velora-border">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-emerald-800" />
            <span>Checked In / Active Occupancy</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-blue-700" />
            <span>Confirmed Upcoming</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-amber-600" />
            <span>Maintenance Hold</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-gray-100 border border-gray-300" />
            <span>Available Vacant</span>
          </div>
        </div>

        {/* The Matrix Grid */}
        <div className="bg-white rounded-2xl border border-velora-border shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="bg-velora-ivory border-b border-velora-border">
                  <th className="py-3 px-3 text-left font-serif font-bold text-velora-charcoal min-w-[150px] sticky left-0 bg-velora-ivory z-20 border-r border-velora-border">
                    Physical Room
                  </th>
                  {dates.map((d) => (
                    <th
                      key={d.dateString}
                      className={`py-2 px-1 text-center min-w-[50px] border-r border-velora-border/60 ${
                        d.isToday
                          ? "bg-velora-gold/20 text-velora-green-900 font-bold"
                          : d.isWeekend
                          ? "bg-slate-50 text-velora-muted"
                          : "text-velora-charcoal/80"
                      }`}
                    >
                      <div className="text-[10px] uppercase font-light">{d.dayName}</div>
                      <div className={`text-xs font-bold ${d.isToday ? "text-velora-green" : ""}`}>
                        {d.dayNumber}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-velora-border/60">
                {physicalRooms.map((room) => {
                  const roomType = roomTypes.find((rt) => rt.id === room.roomTypeId);

                  return (
                    <tr key={room.id} className="hover:bg-slate-50/50 transition-colors">
                      {/* Room label sticky column */}
                      <td className="py-2.5 px-3 sticky left-0 bg-white z-10 border-r border-velora-border shadow-sm">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="font-bold text-velora-charcoal">
                              Room {room.roomNumber}
                            </span>
                            <span className="text-[10px] text-velora-muted block truncate max-w-[110px]">
                              {roomType?.name.replace("Room", "").replace("Suite", "") || "Standard"}
                            </span>
                          </div>
                          <span
                            className={`w-2 h-2 rounded-full ${
                              room.status === "Occupied"
                                ? "bg-emerald-600"
                                : room.status === "Maintenance"
                                ? "bg-red-500"
                                : "bg-emerald-400"
                            }`}
                          />
                        </div>
                      </td>

                      {/* Day cells */}
                      {dates.map((d) => {
                        // Check if this physical room has an active reservation covering this date
                        const matchedRes = reservations.find((r) => {
                          if (r.bookingStatus === "Cancelled") return false;
                          if (r.physicalRoomId !== room.id && r.physicalRoomNumber !== room.roomNumber) {
                            return false;
                          }
                          return d.dateString >= r.checkInDate && d.dateString < r.checkOutDate;
                        });

                        // Check maintenance
                        const isUnderMaint =
                          room.status === "Maintenance" &&
                          maintenanceTasks.some(
                            (mt) => mt.roomId === room.id && mt.status !== "Completed"
                          );

                        if (matchedRes) {
                          const isCheckInDay = d.dateString === matchedRes.checkInDate;
                          return (
                            <td
                              key={d.dateString}
                              className="py-1 px-0.5 border-r border-velora-border/40 text-center relative"
                              title={`${matchedRes.guest.firstName} ${matchedRes.guest.lastName} (${matchedRes.bookingStatus}) - Ref: ${matchedRes.bookingReference}`}
                            >
                              <div
                                className={`h-8 rounded flex items-center justify-center text-[10px] text-white font-medium px-1 truncate shadow-xs ${
                                  matchedRes.bookingStatus === "Checked In"
                                    ? "bg-velora-green"
                                    : "bg-blue-700"
                                }`}
                              >
                                {isCheckInDay ? (
                                  <span className="truncate font-semibold">
                                    ★ {matchedRes.guest.lastName}
                                  </span>
                                ) : (
                                  <span className="truncate opacity-80">
                                    {matchedRes.guest.lastName}
                                  </span>
                                )}
                              </div>
                            </td>
                          );
                        }

                        if (isUnderMaint) {
                          return (
                            <td
                              key={d.dateString}
                              className="py-1 px-0.5 border-r border-velora-border/40 text-center"
                              title="Room under maintenance repair"
                            >
                              <div className="h-8 rounded bg-amber-600/90 text-white flex items-center justify-center text-[9px] font-bold">
                                Maint
                              </div>
                            </td>
                          );
                        }

                        // Vacant
                        return (
                          <td
                            key={d.dateString}
                            className={`py-1 px-0.5 border-r border-velora-border/40 text-center text-gray-300 text-[10px] ${
                              d.isToday ? "bg-velora-gold/5" : ""
                            }`}
                          >
                            <span className="opacity-30">•</span>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

