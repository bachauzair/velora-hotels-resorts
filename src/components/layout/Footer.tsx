"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  Instagram,
  Facebook,
  Linkedin,
  Clock,
  Shield,
  Sparkles,
} from "lucide-react";
import { useHotel } from "@/context/HotelContext";

export function Footer() {
  const pathname = usePathname();
  const { settings } = useHotel();
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes("@")) return;
    setSubscribed(true);
    setNewsletterEmail("");
  };

  const isAdminRoute = pathname?.startsWith("/admin");
  if (isAdminRoute) return null;

  return (
    <footer className="bg-velora-green-900 text-velora-ivory/80 pt-16 pb-10 border-t border-velora-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-white/10">
          {/* Column 1: Brand & Identity */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full border border-velora-gold/40 flex items-center justify-center bg-velora-green-800">
                <span className="font-serif text-velora-gold text-xl font-bold italic">V</span>
              </div>
              <div>
                <span className="font-serif text-velora-ivory text-xl tracking-[0.2em] font-medium uppercase block">
                  VELORA
                </span>
                <span className="text-[9px] uppercase tracking-[0.3em] text-velora-gold block">
                  Hotels &amp; Resorts
                </span>
              </div>
            </Link>

            <p className="font-serif italic text-velora-gold text-base">
              &ldquo;{settings.tagline}&rdquo;
            </p>

            <p className="text-xs text-velora-ivory/70 leading-relaxed max-w-sm">
              Nestled along pristine shores and botanical gardens, Velora Hotels &amp; Resorts delivers curated tranquil luxury, Michelin-inspired dining, and transformative wellness journeys.
            </p>

            <div className="pt-2 flex items-center space-x-3 text-velora-gold/80">
              <span className="text-xs uppercase tracking-wider text-velora-ivory/60">Follow Us:</span>
              <a href="#instagram" aria-label="Velora Instagram" className="hover:text-velora-gold transition-colors p-1.5 rounded-full hover:bg-velora-green-800">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#facebook" aria-label="Velora Facebook" className="hover:text-velora-gold transition-colors p-1.5 rounded-full hover:bg-velora-green-800">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#linkedin" aria-label="Velora LinkedIn" className="hover:text-velora-gold transition-colors p-1.5 rounded-full hover:bg-velora-green-800">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm tracking-widest uppercase text-velora-gold font-semibold">
              The Property
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/rooms" className="hover:text-velora-gold transition-colors">
                  Rooms &amp; Suites
                </Link>
              </li>
              <li>
                <Link href="/experiences" className="hover:text-velora-gold transition-colors">
                  Spa &amp; Wellness
                </Link>
              </li>
              <li>
                <Link href="/dining" className="hover:text-velora-gold transition-colors">
                  The Amber Room Dining
                </Link>
              </li>
              <li>
                <Link href="/offers" className="hover:text-velora-gold transition-colors">
                  Curated Packages
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-velora-gold transition-colors">
                  Visual Gallery
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-velora-gold transition-colors">
                  Our Heritage
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Guest Concierge */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm tracking-widest uppercase text-velora-gold font-semibold">
              Guest Services
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/lookup" className="hover:text-velora-gold transition-colors">
                  Manage My Reservation
                </Link>
              </li>
              <li>
                <Link href="/guest/login" className="hover:text-velora-gold transition-colors">
                  Guest Portal Login
                </Link>
              </li>
              <li>
                <Link href="/guest/register" className="hover:text-velora-gold transition-colors">
                  Join Privilege Club
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-velora-gold transition-colors">
                  Concierge Desk &amp; Map
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-velora-gold/90 hover:underline flex items-center gap-1">
                  <Shield className="w-3 h-3" /> Staff PMS Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Contact */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm tracking-widest uppercase text-velora-gold font-semibold">
              Privilege Newsletter
            </h4>
            <p className="text-xs text-velora-ivory/70 leading-relaxed">
              Subscribe to receive private invitations, seasonal rate releases, and culinary previews.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/40 p-2.5 rounded border border-emerald-800/40">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Thank you. Welcome to Velora Privilege.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full bg-velora-green-800/90 text-velora-ivory text-xs px-3 py-2.5 rounded border border-velora-gold/30 focus:outline-none focus:border-velora-gold placeholder:text-velora-ivory/40"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="absolute right-1 top-1 bottom-1 px-3 bg-velora-gold hover:bg-velora-gold-hover text-velora-green-900 rounded flex items-center justify-center transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}

            <div className="pt-2 text-[11px] text-velora-ivory/60 space-y-1">
              <div className="flex items-center gap-1.5">
                <Phone className="w-3 h-3 text-velora-gold" />
                <span>{settings.phone}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-3 h-3 text-velora-gold" />
                <span>{settings.email}</span>
              </div>
              <div className="flex items-start gap-1.5">
                <MapPin className="w-3 h-3 text-velora-gold shrink-0 mt-0.5" />
                <span>{settings.address}, {settings.city}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Demo Notice */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-velora-ivory/50 gap-4">
          <div>
            &copy; {new Date().getFullYear()} Velora Hotels &amp; Resorts. All Rights Reserved. Fictional luxury hospitality showcase created by{" "}
            <span className="text-velora-gold font-medium">Bemrix Digital</span>.
          </div>

          <div className="flex items-center space-x-6">
            <span className="text-velora-gold/70 inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-velora-gold" />
              Demo Portfolio Solution
            </span>
            <Link href="/faq" className="hover:text-velora-gold transition-colors">
              FAQ
            </Link>
            <Link href="/privacy" className="hover:text-velora-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-velora-gold transition-colors">
              Terms of Service
            </Link>
            <Link href="/cancellation-policy" className="hover:text-velora-gold transition-colors">
              Cancellation Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

