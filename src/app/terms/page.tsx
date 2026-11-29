import React from "react";
import Link from "next/link";
import { Sparkles, Clock, DollarSign, Ban } from "lucide-react";

export const metadata = {
  title: "Terms & Conditions | Velora Hotels & Resorts",
  description: "Terms of service, guest policies, payment conditions, and stay regulations for Velora Hotels & Resorts.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-velora-ivory">
      <section className="pt-28 pb-16 bg-velora-green-900 text-velora-ivory relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C5A46D_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <span className="text-velora-gold text-xs uppercase tracking-[0.3em] font-semibold block mb-2">
            Hospitality Guidelines
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-light tracking-wide mb-4">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm sm:text-base text-velora-ivory/70 max-w-2xl mx-auto">
            These terms govern all reservations, on-site services, and guest conduct at Velora Hotels &amp; Resorts.
          </p>
        </div>
      </section>

      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 w-full space-y-10 text-velora-charcoal">
        {/* Notice of Fictional Demo Content */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-amber-900 text-xs flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong className="block font-medium">Demonstration Notice:</strong>
            Velora Hotels &amp; Resorts is a concept brand created by Bemrix Digital for portfolio and software architecture demonstration purposes. All reservations, rates, and policies are illustrative.
          </div>
        </div>

        {/* Section 1: Check-in & Check-out */}
        <div className="bg-white p-8 rounded-2xl border border-velora-border space-y-4">
          <div className="flex items-center gap-3 text-velora-green-900">
            <Clock className="w-6 h-6 text-velora-gold" />
            <h2 className="font-serif text-2xl">1. Check-In &amp; Check-Out Hours</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-velora-charcoal/80 pt-2">
            <div className="p-4 bg-velora-ivory/50 rounded-xl border border-velora-border">
              <span className="text-velora-gold uppercase tracking-wider font-semibold block mb-1">Standard Arrival</span>
              <p className="text-base font-serif text-velora-green-900 mb-1">15:00 (3:00 PM)</p>
              <p>Early check-in is subject to room availability upon arrival or guaranteed via early check-in add-on.</p>
            </div>
            <div className="p-4 bg-velora-ivory/50 rounded-xl border border-velora-border">
              <span className="text-velora-gold uppercase tracking-wider font-semibold block mb-1">Standard Departure</span>
              <p className="text-base font-serif text-velora-green-900 mb-1">11:00 (11:00 AM)</p>
              <p>Late check-out up to 15:00 can be pre-arranged with the Front Desk at a surcharge of $75.</p>
            </div>
          </div>
        </div>

        {/* Section 2: Guarantee, Rates & Taxes */}
        <div className="bg-white p-8 rounded-2xl border border-velora-border space-y-4">
          <div className="flex items-center gap-3 text-velora-green-900">
            <DollarSign className="w-6 h-6 text-velora-gold" />
            <h2 className="font-serif text-2xl">2. Rates, Taxes &amp; Security Deposits</h2>
          </div>
          <p className="text-xs text-velora-charcoal/80 leading-relaxed">
            All quoted room rates are in US Dollars ($ USD) per room, per night, based on single or double occupancy. Stays are subject to a standard 12% luxury occupancy tax.
          </p>
          <ul className="list-disc pl-5 text-xs text-velora-charcoal/80 space-y-1.5 leading-relaxed">
            <li>A valid credit card and government-issued photo identification must be presented by the registered guest at check-in.</li>
            <li>A pre-authorization of $150 per night is held for incidental expenses (dining, minibar, wellness charges) and released upon checkout.</li>
            <li>Guests must be at least 18 years of age to register and hold a reservation.</li>
          </ul>
        </div>

        {/* Section 3: Room Policies */}
        <div className="bg-white p-8 rounded-2xl border border-velora-border space-y-4">
          <div className="flex items-center gap-3 text-velora-green-900">
            <Ban className="w-6 h-6 text-velora-gold" />
            <h2 className="font-serif text-2xl">3. Smoking, Quiet Hours &amp; Pet Guidelines</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-velora-charcoal/80 pt-2">
            <div className="p-4 bg-velora-ivory/50 rounded-xl border border-velora-border space-y-1">
              <strong className="text-velora-green-900 block font-serif text-sm">100% Smoke-Free</strong>
              <p>All interior suites, balconies, and indoor dining venues are non-smoking. A $350 deep-cleaning fee applies to violations.</p>
            </div>
            <div className="p-4 bg-velora-ivory/50 rounded-xl border border-velora-border space-y-1">
              <strong className="text-velora-green-900 block font-serif text-sm">Tranquil Quiet Hours</strong>
              <p>In accordance with our boutique ethos, quiet hours are observed property-wide from 22:00 to 07:00 daily.</p>
            </div>
            <div className="p-4 bg-velora-ivory/50 rounded-xl border border-velora-border space-y-1">
              <strong className="text-velora-green-900 block font-serif text-sm">Pet Policy</strong>
              <p>Well-mannered companion dogs under 25 lbs are warmly welcomed in designated garden suites with a $50/night fee.</p>
            </div>
          </div>
        </div>

        {/* Section 4: Cancellation */}
        <div className="bg-white p-8 rounded-2xl border border-velora-border space-y-3">
          <h2 className="font-serif text-2xl text-velora-green-900">4. Reservation Amendments &amp; Cancellations</h2>
          <p className="text-xs text-velora-charcoal/80 leading-relaxed">
            Please consult our dedicated <Link href="/cancellation-policy" className="text-velora-gold font-medium underline">Cancellation Policy</Link> for detailed terms concerning 48-hour flexible notice, non-refundable rates, and multi-room private villa contracts.
          </p>
        </div>
      </section>
    </div>
  );
}
