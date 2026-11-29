import React from "react";
import Link from "next/link";
import { Clock, AlertTriangle, ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Cancellation Policy | Velora Hotels & Resorts",
  description: "Official cancellation, modification, and refund terms for reservations at Velora Hotels & Resorts.",
};

export default function CancellationPolicyPage() {
  return (
    <div className="min-h-screen bg-velora-ivory">
      <section className="pt-28 pb-16 bg-velora-green-900 text-velora-ivory relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C5A46D_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <span className="text-velora-gold text-xs uppercase tracking-[0.3em] font-semibold block mb-2">
            Peace of Mind
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-light tracking-wide mb-4">
            Cancellation &amp; Refund Policy
          </h1>
          <p className="text-sm sm:text-base text-velora-ivory/70 max-w-2xl mx-auto">
            We understand that travel plans can shift. Review our transparent, guest-centric reservation modification and cancellation terms.
          </p>
        </div>
      </section>

      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 w-full space-y-12 text-velora-charcoal">
        {/* Core 48-Hour Policy Banner */}
        <div className="bg-white p-8 rounded-2xl border border-velora-gold/30 shadow-sm flex flex-col md:flex-row gap-6 items-start">
          <div className="w-14 h-14 rounded-full bg-velora-green-900/10 text-velora-green-900 flex items-center justify-center shrink-0">
            <Clock className="w-7 h-7 text-velora-gold" />
          </div>
          <div>
            <h2 className="font-serif text-2xl text-velora-green-900 mb-2">
              Standard 48-Hour Flexible Cancellation Window
            </h2>
            <p className="text-sm text-velora-charcoal/80 leading-relaxed mb-4">
              For all standard rate reservations (including Best Available Rate and Bed &amp; Breakfast rate plans), you may cancel or amend your stay free of penalty up to <strong>48 hours prior to 15:00 hotel local time</strong> on your scheduled arrival date.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 text-emerald-800 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>&gt; 48h prior: 100% full refund returned to original payment</span>
              </div>
              <div className="flex items-center gap-2 text-amber-800 bg-amber-50 p-2.5 rounded-lg border border-amber-200">
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600" />
                <span>&lt; 48h prior: 1st night room &amp; tax fee retained</span>
              </div>
            </div>
          </div>
        </div>

        {/* Breakdown by Rate Plan */}
        <div className="space-y-6">
          <h3 className="font-serif text-2xl text-velora-green-900 border-b border-velora-border pb-3">
            Policy by Rate Plan
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl border border-velora-border hover:border-velora-gold/40 transition-colors">
              <h4 className="font-serif text-lg font-medium text-velora-green-900 mb-2">
                Best Available Rate
              </h4>
              <p className="text-xs text-velora-charcoal/70 mb-4">
                Our most flexible standard plan. Cancel up to 48 hours before check-in with zero fees.
              </p>
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded">
                Free Cancellation
              </span>
            </div>

            <div className="bg-white p-6 rounded-xl border border-velora-border hover:border-velora-gold/40 transition-colors">
              <h4 className="font-serif text-lg font-medium text-velora-green-900 mb-2">
                Advance Saver (-15%)
              </h4>
              <p className="text-xs text-velora-charcoal/70 mb-4">
                Discounted promotional rates require pre-payment and are non-refundable in the event of cancellation.
              </p>
              <span className="text-[11px] font-semibold text-amber-800 bg-amber-50 px-2 py-1 rounded">
                Non-Refundable
              </span>
            </div>

            <div className="bg-white p-6 rounded-xl border border-velora-border hover:border-velora-gold/40 transition-colors">
              <h4 className="font-serif text-lg font-medium text-velora-green-900 mb-2">
                Curated Packages &amp; Villas
              </h4>
              <p className="text-xs text-velora-charcoal/70 mb-4">
                Multi-room stays and Private Villas require a 7-day cancellation notice for full deposit restitution.
              </p>
              <span className="text-[11px] font-semibold text-velora-green-800 bg-velora-gold/20 px-2 py-1 rounded">
                7-Day Villa Window
              </span>
            </div>
          </div>
        </div>

        {/* How to Cancel or Modify */}
        <div className="bg-velora-green-900 text-velora-ivory p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="font-serif text-2xl text-velora-gold">
              Need to manage an existing booking?
            </h3>
            <p className="text-xs text-velora-ivory/80 leading-relaxed">
              Use our instant self-service lookup portal to view your stay voucher, modify guest requirements, or initiate an automated refund.
            </p>
          </div>
          <Link
            href="/lookup"
            className="inline-flex items-center gap-2 bg-velora-gold hover:bg-velora-gold-hover text-velora-green-900 px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors shrink-0"
          >
            <span>Manage Reservation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Special Terms */}
        <div className="space-y-4 text-xs text-velora-charcoal/80 leading-relaxed border-t border-velora-border pt-8">
          <h4 className="font-serif text-lg text-velora-green-900">
            Additional Terms &amp; Conditions
          </h4>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>No-Shows:</strong> Failure to arrive without prior written notice will be treated as a no-show, forfeiting the total stay value.</li>
            <li><strong>Early Departures:</strong> Guests who choose to depart prior to their reserved check-out date remain responsible for the full remaining nights of their booked itinerary.</li>
            <li><strong>Severe Weather / Force Majeure:</strong> In the rare event of official flight cancellations or airport closures due to tropical weather advisories, Velora will gladly roll over deposits to future dates within 12 months with no penalty.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
