"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  CalendarCheck,
  User,
  Shield,
  Phone,
  Compass,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useHotel } from "@/context/HotelContext";

export function Navbar() {
  const pathname = usePathname();
  const { currentUser, setCurrentUser } = useHotel();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Rooms & Suites", href: "/rooms" },
    { name: "Experiences", href: "/experiences" },
    { name: "Dining", href: "/dining" },
    { name: "Special Offers", href: "/offers" },
    { name: "Gallery", href: "/gallery" },
    { name: "Resort Map", href: "/resort-map" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const isAdminRoute = pathname?.startsWith("/admin");

  // Don't show public navbar if inside admin dashboard
  if (isAdminRoute) return null;

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-velora-green-900/95 backdrop-blur-md shadow-luxury py-3 border-b border-velora-gold/20"
          : "bg-velora-green-900 py-4 border-b border-velora-gold/15"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border border-velora-gold/40 flex items-center justify-center bg-velora-green-800 group-hover:border-velora-gold transition-colors">
            <span className="font-serif text-velora-gold text-xl font-bold italic">V</span>
          </div>
          <div>
            <div className="font-serif text-velora-ivory text-xl tracking-[0.2em] font-medium uppercase group-hover:text-velora-gold transition-colors">
              VELORA
            </div>
            <div className="text-[9px] uppercase tracking-[0.3em] text-velora-gold font-light">
              Hotels &amp; Resorts
            </div>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-7">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-xs uppercase tracking-widest transition-all duration-200 hover:text-velora-gold py-1 relative ${
                  isActive
                    ? "text-velora-gold font-medium after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-velora-gold"
                    : "text-velora-ivory/80"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA / Action Area */}
        <div className="hidden md:flex items-center space-x-4">
          {/* Reservation Lookup */}
          <Link
            href="/lookup"
            className="text-xs text-velora-ivory/80 hover:text-velora-gold flex items-center gap-1.5 transition-colors py-1.5 px-2.5 rounded hover:bg-velora-green-800"
            title="Find My Booking"
          >
            <CalendarCheck className="w-3.5 h-3.5 text-velora-gold" />
            <span className="tracking-wide">My Booking</span>
          </Link>

          {/* Guest Portal / Login */}
          {currentUser ? (
            <Link
              href={currentUser.role === "guest" ? "/guest/dashboard" : "/admin"}
              className="text-xs text-velora-gold flex items-center gap-1.5 bg-velora-green-800/80 px-3 py-1.5 rounded border border-velora-gold/30 hover:bg-velora-green-700 transition-colors"
            >
              <User className="w-3.5 h-3.5" />
              <span>{currentUser.name}</span>
            </Link>
          ) : (
            <Link
              href="/guest/login"
              className="text-xs text-velora-ivory/80 hover:text-velora-gold flex items-center gap-1.5 transition-colors py-1.5 px-2.5 rounded hover:bg-velora-green-800"
            >
              <User className="w-3.5 h-3.5 text-velora-gold/80" />
              <span className="tracking-wide">Sign In</span>
            </Link>
          )}

          {/* Admin / HMS quick portal shortcut */}
          <Link
            href="/admin"
            className="text-[11px] text-velora-ivory/60 hover:text-velora-gold flex items-center gap-1 transition-colors px-2 py-1 rounded border border-velora-ivory/20 hover:border-velora-gold"
            title="Hotel Operations Management System"
          >
            <Shield className="w-3 h-3 text-velora-gold" />
            <span>Staff PMS</span>
          </Link>

          {/* Primary CTA Book Stay */}
          <Link
            href="/rooms"
            className="bg-velora-gold hover:bg-velora-gold-hover text-velora-green-900 text-xs font-semibold uppercase tracking-widest px-5 py-2.5 rounded shadow-gold transition-all duration-200 transform hover:-translate-y-0.5 flex items-center gap-1.5"
          >
            <span>Book Your Stay</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center gap-3">
          <Link
            href="/rooms"
            className="bg-velora-gold text-velora-green-900 text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded"
          >
            Book
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-velora-ivory hover:text-velora-gold p-1"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-velora-green-900 border-b border-velora-gold/20 px-6 py-6 animate-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm uppercase tracking-widest py-1 border-b border-white/5 ${
                  pathname === link.href ? "text-velora-gold font-medium" : "text-velora-ivory/80"
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-4 flex flex-col gap-3">
              <Link
                href="/lookup"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 text-xs uppercase tracking-wider text-velora-ivory/90 py-2 border border-velora-gold/30 rounded px-3"
              >
                <CalendarCheck className="w-4 h-4 text-velora-gold" />
                Find My Booking
              </Link>
              <Link
                href="/guest/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 text-xs uppercase tracking-wider text-velora-ivory/90 py-2 border border-velora-gold/30 rounded px-3"
              >
                <User className="w-4 h-4 text-velora-gold" />
                Guest Account Login
              </Link>
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 text-xs uppercase tracking-wider text-velora-gold py-2 bg-velora-green-800 rounded px-3"
              >
                <Shield className="w-4 h-4 text-velora-gold" />
                Hotel Staff Management (PMS)
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

