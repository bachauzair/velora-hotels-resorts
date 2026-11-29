"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  CalendarCheck,
  CalendarDays,
  ConciergeBell,
  BedDouble,
  Layers,
  Users,
  Sparkles,
  Wrench,
  CreditCard,
  Gift,
  UtensilsCrossed,
  UserCheck,
  BarChart3,
  Settings,
  Moon,
  LogOut,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Menu,
} from "lucide-react";
import { useHotel } from "@/context/HotelContext";

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, setCurrentUser } = useHotel();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { name: "Overview", href: "/admin", icon: LayoutDashboard },
    { name: "Reservations", href: "/admin/reservations", icon: CalendarCheck },
    { name: "Visual Calendar", href: "/admin/calendar", icon: CalendarDays },
    { name: "Front Desk Operations", href: "/admin/front-desk", icon: ConciergeBell },
    { name: "Physical Rooms", href: "/admin/rooms", icon: BedDouble },
    { name: "Room Types & Rates", href: "/admin/room-types", icon: Layers },
    { name: "Guest Directory", href: "/admin/guests", icon: Users },
    { name: "Housekeeping", href: "/admin/housekeeping", icon: Sparkles },
    { name: "Maintenance", href: "/admin/maintenance", icon: Wrench },
    { name: "Payments & Invoices", href: "/admin/payments", icon: CreditCard },
    { name: "Packages & Offers", href: "/admin/offers", icon: Gift },
    { name: "Dining & Services", href: "/admin/services", icon: UtensilsCrossed },
    { name: "Staff Management", href: "/admin/staff", icon: UserCheck },
    { name: "Night Audit", href: "/admin/night-audit", icon: Moon },
    { name: "Reports & Analytics", href: "/admin/reports", icon: BarChart3 },
    { name: "Hotel Settings", href: "/admin/settings", icon: Settings },
  ];

  const handleLogout = () => {
    setCurrentUser(null);
    router.push("/admin/login");
  };

  return (
    <>
      {/* Mobile Menu Toggle Button */}
      <div className="lg:hidden fixed top-3 left-3 z-50">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-lg bg-velora-green-900 text-velora-gold border border-velora-gold/30 shadow-md"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 bg-velora-green-900 text-velora-ivory/90 border-r border-velora-gold/20 flex flex-col justify-between transition-all duration-300 ${
          collapsed ? "w-20" : "w-64"
        } ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Top Brand & Title */}
        <div className="p-4 border-b border-velora-gold/15 flex items-center justify-between shrink-0">
          <Link href="/admin" className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-9 h-9 rounded-full border border-velora-gold/40 flex items-center justify-center bg-velora-green-800 shrink-0">
              <span className="font-serif text-velora-gold font-bold italic">V</span>
            </div>
            {!collapsed && (
              <div>
                <span className="font-serif text-sm font-bold tracking-wider text-velora-ivory block uppercase">
                  VELORA PMS
                </span>
                <span className="text-[9px] uppercase tracking-widest text-velora-gold font-light block">
                  Hospitality Suite
                </span>
              </div>
            )}
          </Link>

          <button
            onClick={() => setCollapsed(!collapsed)}
            aria-label="Toggle sidebar width"
            className="hidden lg:flex p-1.5 rounded text-velora-ivory/60 hover:text-velora-gold hover:bg-velora-green-800 transition-colors"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Scrollable Navigation Links */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1 scrollbar-none">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                title={collapsed ? item.name : undefined}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? "bg-velora-gold text-velora-green-900 font-bold shadow-sm"
                    : "text-velora-ivory/80 hover:bg-velora-green-800 hover:text-velora-gold"
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-velora-green-900" : "text-velora-gold"}`} />
                {!collapsed && <span className="truncate">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Bottom User Area & Quick Link to Site */}
        <div className="p-3 border-t border-velora-gold/15 space-y-2 shrink-0 bg-velora-green-950/60">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 px-3 py-2 text-[11px] text-velora-gold hover:text-velora-gold-light hover:bg-velora-green-800 rounded-lg transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            {!collapsed && <span className="truncate">View Public Hotel Site</span>}
          </Link>

          {/* Current Staff Card */}
          <div className="flex items-center justify-between p-2 rounded-lg bg-velora-green-800/60">
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="w-7 h-7 rounded-full bg-velora-green-700 flex items-center justify-center text-velora-gold font-serif font-bold text-xs shrink-0">
                {currentUser?.name?.charAt(0) || "S"}
              </div>
              {!collapsed && (
                <div className="truncate">
                  <span className="text-[11px] font-semibold text-velora-ivory block truncate">
                    {currentUser?.name || "Staff Member"}
                  </span>
                  <span className="text-[9px] text-velora-gold/90 block truncate">
                    {currentUser?.role || "Front Desk"}
                  </span>
                </div>
              )}
            </div>

            <button
              onClick={handleLogout}
              title="Sign Out of PMS"
              className="text-velora-ivory/50 hover:text-red-400 p-1 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

