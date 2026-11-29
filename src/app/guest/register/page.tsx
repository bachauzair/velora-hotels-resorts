"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Lock, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { useHotel } from "@/context/HotelContext";

export default function GuestRegisterPage() {
  const router = useRouter();
  const { setCurrentUser } = useHotel();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentUser({
      name: `${firstName} ${lastName}`.trim() || "Guest",
      email: email,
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
            Join Velora Privilege
          </h2>
          <p className="text-xs text-velora-muted">
            Enjoy member rates, complimentary room upgrades when available, and express digital check-in.
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-velora-charcoal/80 mb-1">
                First Name *
              </label>
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Eleanor"
                className="w-full bg-velora-ivory/60 px-3 py-2 rounded-lg border border-velora-border focus:bg-white focus:outline-none focus:border-velora-green"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-velora-charcoal/80 mb-1">
                Last Name *
              </label>
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Vance"
                className="w-full bg-velora-ivory/60 px-3 py-2 rounded-lg border border-velora-border focus:bg-white focus:outline-none focus:border-velora-green"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider font-semibold text-velora-charcoal/80 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="eleanor@example.com"
              className="w-full bg-velora-ivory/60 px-3 py-2 rounded-lg border border-velora-border focus:bg-white focus:outline-none focus:border-velora-green"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider font-semibold text-velora-charcoal/80 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 (555) 000-0000"
              className="w-full bg-velora-ivory/60 px-3 py-2 rounded-lg border border-velora-border focus:bg-white focus:outline-none focus:border-velora-green"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider font-semibold text-velora-charcoal/80 mb-1">
              Create Password *
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-velora-ivory/60 px-3 py-2 rounded-lg border border-velora-border focus:bg-white focus:outline-none focus:border-velora-green"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-velora-gold hover:bg-velora-gold-hover text-velora-green-900 font-serif text-sm font-semibold tracking-wider uppercase py-3 rounded-xl transition-all shadow-gold flex items-center justify-center gap-2 mt-2"
          >
            <span>Register Guest Account</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-2 text-center text-xs text-velora-muted">
          Already a member?{" "}
          <Link href="/guest/login" className="text-velora-green font-semibold hover:underline">
            Sign In here
          </Link>
        </div>
      </div>
    </div>
  );
}

