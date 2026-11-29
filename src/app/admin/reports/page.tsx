"use client";

import React, { useState } from "react";
import {
  BarChart3,
  Download,
  Calendar,
  TrendingUp,
  DollarSign,
  BedDouble,
  CheckCircle2,
  Filter,
} from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { useHotel } from "@/context/HotelContext";
import { formatCurrency } from "@/lib/utils";

export default function ReportsAdminPage() {
  const { analytics, reservations, roomTypes, physicalRooms } = useHotel();
  const [reportRange, setReportRange] = useState<"7d" | "30d" | "quarter">("7d");

  // Mock performance data across category
  const performanceData = roomTypes.map((rt) => {
    const totalPhysical = physicalRooms.filter((pr) => pr.roomTypeId === rt.id).length;
    const resCount = reservations.filter((r) => r.roomTypeId === rt.id).length;
    const revenue = reservations
      .filter((r) => r.roomTypeId === rt.id && r.bookingStatus !== "Cancelled")
      .reduce((sum, r) => sum + (r.pricing?.grandTotal || 0), 0);

    return {
      category: rt.name.replace("Room", "").replace("Suite", "").trim(),
      roomsCount: totalPhysical,
      bookings: resCount,
      revenue,
    };
  });

  const handleExportCSV = () => {
    // Generate CSV content
    const headers = ["Booking Reference", "Guest Name", "Room Type", "Check In", "Check Out", "Status", "Payment", "Total Revenue"];
    const rows = reservations.map((r) => [
      r.bookingReference,
      `"${r.guest.firstName} ${r.guest.lastName}"`,
      `"${r.roomTypeName}"`,
      r.checkInDate,
      r.checkOutDate,
      r.bookingStatus,
      r.paymentStatus,
      r.pricing.grandTotal,
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Velora_Hotel_Report_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 pb-12">
      <AdminHeader
        title="Hospitality Analytics &amp; Financial Reports"
        subtitle="Key hospitality metrics: ADR, RevPAR, channel performance, and CSV exports."
      />

      <div className="px-6 space-y-6 max-w-7xl mx-auto">
        {/* Controls & Export Toolbar */}
        <div className="bg-white p-4 rounded-2xl border border-velora-border shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs">
            <span className="text-velora-muted font-medium">Reporting Window:</span>
            <div className="flex rounded-lg border border-velora-border overflow-hidden">
              <button
                onClick={() => setReportRange("7d")}
                className={`px-3 py-1.5 font-medium ${
                  reportRange === "7d" ? "bg-velora-green text-velora-ivory" : "bg-white text-velora-charcoal"
                }`}
              >
                Last 7 Days
              </button>
              <button
                onClick={() => setReportRange("30d")}
                className={`px-3 py-1.5 font-medium ${
                  reportRange === "30d" ? "bg-velora-green text-velora-ivory" : "bg-white text-velora-charcoal"
                }`}
              >
                Last 30 Days
              </button>
              <button
                onClick={() => setReportRange("quarter")}
                className={`px-3 py-1.5 font-medium ${
                  reportRange === "quarter" ? "bg-velora-green text-velora-ivory" : "bg-white text-velora-charcoal"
                }`}
              >
                Q4 2026
              </button>
            </div>
          </div>

          <button
            onClick={handleExportCSV}
            className="bg-velora-green hover:bg-velora-green-700 text-velora-ivory text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 shadow-sm transition-colors"
          >
            <Download className="w-4 h-4 text-velora-gold" />
            <span>Export Report (CSV)</span>
          </button>
        </div>

        {/* 4 Core Financial Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-velora-border shadow-sm space-y-1">
            <span className="text-[10px] font-bold text-velora-muted uppercase tracking-wider">
              Average Daily Rate (ADR)
            </span>
            <div className="font-serif text-3xl font-bold text-velora-charcoal">
              {formatCurrency(analytics.adr)}
            </div>
            <p className="text-[11px] text-emerald-700">Average realized rate per night</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-velora-border shadow-sm space-y-1">
            <span className="text-[10px] font-bold text-velora-muted uppercase tracking-wider">
              RevPAR (Yield)
            </span>
            <div className="font-serif text-3xl font-bold text-velora-green">
              {formatCurrency(analytics.revPar)}
            </div>
            <p className="text-[11px] text-velora-muted">Revenue Per Available Room</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-velora-border shadow-sm space-y-1">
            <span className="text-[10px] font-bold text-velora-muted uppercase tracking-wider">
              Occupancy Rate
            </span>
            <div className="font-serif text-3xl font-bold text-velora-gold-dark">
              {analytics.occupancyRate}%
            </div>
            <p className="text-[11px] text-velora-muted">Across 20 physical room units</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-velora-border shadow-sm space-y-1">
            <span className="text-[10px] font-bold text-velora-muted uppercase tracking-wider">
              Cancellation Rate
            </span>
            <div className="font-serif text-3xl font-bold text-slate-700">
              6.5%
            </div>
            <p className="text-[11px] text-emerald-700">Within industry luxury benchmark</p>
          </div>
        </div>

        {/* Category Performance Chart */}
        <div className="bg-white p-6 rounded-2xl border border-velora-border shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-lg font-semibold text-velora-charcoal">
                Revenue Generated by Residence Category
              </h3>
              <p className="text-xs text-velora-muted">Total booking value generated per room type</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="category" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip formatter={(val) => formatCurrency(Number(val))} />
                <Bar dataKey="revenue" fill="#183B35" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Detailed Breakdown Table */}
        <div className="bg-white rounded-2xl border border-velora-border shadow-sm overflow-hidden">
          <div className="p-4 border-b border-velora-border">
            <h4 className="font-serif text-base font-bold text-velora-charcoal">
              Category Yield &amp; Occupancy Table
            </h4>
          </div>
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-velora-ivory/80 text-velora-muted uppercase text-[10px] border-b border-velora-border">
                <th className="py-2.5 px-4 font-semibold">Residence Category</th>
                <th className="py-2.5 px-4 font-semibold">Physical Units</th>
                <th className="py-2.5 px-4 font-semibold">Total Bookings</th>
                <th className="py-2.5 px-4 font-semibold text-right">Revenue Contributed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-velora-border/60">
              {performanceData.map((p, idx) => (
                <tr key={idx} className="hover:bg-velora-ivory/40">
                  <td className="py-3 px-4 font-bold text-velora-charcoal">{p.category}</td>
                  <td className="py-3 px-4">{p.roomsCount} units</td>
                  <td className="py-3 px-4">{p.bookings} reservations</td>
                  <td className="py-3 px-4 font-serif font-bold text-velora-green text-right">
                    {formatCurrency(p.revenue)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

