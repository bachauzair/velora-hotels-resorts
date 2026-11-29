"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Shield, Lock, ArrowRight, Sparkles, UserCheck } from "lucide-react";
import { useHotel } from "@/context/HotelContext";
import { StaffRole } from "@/types";

export default function AdminLoginPage() {
  const router = useRouter();
  const { staff, setCurrentUser } = useHotel();
  const [email, setEmail] = useState("marcus.aurel@velorahotels.com");
  const [password, setPassword] = useState("admin2026");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const match = staff.find((s) => s.email.toLowerCase() === email.toLowerCase()) || staff[1];
    setCurrentUser({
      name: match.name,
      email: match.email,
      role: match.role,
    });
    router.push("/admin");
  };

  const handleQuickRoleLogin = (member: (typeof staff)[0]) => {
    setCurrentUser({
      name: member.name,
      email: member.email,
      role: member.role,
    });
    router.push("/admin");
  };

  return (
    <div className="bg-velora-green-900 min-h-screen py-16 flex items-center justify-center p-4">
      <div className="max-w-xl w-full bg-white rounded-3xl p-8 sm:p-10 border border-velora-gold/30 shadow-2xl space-y-8">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full border border-velora-gold/40 flex items-center justify-center bg-velora-green-900 mx-auto text-velora-gold">
            <Shield className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-velora-charcoal">
            Velora Staff Operations (PMS)
          </h2>
          <p className="text-xs text-velora-muted">
            Secure administrative hotel management portal for authorized personnel.
          </p>
        </div>

        {/* 1-Click Role Switcher for Portfolio Reviewers */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-velora-charcoal uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-velora-gold" />
              1-Click Demo Staff Profiles:
            </span>
            <span className="text-emerald-700 font-medium text-[11px]">Instant Access</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {staff.slice(0, 6).map((member) => (
              <button
                key={member.id}
                type="button"
                onClick={() => handleQuickRoleLogin(member)}
                className="p-2.5 text-left rounded-xl border border-velora-border hover:border-velora-gold hover:bg-velora-gold/5 transition-all group"
              >
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-6 h-6 rounded-full overflow-hidden bg-velora-green-800 shrink-0">
                    <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-[11px] font-bold text-velora-charcoal truncate block">
                    {member.name.split(" ")[0]}
                  </span>
                </div>
                <span className="text-[10px] text-velora-gold-dark font-medium block truncate">
                  {member.role}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Standard Credentials Form */}
        <form onSubmit={handleLogin} className="space-y-4 text-xs pt-2 border-t border-velora-border">
          <div>
            <label className="block text-[11px] uppercase tracking-wider font-semibold text-velora-charcoal/80 mb-1">
              Staff Email Address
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
            <label className="block text-[11px] uppercase tracking-wider font-semibold text-velora-charcoal/80 mb-1">
              Security Passcode
            </label>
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
            className="w-full bg-velora-green hover:bg-velora-green-700 text-velora-ivory font-serif text-sm font-semibold tracking-wider uppercase py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
          >
            <span>Log In to Hotel PMS</span>
            <ArrowRight className="w-4 h-4 text-velora-gold" />
          </button>
        </form>

        <div className="text-center text-xs text-velora-muted">
          <Link href="/" className="hover:text-velora-green underline">
            &larr; Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}

