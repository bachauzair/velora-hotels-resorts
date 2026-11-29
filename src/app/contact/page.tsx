"use client";

import React, { useState } from "react";
import { Sparkles, Phone, Mail, MapPin, MessageSquare, Clock, Send, CheckCircle2, ShieldAlert } from "lucide-react";
import { useHotel } from "@/context/HotelContext";

export default function ContactPage() {
  const { settings } = useHotel();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Reservation Inquiry",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-velora-ivory min-h-screen py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-velora-gold uppercase tracking-[0.25em] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Concierge Desk</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-velora-charcoal">
            Connect with Our Hospitality Team
          </h1>
          <p className="text-xs sm:text-sm text-velora-muted leading-relaxed font-light">
            Whether inquiring about a bespoke celebration, dietary requirements, or private chauffeur arrangements, our team is at your disposal 24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct details & WhatsApp */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-velora-green-900 text-velora-ivory p-8 rounded-3xl border border-velora-gold/30 shadow-luxury space-y-6">
              <h3 className="font-serif text-2xl font-semibold text-velora-gold">
                Velora Front Desk &amp; Concierge
              </h3>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-velora-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="text-velora-ivory/60 block uppercase text-[10px] tracking-wider">
                      Direct Reservations &amp; Inquiries
                    </span>
                    <a href={`tel:${settings.phone}`} className="font-medium text-white hover:text-velora-gold">
                      {settings.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-velora-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="text-velora-ivory/60 block uppercase text-[10px] tracking-wider">
                      Concierge Email
                    </span>
                    <a href={`mailto:${settings.email}`} className="font-medium text-white hover:text-velora-gold">
                      {settings.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-velora-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="text-velora-ivory/60 block uppercase text-[10px] tracking-wider">
                      Estate Address
                    </span>
                    <span className="font-medium text-white">
                      {settings.address}, {settings.city}, {settings.country}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-velora-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="text-velora-ivory/60 block uppercase text-[10px] tracking-wider">
                      Reception Desk Hours
                    </span>
                    <span className="font-medium text-white">
                      24 Hours Daily • Multilingual Concierge
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Callout */}
              <div className="pt-4 border-t border-velora-gold/20">
                <a
                  href="https://wa.me/18008356721"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold tracking-wider uppercase py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat with Concierge via WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-amber-900 text-xs flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold block">Demonstration Showcase</span>
                <span>All telephone numbers and email addresses are for portfolio demo purposes.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-velora-border shadow-sm">
              <h3 className="font-serif text-2xl font-semibold text-velora-charcoal mb-6">
                Send a Message to the Concierge
              </h3>

              {submitted ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-2">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-serif text-xl font-bold text-velora-charcoal">
                    Thank You, {formData.name}
                  </h4>
                  <p className="text-xs text-velora-muted max-w-md mx-auto">
                    Your inquiry has been received by our Front Desk reception. A concierge host will review your request and reply shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", phone: "", subject: "Reservation Inquiry", message: "" });
                    }}
                    className="mt-4 text-xs text-velora-green font-semibold underline"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-semibold text-velora-charcoal/80 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="E.g. Lord Alexander Vance"
                        className="w-full bg-velora-ivory/60 px-3.5 py-2.5 rounded-lg border border-velora-border focus:bg-white focus:outline-none focus:border-velora-green"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-semibold text-velora-charcoal/80 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alexander@example.com"
                        className="w-full bg-velora-ivory/60 px-3.5 py-2.5 rounded-lg border border-velora-border focus:bg-white focus:outline-none focus:border-velora-green"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-semibold text-velora-charcoal/80 mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 (555) 000-0000"
                        className="w-full bg-velora-ivory/60 px-3.5 py-2.5 rounded-lg border border-velora-border focus:bg-white focus:outline-none focus:border-velora-green"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-semibold text-velora-charcoal/80 mb-1">
                        Inquiry Topic
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full bg-velora-ivory/60 px-3.5 py-2.5 rounded-lg border border-velora-border focus:bg-white focus:outline-none focus:border-velora-green"
                      >
                        <option value="Reservation Inquiry">Room Reservation Inquiry</option>
                        <option value="Dining Reservation">The Amber Room Dining</option>
                        <option value="Spa & Wellness">Spa &amp; Wellness Treatments</option>
                        <option value="Private Event">Wedding &amp; Private Celebrations</option>
                        <option value="Transport & Chauffeur">Airport Chauffeur Transfer</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-velora-charcoal/80 mb-1">
                      Message / Inquiry Details *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please share any preferred dates, suite preferences, or special requests..."
                      className="w-full bg-velora-ivory/60 p-3.5 rounded-lg border border-velora-border focus:bg-white focus:outline-none focus:border-velora-green"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-velora-green hover:bg-velora-green-700 text-velora-ivory font-serif text-sm font-semibold tracking-wider uppercase py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <span>Send Message to Concierge</span>
                    <Send className="w-3.5 h-3.5 text-velora-gold" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

