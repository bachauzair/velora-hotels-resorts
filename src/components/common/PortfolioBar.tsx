"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Sparkles,
  Zap,
  Users,
  Calendar,
  Layers,
  ChevronDown,
  X,
  ExternalLink,
  Code2,
  CheckCircle2,
  Bell,
  Briefcase,
  Globe,
  RotateCcw,
} from "lucide-react";
import confetti from "canvas-confetti";
import { useHotel, FX_RATES, SupportedCurrency } from "@/context/HotelContext";

export function PortfolioBar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    currency,
    setCurrency,
    simulateLiveBooking,
    liveNotification,
    dismissNotification,
    resetToSeedData,
  } = useHotel();

  const [isAgencyModalOpen, setIsAgencyModalOpen] = useState(false);
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleSimulateBooking = () => {
    // Fire confetti
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.1, x: 0.8 },
        colors: ["#C5A46D", "#183B35", "#E9E2D5"],
      });
    } catch {}

    const res = simulateLiveBooking();
    // Auto-dismiss notification after 8 seconds
    setTimeout(() => {
      dismissNotification();
    }, 8000);
  };

  const handleResetData = () => {
    if (confirm("Reset hotel database back to original demo seed state?")) {
      resetToSeedData();
      alert("Database reset to demo state.");
    }
  };

  return (
    <>
      {/* Live Booking Toast Notification */}
      {liveNotification && (
        <div className="fixed top-12 right-4 z-[9999] max-w-md animate-in slide-in-from-top-4 duration-300">
          <div className="bg-velora-green-900 border border-velora-gold/50 text-velora-ivory p-4 rounded-xl shadow-2xl flex items-start gap-3 backdrop-blur-md">
            <div className="w-8 h-8 rounded-full bg-velora-gold/20 text-velora-gold flex items-center justify-center shrink-0 mt-0.5">
              <Bell className="w-4 h-4 animate-bounce" />
            </div>
            <div className="flex-1 pr-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-velora-gold block">
                Live System Event
              </span>
              <p className="text-xs text-velora-ivory font-medium mt-0.5">
                {liveNotification.message}
              </p>
              <div className="flex items-center gap-3 mt-2 text-[11px]">
                <Link
                  href="/admin/reservations"
                  onClick={() => dismissNotification()}
                  className="text-velora-gold underline hover:text-white"
                >
                  View in PMS &rarr;
                </Link>
                <span className="text-velora-ivory/50">{liveNotification.time}</span>
              </div>
            </div>
            <button
              onClick={dismissNotification}
              className="text-velora-ivory/50 hover:text-white"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Portfolio Floating Bar */}
      <aside aria-label="Portfolio Demonstration Toolbar" className="sticky top-0 left-0 right-0 z-[60] bg-velora-charcoal/95 border-b border-velora-gold/30 text-velora-ivory backdrop-blur-md transition-all shadow-md">
        {isCollapsed ? (
          <div className="max-w-7xl mx-auto px-4 py-1 flex items-center justify-between text-[11px]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-velora-gold font-serif tracking-wider font-semibold">
                Bemrix Digital
              </span>
              <span className="text-white/60 hidden sm:inline">&bull; Velora Hotels &amp; Resorts Showcase</span>
            </div>
            <button
              onClick={() => setIsCollapsed(false)}
              className="text-velora-gold text-xs hover:underline flex items-center gap-1 font-medium"
            >
              Show Demo Toolbar <ChevronDown className="w-3 h-3" />
            </button>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            {/* Left: Agency Badge */}
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-velora-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-velora-gold"></span>
              </span>
              <span className="font-serif text-velora-gold tracking-widest text-[11px] font-bold uppercase hidden md:inline">
                Bemrix Digital Portfolio
              </span>
              <span className="text-[10px] text-white/50 hidden lg:inline">|</span>
              <span className="text-[11px] text-velora-ivory/80 hidden lg:inline">
                Commercial Hospitality Platform
              </span>
            </div>

            {/* Middle: Role & Persona Quick Switcher */}
            <div className="flex items-center gap-1 overflow-x-auto py-0.5 scrollbar-none">
              <span className="text-[10px] uppercase tracking-wider text-white/50 mr-1 hidden sm:inline">
                Role:
              </span>
              <Link
                href="/"
                className={`px-2.5 py-1 rounded-md text-[11px] transition-colors whitespace-nowrap ${
                  pathname === "/" || pathname === "/rooms" || pathname === "/book"
                    ? "bg-velora-gold text-velora-green-900 font-semibold shadow-sm"
                    : "bg-white/10 text-white/80 hover:bg-white/20 hover:text-white"
                }`}
              >
                🌴 Guest Site
              </Link>

              <Link
                href="/admin/front-desk"
                className={`px-2.5 py-1 rounded-md text-[11px] transition-colors whitespace-nowrap ${
                  pathname === "/admin/front-desk"
                    ? "bg-velora-gold text-velora-green-900 font-semibold shadow-sm"
                    : "bg-white/10 text-white/80 hover:bg-white/20 hover:text-white"
                }`}
              >
                🛎️ Front Desk
              </Link>

              <Link
                href="/admin/calendar"
                className={`px-2.5 py-1 rounded-md text-[11px] transition-colors whitespace-nowrap ${
                  pathname === "/admin/calendar"
                    ? "bg-velora-gold text-velora-green-900 font-semibold shadow-sm"
                    : "bg-white/10 text-white/80 hover:bg-white/20 hover:text-white"
                }`}
              >
                📅 Room Matrix
              </Link>

              <Link
                href="/admin/housekeeping"
                className={`px-2.5 py-1 rounded-md text-[11px] transition-colors whitespace-nowrap hidden md:inline-block ${
                  pathname === "/admin/housekeeping"
                    ? "bg-velora-gold text-velora-green-900 font-semibold shadow-sm"
                    : "bg-white/10 text-white/80 hover:bg-white/20 hover:text-white"
                }`}
              >
                🧹 Housekeeping
              </Link>

              <Link
                href="/admin"
                className={`px-2.5 py-1 rounded-md text-[11px] transition-colors whitespace-nowrap ${
                  pathname === "/admin"
                    ? "bg-velora-gold text-velora-green-900 font-semibold shadow-sm"
                    : "bg-white/10 text-white/80 hover:bg-white/20 hover:text-white"
                }`}
              >
                📊 Manager PMS
              </Link>
            </div>

            {/* Right: Currency, Live Simulator & Agency Info */}
            <div className="flex items-center gap-2">
              {/* Currency Selector */}
              <div className="relative">
                <button
                  onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                  className="flex items-center gap-1 px-2 py-1 bg-white/10 hover:bg-white/20 text-velora-gold rounded text-[11px] font-medium border border-velora-gold/30"
                  title="Switch Currency"
                >
                  <Globe className="w-3 h-3 text-velora-gold" />
                  <span>{currency}</span>
                  <ChevronDown className="w-2.5 h-2.5" />
                </button>

                {isCurrencyDropdownOpen && (
                  <div className="absolute right-0 mt-1 w-32 bg-velora-green-900 border border-velora-gold/40 rounded-lg shadow-xl overflow-hidden py-1 z-50">
                    {(Object.keys(FX_RATES) as SupportedCurrency[]).map((curr) => (
                      <button
                        key={curr}
                        onClick={() => {
                          setCurrency(curr);
                          setIsCurrencyDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between hover:bg-velora-green-800 transition-colors ${
                          currency === curr ? "text-velora-gold font-bold bg-white/5" : "text-velora-ivory/80"
                        }`}
                      >
                        <span>{FX_RATES[curr].label}</span>
                        {currency === curr && <CheckCircle2 className="w-3 h-3 text-velora-gold" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Live Simulator Button */}
              <button
                onClick={handleSimulateBooking}
                className="flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-velora-gold to-amber-500 hover:from-amber-500 hover:to-velora-gold text-velora-green-950 font-bold rounded text-[11px] shadow-sm transition-all transform active:scale-95"
                title="Inject a real-time reservation to test system reactivity"
              >
                <Zap className="w-3 h-3 fill-current" />
                <span className="hidden sm:inline">Simulate Live Booking</span>
                <span className="sm:hidden">Simulate</span>
              </button>

              {/* Agency Architecture Info Modal Trigger */}
              <button
                onClick={() => setIsAgencyModalOpen(true)}
                className="flex items-center gap-1 px-2 py-1 bg-white/10 hover:bg-white/20 text-velora-ivory rounded text-[11px]"
                title="About This Architecture"
              >
                <Briefcase className="w-3 h-3 text-velora-gold" />
                <span className="hidden xl:inline">Agency Specs</span>
              </button>

              {/* Collapse Button */}
              <button
                onClick={() => setIsCollapsed(true)}
                className="text-white/40 hover:text-white p-0.5"
                title="Hide demo bar"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </aside>

      {/* Agency Portfolio Showcase Modal */}
      {isAgencyModalOpen && (
        <div className="fixed inset-0 z-[99999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-velora-ivory text-velora-charcoal max-w-2xl w-full rounded-2xl shadow-2xl border border-velora-gold/40 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="bg-velora-green-900 text-velora-ivory p-6 flex items-start justify-between relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C5A46D_1px,transparent_1px)] [background-size:16px_16px]" />
              <div className="relative z-10 space-y-1">
                <span className="text-velora-gold text-xs uppercase tracking-[0.25em] font-semibold">
                  Bemrix Digital Architecture Brief
                </span>
                <h3 className="font-serif text-2xl text-velora-ivory">
                  Velora Hotels &amp; Resorts Solution
                </h3>
                <p className="text-xs text-velora-ivory/70">
                  Built to demonstrate commercial-grade digital hospitality engineering.
                </p>
              </div>
              <button
                onClick={() => setIsAgencyModalOpen(false)}
                className="text-velora-ivory/60 hover:text-white p-1 rounded-full relative z-10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-xs">
              <div>
                <h4 className="font-serif text-base font-semibold text-velora-green-900 mb-2">
                  What This Demonstrates to Hotel &amp; Resort Owners
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 bg-white rounded-xl border border-velora-border">
                    <strong className="block text-velora-green-900 font-medium mb-1">
                      Direct Commission-Free Bookings
                    </strong>
                    <p className="text-velora-charcoal/70 text-[11px]">
                      Saves hotels 18-25% OTA commissions with high-conversion luxury UI and instant guest checkouts.
                    </p>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-velora-border">
                    <strong className="block text-velora-green-900 font-medium mb-1">
                      Zero Double-Booking Guarantee
                    </strong>
                    <p className="text-velora-charcoal/70 text-[11px]">
                      Server-side date overlap algorithm with real-time inventory locking across all physical rooms.
                    </p>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-velora-border">
                    <strong className="block text-velora-green-900 font-medium mb-1">
                      Unified PMS Property Operations
                    </strong>
                    <p className="text-velora-charcoal/70 text-[11px]">
                      Front desk check-in, keycards, housekeeping board, maintenance holds, and guest CRM in one platform.
                    </p>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-velora-border">
                    <strong className="block text-velora-green-900 font-medium mb-1">
                      Enterprise Technology Stack
                    </strong>
                    <p className="text-velora-charcoal/70 text-[11px]">
                      Next.js 14 App Router, TypeScript, Tailwind CSS, Recharts, and PostgreSQL / Supabase migration schema.
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-velora-green-800/5 p-4 rounded-xl border border-velora-gold/20 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <strong className="block text-xs font-semibold text-velora-green-900">
                    Want to reset demo data?
                  </strong>
                  <span className="text-[11px] text-velora-charcoal/60">
                    Restores all 20 rooms, initial bookings, and staff records.
                  </span>
                </div>
                <button
                  onClick={handleResetData}
                  className="px-3 py-1.5 bg-white border border-velora-border text-velora-charcoal hover:bg-velora-ivory text-xs rounded-lg flex items-center gap-1.5 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-velora-gold" />
                  <span>Reset Seed Data</span>
                </button>
              </div>

              {/* Agency Contact & CTA */}
              <div className="bg-velora-green-900 text-velora-ivory p-5 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-serif text-base text-velora-gold block">
                      Commission a Custom Platform for Your Brand
                    </span>
                    <p className="text-[11px] text-velora-ivory/70">
                      Bemrix Digital designs and engineers bespoke digital solutions for luxury hotels, resorts, and vacation properties worldwide.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 pt-1">
                  <Link
                    href="/contact"
                    onClick={() => setIsAgencyModalOpen(false)}
                    className="px-4 py-2 bg-velora-gold hover:bg-velora-gold-hover text-velora-green-900 rounded-lg font-semibold text-xs transition-colors"
                  >
                    Discuss a Project With Bemrix
                  </Link>
                  <button
                    onClick={() => setIsAgencyModalOpen(false)}
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs transition-colors"
                  >
                    Close Brief
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
