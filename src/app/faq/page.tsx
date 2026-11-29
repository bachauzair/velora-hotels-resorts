"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Search,
  HelpCircle,
  Clock,
  Sparkles,
  Utensils,
  Car,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
  category: "booking" | "stay" | "dining" | "transfers" | "amenities";
}

const FAQS: FAQItem[] = [
  {
    category: "booking",
    question: "What is the cancellation policy for Velora reservations?",
    answer:
      "All standard bookings enjoy our flexible 48-hour cancellation policy. You can cancel free of penalty up to 48 hours prior to 15:00 on your arrival date. Non-refundable Advance Saver rates and 7-day Villa bookings follow specialized terms outlined on our Cancellation Policy page.",
  },
  {
    category: "booking",
    question: "Do you require a deposit at the time of reservation?",
    answer:
      "For flexible rates, a valid credit card guarantees your reservation with no upfront charge; full room and tax settlement occurs upon arrival. For Advance Saver packages, 100% of the accommodation total is charged at booking.",
  },
  {
    category: "stay",
    question: "What are your check-in and check-out times?",
    answer:
      "Check-in begins at 15:00 (3:00 PM), and check-out is at 11:00 (11:00 AM). Guaranteed early check-in or late checkout up to 15:00 can be arranged during the reservation flow or at the Front Desk.",
  },
  {
    category: "stay",
    question: "Is there a minimum age requirement to reserve a room?",
    answer:
      "The primary registered guest must be at least 18 years of age and present valid government-issued photo identification with an matching payment card upon check-in.",
  },
  {
    category: "dining",
    question: "Do you cater to dietary restrictions and allergies?",
    answer:
      "Yes. Executive Chef Julien Vane and our culinary brigade at The Amber Room take exceptional care with plant-based, gluten-free, halal, and specific allergen requests. You can note your preferences during online booking or alert our maître d' upon arrival.",
  },
  {
    category: "dining",
    question: "Is 24-hour in-room dining available?",
    answer:
      "Yes, full gourmet in-room dining is available 24 hours a day with private butler delivery, including hot breakfasts, artisan night plates, and cellar wines.",
  },
  {
    category: "transfers",
    question: "How do I arrange luxury airport or seaport transfers?",
    answer:
      "You can add private Mercedes S-Class or luxury van transfers directly during checkout. Alternatively, contact our 24/7 concierge with your flight number at least 24 hours prior to touch-down.",
  },
  {
    category: "amenities",
    question: "Are pool and spa facilities accessible to all hotel guests?",
    answer:
      "All registered guests enjoy complimentary access to our heated Horizon Infinity Pool, oceanfront sun cabanas, modern fitness sanctuary, and hydrotherapy thermal baths.",
  },
];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory = activeCategory === "all" || faq.category === activeCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-velora-ivory">
      {/* Hero Header */}
      <section className="pt-28 pb-16 bg-velora-green-900 text-velora-ivory relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C5A46D_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 space-y-3">
          <span className="text-velora-gold text-xs uppercase tracking-[0.3em] font-semibold block">
            Guest Assistance
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-light tracking-wide">
            Frequently Asked Questions
          </h1>
          <p className="text-sm sm:text-base text-velora-ivory/70 max-w-2xl mx-auto">
            Find answers to common questions about your stay, dining, reservations, and luxury amenities.
          </p>

          {/* Search Bar */}
          <div className="max-w-md mx-auto pt-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search queries (e.g. check-in, deposit, transfers)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/10 text-velora-ivory text-xs px-4 py-3 pl-10 rounded-full border border-velora-gold/30 placeholder:text-velora-ivory/50 focus:outline-none focus:border-velora-gold focus:bg-white/20 transition-all"
              />
              <Search className="w-4 h-4 text-velora-gold absolute left-3.5 top-3.5" />
            </div>
          </div>
        </div>
      </section>

      {/* Main FAQ Content */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 w-full space-y-8">
        {/* Category Pills */}
        <div className="flex items-center justify-center flex-wrap gap-2 text-xs">
          {[
            { id: "all", label: "All Questions" },
            { id: "booking", label: "Reservations & Rates" },
            { id: "stay", label: "Check-In & Stay" },
            { id: "dining", label: "Dining & Menus" },
            { id: "transfers", label: "Transfers & Travel" },
            { id: "amenities", label: "Spa & Facilities" },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full border transition-all ${
                activeCategory === cat.id
                  ? "bg-velora-green-900 text-velora-gold border-velora-gold font-medium shadow-sm"
                  : "bg-white text-velora-charcoal/80 border-velora-border hover:border-velora-gold/40"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-velora-border">
              <HelpCircle className="w-8 h-8 text-velora-gold mx-auto mb-2 opacity-60" />
              <p className="font-serif text-lg text-velora-green-900">No matching questions found</p>
              <p className="text-xs text-velora-charcoal/60 mt-1">
                Try searching a different term or contact our 24/7 concierge directly.
              </p>
            </div>
          ) : (
            filteredFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl border border-velora-border overflow-hidden transition-all shadow-sm hover:border-velora-gold/40"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 font-serif text-base text-velora-green-900 focus:outline-none"
                  >
                    <span className="font-medium">{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-velora-gold shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs text-velora-charcoal/80 leading-relaxed border-t border-velora-border/40">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Concierge Help Callout */}
        <div className="bg-velora-green-900 text-velora-ivory p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="font-serif text-2xl text-velora-gold">Still have questions?</h3>
            <p className="text-xs text-velora-ivory/80 max-w-lg leading-relaxed">
              Our 24-hour guest relations team and concierge desk are at your service for bespoke itinerary planning, private dining, or customized arrival arrangements.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-velora-gold hover:bg-velora-gold-hover text-velora-green-900 px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors shrink-0"
          >
            <span>Contact Concierge</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

