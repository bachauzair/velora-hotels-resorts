"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Lock, ArrowRight, Sparkles, ShieldCheck, Check } from "lucide-react";
import { useHotel } from "@/context/HotelContext";

export default function GuestLoginPage() {
  const router = useRouter();
  const { setCurrentUser } = useHotel();
  const [email, setEmail] = useState("alexander.sterling@example.com");
  const [password, setPassword] = useState("password123");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentUser({
      name: "Alexander Sterling",
      email: email,
      role: "guest",
    });
    router.push("/guest/dashboard");
  };

  const handleQuickDemoGuest = () => {
    setEmail("alexander.sterling@example.com");
    setPassword("password123");
    setCurrentUser({
      name: "Alexander Sterling",
      email: "alexander.sterling@example.com",
      role: "guest",
    });
    router.push("/guest/dashboard");
  };

  return (
    <div className="bg-velora-ivory min-h-screen py-20 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 border border-velora-border shadow-luxury space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full border border-velora-gold/40 flex items-center justify-center bg-velora-green-900 mx-auto">
            <span className="font-serif text-velora-gold text-2xl font-bold italic">V</span>
          </div>
          <h2 className="font-serif text-2xl font-semibold text-velora-charcoal">
            Velora Privilege Portal
          </h2>
          <p className="text-xs text-velora-muted">
            Access your reservations, curated itineraries, and exclusive benefits.
          </p>
        </div>

        {/* 1-Click Quick Demo Sign In Box */}
        <div className="p-3.5 bg-velora-gold/10 border border-velora-gold/30 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-[11px] text-velora-green font-semibold">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-velora-gold" /> Demo Guest Account
            </span>
            <span className="text-emerald-700">Ready to test</span>
          </div>
          <p className="text-[11px] text-velora-charcoal/70">
            Sign in as Alexander Sterling (VIP Guest with confirmed active stays).
          </p>
          <button
            type="button"
            onClick={handleQuickDemoGuest}
            className="w-full bg-velora-green hover:bg-velora-green-700 text-velora-ivory text-xs font-semibold py-2 rounded-lg transition-colors flex items-center justify-center gap-1.5"
          >
            <span>1-Click Sign In as Guest</span>
            <ArrowRight className="w-3 h-3 text-velora-gold" />
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-4 text-xs">
          <div>
            <label className="block text-[11px] uppercase tracking-wider font-semibold text-velora-charcoal/80 mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-velora-ivory/60 px-3.5 py-2.5 rounded-lg border border-velora-border focus:bg-white focus:outline-none focus:border-velora-green"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] uppercase tracking-wider font-semibold text-velora-charcoal/80">
                Password
              </label>
              <a href="#forgot" className="text-[11px] text-velora-green hover:underline">
                Forgot password?
              </a>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-velora-ivory/60 px-3.5 py-2.5 rounded-lg border border-velora-border focus:bg-white focus:outline-none focus:border-velora-green"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-velora-gold hover:bg-velora-gold-hover text-velora-green-900 font-serif text-sm font-semibold tracking-wider uppercase py-3 rounded-xl transition-all shadow-gold flex items-center justify-center gap-2 mt-2"
          >
            <span>Sign In to Guest Portal</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-2 text-center text-xs text-velora-muted space-y-2">
          <p>
            Don&apos;t have a guest account?{" "}
            <Link href="/guest/register" className="text-velora-green font-semibold hover:underline">
              Create an account
            </Link>
          </p>
          <p>
            Looking for staff access?{" "}
            <Link href="/admin/login" className="text-velora-gold-dark font-medium hover:underline">
              Hotel Staff PMS Login &rarr;
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

