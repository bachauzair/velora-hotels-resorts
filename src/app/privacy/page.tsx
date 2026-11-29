import React from "react";
import { Lock, Eye, Globe } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | Velora Hotels & Resorts",
  description: "Privacy commitments, data retention, GDPR compliance, and guest record handling at Velora Hotels & Resorts.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-velora-ivory">
      <section className="pt-28 pb-16 bg-velora-green-900 text-velora-ivory relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C5A46D_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <span className="text-velora-gold text-xs uppercase tracking-[0.3em] font-semibold block mb-2">
            Discretion &amp; Trust
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-light tracking-wide mb-4">
            Guest Privacy Policy
          </h1>
          <p className="text-sm sm:text-base text-velora-ivory/70 max-w-2xl mx-auto">
            Your personal information, dietary preferences, and travel schedules are handled with the highest standard of international data confidentiality.
          </p>
        </div>
      </section>

      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 w-full space-y-10 text-velora-charcoal">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-velora-border text-center space-y-2">
            <div className="w-12 h-12 mx-auto rounded-full bg-velora-green-900/10 text-velora-green-900 flex items-center justify-center">
              <Lock className="w-6 h-6 text-velora-gold" />
            </div>
            <h3 className="font-serif text-lg font-medium text-velora-green-900">Encrypted Transactions</h3>
            <p className="text-xs text-velora-charcoal/70">Payment tokens and cardholder data are processed via PCI-DSS Level 1 tokenized rails.</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-velora-border text-center space-y-2">
            <div className="w-12 h-12 mx-auto rounded-full bg-velora-green-900/10 text-velora-green-900 flex items-center justify-center">
              <Eye className="w-6 h-6 text-velora-gold" />
            </div>
            <h3 className="font-serif text-lg font-medium text-velora-green-900">No Third-Party Brokers</h3>
            <p className="text-xs text-velora-charcoal/70">We never monetize, sell, or disclose your booking history or profile to advertising networks.</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-velora-border text-center space-y-2">
            <div className="w-12 h-12 mx-auto rounded-full bg-velora-green-900/10 text-velora-green-900 flex items-center justify-center">
              <Globe className="w-6 h-6 text-velora-gold" />
            </div>
            <h3 className="font-serif text-lg font-medium text-velora-green-900">GDPR &amp; CCPA Compliant</h3>
            <p className="text-xs text-velora-charcoal/70">Exercise your right of access, portability, or complete profile erasure at any time.</p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-velora-border space-y-6 text-xs text-velora-charcoal/80 leading-relaxed">
          <div>
            <h3 className="font-serif text-xl text-velora-green-900 mb-2">1. Data Collected Upon Reservation</h3>
            <p>
              When initiating an online reservation, we capture primary contact parameters (full name, email address, mobile contact number), stay parameters (dates of stay, room category, arrival time), and optional hospitality notes (dietary restrictions, anniversary milestones).
            </p>
          </div>

          <div>
            <h3 className="font-serif text-xl text-velora-green-900 mb-2">2. Digital Cookie Usage</h3>
            <p>
              Our website uses strictly necessary functional cookies to preserve active room searches, remember your preferred currency, and maintain authorized session tokens when signed into the Guest Privilege Portal. Analytics cookies are optional and managed via the on-screen cookie preferences prompt.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-xl text-velora-green-900 mb-2">3. Data Retention</h3>
            <p>
              Reservation records are retained in compliance with regional hotel tax auditing statutory periods (typically 7 fiscal years). Folio incidentals and credit authorizations are purged 30 days post-departure.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-xl text-velora-green-900 mb-2">4. Contacting the Privacy Officer</h3>
            <p>
              For inquiries or data deletion requests, contact our Data Protection Concierge at <span className="font-medium text-velora-green-900">privacy@velora-resorts.example.com</span>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
