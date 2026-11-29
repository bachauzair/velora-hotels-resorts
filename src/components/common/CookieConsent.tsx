"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ShieldCheck, Cookie, X, Sparkles } from "lucide-react";

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [marketingEnabled, setMarketingEnabled] = useState(false);

  useEffect(() => {
    // Check if user already consented
    const consent = localStorage.getItem("velora_cookie_consent");
    if (!consent) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem(
      "velora_cookie_consent",
      JSON.stringify({ essential: true, analytics: true, marketing: true, date: new Date().toISOString() })
    );
    setIsVisible(false);
  };

  const handleAcceptEssential = () => {
    localStorage.setItem(
      "velora_cookie_consent",
      JSON.stringify({ essential: true, analytics: false, marketing: false, date: new Date().toISOString() })
    );
    setIsVisible(false);
  };

  const handleSaveCustom = () => {
    localStorage.setItem(
      "velora_cookie_consent",
      JSON.stringify({ essential: true, analytics: analyticsEnabled, marketing: marketingEnabled, date: new Date().toISOString() })
    );
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-8 md:max-w-xl z-50 animate-in slide-in-from-bottom-6 duration-300">
      <div className="bg-velora-green-900/95 backdrop-blur-md text-velora-ivory p-6 rounded-2xl border border-velora-gold/30 shadow-2xl space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-velora-green-800 border border-velora-gold/30 flex items-center justify-center text-velora-gold shrink-0">
              <Cookie className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-serif text-sm font-semibold tracking-wide text-velora-gold">
                Guest Privacy &amp; Cookie Preferences
              </h4>
              <span className="text-[10px] text-velora-ivory/60 uppercase tracking-widest block">
                Velora Hotels &amp; Resorts
              </span>
            </div>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            aria-label="Close cookie consent banner"
            className="text-velora-ivory/50 hover:text-velora-ivory transition-colors p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-velora-ivory/80 leading-relaxed font-light">
          We use cookies to personalize your booking experience, remember your hospitality preferences, and analyze website traffic to deliver uncompromised luxury standards.
        </p>

        {showPreferences && (
          <div className="bg-velora-green-800/80 p-3.5 rounded-xl border border-velora-gold/20 space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-semibold block text-velora-ivory">Essential Operational Cookies</span>
                <span className="text-[10px] text-velora-ivory/60">Required for room availability engine and secure guest logins.</span>
              </div>
              <span className="text-[10px] uppercase font-bold text-velora-gold bg-velora-green-900 px-2 py-0.5 rounded">
                Always Active
              </span>
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-white/5">
              <div>
                <span className="font-semibold block text-velora-ivory">Performance &amp; Analytics</span>
                <span className="text-[10px] text-velora-ivory/60">Helps us optimize suite reservation loading and navigation speed.</span>
              </div>
              <input
                type="checkbox"
                checked={analyticsEnabled}
                onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                className="accent-velora-gold w-4 h-4 rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-white/5">
              <div>
                <span className="font-semibold block text-velora-ivory">Personalized Privilege Offers</span>
                <span className="text-[10px] text-velora-ivory/60">Displays tailored seasonal packages and sommelier tasting previews.</span>
              </div>
              <input
                type="checkbox"
                checked={marketingEnabled}
                onChange={(e) => setMarketingEnabled(e.target.checked)}
                className="accent-velora-gold w-4 h-4 rounded cursor-pointer"
              />
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-white/10 text-xs">
          <button
            onClick={() => setShowPreferences(!showPreferences)}
            className="text-[11px] text-velora-gold hover:underline underline-offset-2 font-medium"
          >
            {showPreferences ? "Hide Preferences" : "Customize Settings"}
          </button>

          <div className="flex items-center gap-2 ml-auto">
            {showPreferences ? (
              <button
                onClick={handleSaveCustom}
                className="px-3.5 py-2 bg-velora-gold hover:bg-velora-gold-hover text-velora-green-900 font-semibold rounded-lg text-xs transition-colors"
              >
                Save My Preferences
              </button>
            ) : (
              <>
                <button
                  onClick={handleAcceptEssential}
                  className="px-3 py-2 bg-velora-green-800 hover:bg-velora-green-700 text-velora-ivory font-medium rounded-lg text-xs transition-colors border border-velora-gold/20"
                >
                  Essential Only
                </button>
                <button
                  onClick={handleAcceptAll}
                  className="px-4 py-2 bg-velora-gold hover:bg-velora-gold-hover text-velora-green-900 font-semibold rounded-lg text-xs transition-colors shadow-gold"
                >
                  Accept All
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

