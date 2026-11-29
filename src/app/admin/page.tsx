"use client";

import React from "react";
import Link from "next/link";
import {
  BedDouble,
  Users,
  CalendarCheck,
  TrendingUp,
  ArrowUpRight,
  Clock,
  Sparkles,
  AlertCircle,
  Building,
  CheckCircle2,
  DollarSign,
  ArrowRight,
  Layers,
  Wrench,
  ConciergeBell,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { useHotel } from "@/context/HotelContext";
import { formatCurrency, formatDateDisplay } from "@/lib/utils";

export default function AdminOverviewPage() {
  const { analytics, reservations, physicalRooms, roomTypes } = useHotel();

  // Revenue trend data for 7-day period
  const revenueTrendData = [
    { day: "Mon", revenue: 4200, occupancy: 65 },
    { day: "Tue", revenue: 5100, occupancy: 70 },
    { day: "Wed", revenue: 4800, occupancy: 68 },
    { day: "Thu", revenue: 6400, occupancy: 80 },
    { day: "Fri", revenue: 8900, occupancy: 95 },
    { day: "Sat", revenue: 9800, occupancy: 100 },
    { day: "Sun", revenue: 7600, occupancy: 85 },
  ];

  // Room status breakdown for Donut Chart
  const statusPieData = [
    { name: "Occupied", value: analytics.occupiedRooms, color: "#183B35" },
    { name: "Available", value: analytics.availableRooms, color: "#10B981" },
    { name: "Cleaning", value: analytics.cleaningRooms, color: "#F59E0B" },
    { name: "Maintenance", value: analytics.maintenanceRooms, color: "#EF4444" },
  ];

  // Category distribution
  const categoryStats = roomTypes.map((rt) => {
    const totalOfType = physicalRooms.filter((pr) => pr.roomTypeId === rt.id).length;
    const occupiedOfType = physicalRooms.filter(
      (pr) => pr.roomTypeId === rt.id && pr.status === "Occupied"
    ).length;
    return {
      name: rt.name.replace("Room", "").replace("Suite", "").trim(),
      total: totalOfType,
      occupied: occupiedOfType,
      rate: totalOfType > 0 ? Math.round((occupiedOfType / totalOfType) * 100) : 0,
    };
  });

  const recentReservations = reservations.slice(0, 5);

  return (
    <div className="space-y-6 pb-12">
      <AdminHeader
        title="Hotel Operations Overview"
        subtitle="Real-time property occupancy, revenue, and front desk operations telemetry."
      />

      <div className="px-6 space-y-6 max-w-7xl mx-auto">
        {/* KPI CARDS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Occupancy Rate */}
          <div className="bg-white p-5 rounded-2xl border border-velora-border shadow-sm space-y-2">
            <div className="flex items-center justify-between text-velora-muted">
              <span className="text-[11px] font-semibold uppercase tracking-wider">
                Occupancy Rate
              </span>
              <div className="p-2 bg-velora-green-100 rounded-lg text-velora-green">
                <BedDouble className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="font-serif text-3xl font-bold text-velora-charcoal">
                {analytics.occupancyRate}%
              </span>
              <span className="text-xs text-emerald-700 font-medium flex items-center">
                <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> +8% vs last week
              </span>
            </div>
            <div className="text-[11px] text-velora-muted pt-1 flex justify-between">
              <span>{analytics.occupiedRooms} Occupied</span>
              <span>{analytics.availableRooms} Available</span>
              <span>{analytics.totalRooms} Total</span>
            </div>
          </div>

          {/* Card 2: Today's Revenue */}
          <div className="bg-white p-5 rounded-2xl border border-velora-border shadow-sm space-y-2">
            <div className="flex items-center justify-between text-velora-muted">
              <span className="text-[11px] font-semibold uppercase tracking-wider">
                Today&apos;s Revenue
              </span>
              <div className="p-2 bg-velora-gold/20 rounded-lg text-velora-gold-dark">
                <DollarSign className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="font-serif text-3xl font-bold text-velora-charcoal">
                {formatCurrency(analytics.todayRevenue)}
              </span>
              <span className="text-xs text-velora-muted">ADR: {formatCurrency(analytics.adr)}</span>
            </div>
            <div className="text-[11px] text-velora-muted pt-1 flex justify-between">
              <span>RevPAR: {formatCurrency(analytics.revPar)}</span>
              <span>Total: {formatCurrency(analytics.totalRevenue)}</span>
            </div>
          </div>

          {/* Card 3: Today's Arrivals */}
          <div className="bg-white p-5 rounded-2xl border border-velora-border shadow-sm space-y-2">
            <div className="flex items-center justify-between text-velora-muted">
              <span className="text-[11px] font-semibold uppercase tracking-wider">
                Today&apos;s Arrivals
              </span>
              <div className="p-2 bg-emerald-100 rounded-lg text-emerald-700">
                <ConciergeBell className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="font-serif text-3xl font-bold text-velora-charcoal">
                {analytics.todayCheckInsCount}
              </span>
              <Link
                href="/admin/front-desk"
                className="text-xs text-velora-green hover:underline flex items-center font-medium"
              >
                Front Desk &rarr;
              </Link>
            </div>
            <div className="text-[11px] text-velora-muted pt-1 flex justify-between">
              <span>Pending Check-in: {analytics.todayCheckInsCount}</span>
              <span>Departures: {analytics.todayCheckOutsCount}</span>
            </div>
          </div>

          {/* Card 4: Operations & Maintenance */}
          <div className="bg-white p-5 rounded-2xl border border-velora-border shadow-sm space-y-2">
            <div className="flex items-center justify-between text-velora-muted">
              <span className="text-[11px] font-semibold uppercase tracking-wider">
                Room Maintenance
              </span>
              <div className="p-2 bg-amber-100 rounded-lg text-amber-700">
                <Wrench className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="font-serif text-3xl font-bold text-velora-charcoal">
                {analytics.maintenanceRooms}
              </span>
              <span className="text-xs text-amber-700 font-medium">
                {analytics.cleaningRooms} In Cleaning
              </span>
            </div>
            <div className="text-[11px] text-velora-muted pt-1 flex justify-between">
              <span>Under repair: {analytics.maintenanceRooms} rooms</span>
              <Link href="/admin/housekeeping" className="text-velora-green hover:underline">
                Housekeeping Board
              </Link>
            </div>
          </div>
        </div>

        {/* CHARTS SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Revenue & Occupancy Trend Chart (8 Cols) */}
          <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-velora-border shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif text-lg font-semibold text-velora-charcoal">
                  Weekly Revenue &amp; Occupancy Trend
                </h3>
                <p className="text-xs text-velora-muted">Daily performance metrics across all 20 rooms</p>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-velora-green" /> Revenue ($)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-velora-gold" /> Occupancy (%)
                </span>
              </div>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueTrendData}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#183B35" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#183B35" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                  <YAxis yAxisId="left" tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="revenue"
                    stroke="#183B35"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorRev)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Room Inventory Donut (4 Cols) */}
          <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-velora-border shadow-sm space-y-4">
            <div>
              <h3 className="font-serif text-lg font-semibold text-velora-charcoal">
                Room Inventory Allocation
              </h3>
              <p className="text-xs text-velora-muted">Physical room status breakdown</p>
            </div>

            <div className="h-48 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusPieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {statusPieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-velora-border">
              {statusPieData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-velora-charcoal font-medium">{item.name}:</span>
                  <span className="font-bold text-velora-green">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RECENT RESERVATIONS & ARRIVALS DUAL TABLES */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Today's Arrivals */}
          <div className="bg-white p-6 rounded-2xl border border-velora-border shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif text-lg font-semibold text-velora-charcoal">
                  Today&apos;s Arrivals
                </h3>
                <p className="text-xs text-velora-muted">Guests arriving today requiring check-in</p>
              </div>
              <Link
                href="/admin/front-desk"
                className="text-xs text-velora-green hover:underline font-semibold"
              >
                Front Desk Desk &rarr;
              </Link>
            </div>

            <div className="space-y-3">
              {analytics.todayCheckIns.length === 0 ? (
                <p className="text-xs text-velora-muted py-6 text-center">No arrivals scheduled for today.</p>
              ) : (
                analytics.todayCheckIns.map((res) => (
                  <div
                    key={res.id}
                    className="flex items-center justify-between p-3.5 bg-velora-ivory/50 rounded-xl border border-velora-border text-xs"
                  >
                    <div>
                      <h4 className="font-semibold text-velora-charcoal">
                        {res.guest.firstName} {res.guest.lastName}
                      </h4>
                      <p className="text-velora-muted text-[11px]">
                        {res.roomTypeName} • Room {res.physicalRoomNumber || "Unassigned"}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="font-serif font-bold text-velora-green block">
                        {formatCurrency(res.pricing.grandTotal)}
                      </span>
                      <span className="text-[10px] uppercase font-semibold text-emerald-700">
                        {res.bookingStatus}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent Reservations Table */}
          <div className="bg-white p-6 rounded-2xl border border-velora-border shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif text-lg font-semibold text-velora-charcoal">
                  Recent Booking Activity
                </h3>
                <p className="text-xs text-velora-muted">Latest reservations received across all channels</p>
              </div>
              <Link
                href="/admin/reservations"
                className="text-xs text-velora-green hover:underline font-semibold"
              >
                View All ({reservations.length}) &rarr;
              </Link>
            </div>

            <div className="space-y-3">
              {recentReservations.map((res) => (
                <div
                  key={res.id}
                  className="flex items-center justify-between p-3.5 bg-velora-ivory/50 rounded-xl border border-velora-border text-xs"
                >
                  <div>
                    <h4 className="font-semibold text-velora-charcoal">
                      {res.guest.firstName} {res.guest.lastName}
                    </h4>
                    <p className="text-velora-muted text-[11px]">
                      Ref: {res.bookingReference} • {res.checkInDate} &rarr; {res.checkOutDate}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-serif font-bold text-velora-green block">
                      {formatCurrency(res.pricing.grandTotal)}
                    </span>
                    <span
                      className={`text-[10px] uppercase font-semibold ${
                        res.bookingStatus === "Cancelled" ? "text-red-600" : "text-velora-gold-dark"
                      }`}
                    >
                      {res.bookingStatus}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

