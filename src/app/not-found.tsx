"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Home, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-velora-ivory min-h-[70vh] flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-16 h-16 rounded-full border border-velora-gold/40 flex items-center justify-center bg-velora-green-900 mx-auto text-velora-gold">
          <span className="font-serif text-3xl font-bold italic">404</span>
        </div>

        <div className="space-y-2">
          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-velora-charcoal">
            Page Not Found
          </h1>
          <p className="text-xs text-velora-muted leading-relaxed font-light">
            The private residence or page you are seeking seems to be resting or has moved to a new coastal location.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3">
          <Link
            href="/"
            className="bg-velora-green hover:bg-velora-green-700 text-velora-ivory text-xs font-serif font-semibold tracking-wider uppercase px-6 py-3 rounded-lg shadow-sm flex items-center gap-2"
          >
            <Home className="w-4 h-4 text-velora-gold" />
            <span>Return to Sanctuary</span>
          </Link>
          <Link
            href="/rooms"
            className="bg-white hover:bg-velora-ivory text-velora-charcoal border border-velora-border text-xs font-serif font-semibold tracking-wider uppercase px-6 py-3 rounded-lg transition-colors"
          >
            <span>Explore Rooms</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

