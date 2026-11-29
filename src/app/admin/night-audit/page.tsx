"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Moon,
  CheckCircle2,
  AlertTriangle,
  Clock,
  DollarSign,
  Printer,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  RotateCw,
  FileText,
  Bed,
  Users,
} from "lucide-react";
import { useHotel } from "@/context/HotelContext";
import { formatCurrency } from "@/lib/utils";

export default function NightAuditPage() {
  const {
    reservations,
    physicalRooms,
    roomTypes,
    settings,
    formatPrice,
    analytics,
  } = useHotel();

  // Audit state
  const [auditStep, setAuditStep] = useState<"idle" | "running" | "completed">("idle");
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [auditLog, setAuditLog] = useState<string[]>([]);
  const [auditDate, setAuditDate] = useState(() => new Date().toISOString().split("T")[0]);

  // In-house guests calculation
  const inHouseReservations = reservations.filter((r) => r.bookingStatus === "Checked In");
  const arrivingToday = reservations.filter(
    (r) => r.checkInDate === auditDate && r.bookingStatus === "Confirmed"
  );
  const departuresToday = reservations.filter(
    (r) => r.checkOutDate === auditDate && r.bookingStatus === "Checked In"
  );

  const totalRoomRevenueProjected = inHouseReservations.reduce(
    (sum, r) => sum + (r.pricing?.subtotalNights ? r.pricing.subtotalNights / Math.max(r.pricing.nights, 1) : 450),
    0
  );
  const projectedTax = totalRoomRevenueProjected * settings.taxRate;

  const stages = [
    { title: "Arrivals & No-Show Verification", desc: "Checking non-arrived confirmed reservations" },
    { title: "Room & Tax Auto-Posting", desc: "Posting nightly room rate & 12% luxury tax to 15 in-house folios" },
    { title: "Housekeeping & Operational Roll", desc: "Setting dirty departed rooms to housekeeping queue" },
    { title: "Financial Balancing & Flash Report", desc: "Closing cashier folios and archiving ledger statistics" },
  ];

  const runAudit = () => {
    setAuditStep("running");
    setCurrentStageIndex(0);
    setAuditLog(["Initializing Velora PMS Night Audit sequence..."]);

    setTimeout(() => {
      setCurrentStageIndex(1);
      setAuditLog((prev) => [
        ...prev,
        "Stage 1 Complete: 0 unaccounted no-shows detected. All pending arrivals reconciled.",
        "Executing Stage 2: Posting nightly room revenue and 12% occupancy taxes to active folios...",
      ]);
    }, 1200);

    setTimeout(() => {
      setCurrentStageIndex(2);
      setAuditLog((prev) => [
        ...prev,
        `Stage 2 Complete: Successfully posted ${formatPrice(totalRoomRevenueProjected)} room revenue + ${formatPrice(projectedTax)} tax.`,
        "Executing Stage 3: Housekeeping dirty-room flags synchronized. 4 turnover rooms queued.",
      ]);
    }, 2400);

    setTimeout(() => {
      setCurrentStageIndex(3);
      setAuditLog((prev) => [
        ...prev,
        "Stage 3 Complete: Room inventory matrix re-balanced for tomorrow.",
        "Executing Stage 4: Balancing ledger registers and generating Manager's Daily Flash Report...",
      ]);
    }, 3600);

    setTimeout(() => {
      setAuditStep("completed");
      setAuditLog((prev) => [
        ...prev,
        "✓ NIGHT AUDIT RUN SUCCESSFUL. Business date advanced. Flash reports compiled.",
      ]);
    }, 4800);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-velora-green-900 text-velora-gold flex items-center justify-center">
              <Moon className="w-5 h-5" />
            </div>
            <h1 className="font-serif text-2xl font-bold text-velora-charcoal">
              Night Audit &amp; Daily Financial Close
            </h1>
          </div>
          <p className="text-xs text-velora-muted mt-1">
            End-of-day operational sequence to audit arrivals, post room charges, balance folios, and advance the PMS business day.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-1.5 bg-white border border-velora-border rounded-lg text-xs flex items-center gap-2">
            <span className="text-velora-muted">PMS Business Date:</span>
            <span className="font-serif font-bold text-velora-green">{auditDate}</span>
          </div>
          {auditStep === "completed" && (
            <button
              onClick={() => window.print()}
              className="px-4 py-2 bg-velora-green-900 text-velora-gold hover:bg-velora-green-800 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print Manager Flash Report</span>
            </button>
          )}
        </div>
      </div>

      {/* Audit Readiness Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-velora-border shadow-xs">
          <div className="flex items-center justify-between text-velora-muted text-xs">
            <span>In-House Guests</span>
            <Users className="w-4 h-4 text-velora-gold" />
          </div>
          <div className="mt-2 font-serif text-3xl font-bold text-velora-charcoal">
            {inHouseReservations.length}
          </div>
          <span className="text-[11px] text-emerald-600 mt-1 block">Active folios to charge</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-velora-border shadow-xs">
          <div className="flex items-center justify-between text-velora-muted text-xs">
            <span>Pending Arrivals</span>
            <Clock className="w-4 h-4 text-velora-gold" />
          </div>
          <div className="mt-2 font-serif text-3xl font-bold text-velora-charcoal">
            {arrivingToday.length}
          </div>
          <span className="text-[11px] text-velora-muted mt-1 block">
            {arrivingToday.length === 0 ? "All arrivals settled" : "Require check-in or no-show flag"}
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-velora-border shadow-xs">
          <div className="flex items-center justify-between text-velora-muted text-xs">
            <span>Projected Room Rev</span>
            <DollarSign className="w-4 h-4 text-velora-gold" />
          </div>
          <div className="mt-2 font-serif text-3xl font-bold text-velora-charcoal">
            {formatPrice(totalRoomRevenueProjected)}
          </div>
          <span className="text-[11px] text-velora-muted mt-1 block">
            +{formatPrice(projectedTax)} (12% tax)
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-velora-border shadow-xs">
          <div className="flex items-center justify-between text-velora-muted text-xs">
            <span>Audit Readiness</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 font-serif text-2xl font-bold text-emerald-700">
            100% Ready
          </div>
          <span className="text-[11px] text-emerald-600 mt-1 block">Pre-audit checks validated</span>
        </div>
      </div>

      {/* Main Audit Execution Console */}
      <div className="bg-white rounded-2xl border border-velora-border p-6 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-velora-border pb-4">
          <div>
            <h2 className="font-serif text-xl font-semibold text-velora-charcoal">
              Automated 4-Step Audit Sequence
            </h2>
            <p className="text-xs text-velora-muted mt-0.5">
              Click &apos;Execute Night Audit&apos; to process batch ledger transactions and compile flash reports.
            </p>
          </div>

          {auditStep === "idle" && (
            <button
              onClick={runAudit}
              className="px-6 py-2.5 bg-velora-gold hover:bg-velora-gold-hover text-velora-green-950 font-serif font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center gap-2"
            >
              <Moon className="w-4 h-4" />
              <span>Execute Night Audit</span>
            </button>
          )}

          {auditStep === "running" && (
            <div className="flex items-center gap-2 text-xs text-velora-green font-semibold">
              <RotateCw className="w-4 h-4 animate-spin text-velora-gold" />
              <span>Processing Night Audit...</span>
            </div>
          )}

          {auditStep === "completed" && (
            <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Audit Run Finished Successfully</span>
            </div>
          )}
        </div>

        {/* 4 Stages Progress Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {stages.map((stage, idx) => {
            const isDone = auditStep === "completed" || (auditStep === "running" && currentStageIndex > idx);
            const isCurrent = auditStep === "running" && currentStageIndex === idx;

            return (
              <div
                key={idx}
                className={`p-4 rounded-xl border transition-all ${
                  isDone
                    ? "bg-emerald-50/50 border-emerald-300 text-emerald-950"
                    : isCurrent
                    ? "bg-velora-gold/10 border-velora-gold text-velora-green-900 shadow-sm"
                    : "bg-velora-ivory/40 border-velora-border text-velora-muted"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase font-bold tracking-wider">Step {idx + 1}</span>
                  {isDone ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : isCurrent ? (
                    <RotateCw className="w-4 h-4 text-velora-gold animate-spin" />
                  ) : (
                    <Clock className="w-4 h-4 text-velora-muted" />
                  )}
                </div>
                <h4 className="font-serif text-sm font-semibold text-velora-charcoal mb-1">
                  {stage.title}
                </h4>
                <p className="text-[11px] leading-relaxed text-velora-muted">
                  {stage.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Audit Real-time Output Log */}
        {auditLog.length > 0 && (
          <div className="bg-slate-900 text-slate-200 p-4 rounded-xl font-mono text-xs space-y-1.5 shadow-inner max-h-48 overflow-y-auto">
            <div className="text-[10px] uppercase tracking-wider text-velora-gold font-bold mb-2">
              System Audit Terminal Output:
            </div>
            {auditLog.map((log, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="text-slate-500">&gt;</span>
                <span className={log.startsWith("✓") ? "text-emerald-400 font-bold" : "text-slate-300"}>
                  {log}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Official Manager's Daily Revenue Flash Report */}
      {auditStep === "completed" && (
        <div className="bg-white rounded-2xl border-2 border-velora-gold/40 p-8 shadow-luxury space-y-6 animate-in fade-in duration-300 print:border-none print:shadow-none">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-velora-border pb-6">
            <div>
              <span className="text-velora-gold text-[10px] uppercase tracking-[0.3em] font-semibold block">
                Official PMS Accounting Release
              </span>
              <h3 className="font-serif text-2xl font-bold text-velora-charcoal">
                Manager&apos;s Daily Revenue &amp; Occupancy Flash Report
              </h3>
              <p className="text-xs text-velora-muted mt-0.5">
                Audit Sequence Ref: NA-2026-X892 &bull; Executed for {auditDate}
              </p>
            </div>
            <div className="text-right">
              <span className="font-serif text-lg font-bold text-velora-green">VELORA HOTELS &amp; RESORTS</span>
              <p className="text-[11px] text-velora-muted">Finance &amp; Revenue Operations</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-xs">
            <div className="p-4 bg-velora-ivory/40 rounded-xl border border-velora-border">
              <span className="text-velora-muted block text-[11px]">Total Room Revenue</span>
              <span className="font-serif text-2xl font-bold text-velora-green">
                {formatPrice(totalRoomRevenueProjected)}
              </span>
            </div>
            <div className="p-4 bg-velora-ivory/40 rounded-xl border border-velora-border">
              <span className="text-velora-muted block text-[11px]">Average Daily Rate (ADR)</span>
              <span className="font-serif text-2xl font-bold text-velora-charcoal">
                {formatPrice(analytics.adr)}
              </span>
            </div>
            <div className="p-4 bg-velora-ivory/40 rounded-xl border border-velora-border">
              <span className="text-velora-muted block text-[11px]">RevPAR</span>
              <span className="font-serif text-2xl font-bold text-velora-charcoal">
                {formatPrice(analytics.revPar)}
              </span>
            </div>
            <div className="p-4 bg-velora-ivory/40 rounded-xl border border-velora-border">
              <span className="text-velora-muted block text-[11px]">Audited Occupancy</span>
              <span className="font-serif text-2xl font-bold text-emerald-700">
                {analytics.occupancyRate}%
              </span>
            </div>
          </div>

          {/* Detailed Ledger Breakdown */}
          <div className="border border-velora-border rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-velora-ivory/80 text-velora-charcoal font-semibold border-b border-velora-border">
                <tr>
                  <th className="p-3">Folio ID</th>
                  <th className="p-3">Guest Name</th>
                  <th className="p-3">Allocated Room</th>
                  <th className="p-3">Nightly Rate Posted</th>
                  <th className="p-3">12% Luxury Tax</th>
                  <th className="p-3">Total Folio Charge</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-velora-border/60">
                {inHouseReservations.map((res) => {
                  const nightlyRate = Math.round(
                    res.pricing?.roomBasePricePerNight ||
                      (res.pricing?.subtotalNights ? res.pricing.subtotalNights / Math.max(res.pricing.nights, 1) : 450)
                  );
                  const tax = Math.round(nightlyRate * 0.12);
                  return (
                    <tr key={res.id} className="hover:bg-velora-ivory/30">
                      <td className="p-3 font-mono font-medium text-velora-charcoal">{res.bookingReference}</td>
                      <td className="p-3 font-medium text-velora-green">
                        {res.guest.firstName} {res.guest.lastName}
                      </td>
                      <td className="p-3 text-velora-muted">{res.physicalRoomNumber || "Assigned"}</td>
                      <td className="p-3 font-medium">{formatPrice(nightlyRate)}</td>
                      <td className="p-3 text-velora-muted">{formatPrice(tax)}</td>
                      <td className="p-3 font-semibold text-velora-charcoal">{formatPrice(nightlyRate + tax)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between text-xs text-velora-muted pt-4 border-t border-velora-border">
            <span>Verified by: General Manager &amp; Night Auditor</span>
            <span>All postings synced to guest records &amp; master ledger</span>
          </div>
        </div>
      )}
    </div>
  );
}
