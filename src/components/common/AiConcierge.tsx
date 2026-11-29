"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Sparkles,
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  ArrowRight,
  Clock,
  Compass,
  Utensils,
  Wine,
  CalendarCheck,
} from "lucide-react";
import { useHotel } from "@/context/HotelContext";

interface Message {
  id: string;
  sender: "aura" | "guest";
  text: string;
  time: string;
  action?: {
    label: string;
    href: string;
  };
}

export function AiConcierge() {
  const { roomTypes, formatPrice } = useHotel();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "aura",
      text: "Warm greetings. I am Aura, your dedicated Velora Virtual Concierge. How may I orchestrate your perfect stay today?",
      time: "Just now",
    },
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const quickPrompts = [
    { label: "Best Romantic Suite", query: "Which suite is most romantic for couples?" },
    { label: "The Amber Room Dining", query: "What are the dining hours and dress code for The Amber Room?" },
    { label: "Airport Transfers", query: "Can you arrange private Mercedes transfers?" },
    { label: "Flexible Cancellation", query: "What is your cancellation policy?" },
  ];

  const handleSend = (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Math.random().toString(),
      sender: "guest",
      text: text,
      time: "Just now",
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setIsTyping(true);

    // AI luxury response engine
    setTimeout(() => {
      let replyText = "";
      let action: { label: string; href: string } | undefined = undefined;

      const lower = text.toLowerCase();

      if (lower.includes("romantic") || lower.includes("couple") || lower.includes("honeymoon") || lower.includes("anniversary")) {
        const villa = roomTypes.find((r) => r.slug === "private-villas") || roomTypes[0];
        replyText = `For an unforgettable romantic escape, I highly recommend our ${villa.name}. It features private infinity plunge pools, ocean terraces, and private butler dining under the stars starting from ${formatPrice(villa.basePrice)}/night.`;
        action = { label: `View ${villa.name}`, href: `/rooms/${villa.id}` };
      } else if (lower.includes("dining") || lower.includes("amber") || lower.includes("restaurant") || lower.includes("dress code") || lower.includes("food")) {
        replyText = "The Amber Room serves Michelin-inspired coastal gastronomy from 18:30 to 22:30. We request elegant resort evening attire (collared shirts and tailored footwear). 24-hour private in-suite dining is also available.";
        action = { label: "Explore Dining Menus", href: "/dining" };
      } else if (lower.includes("transfer") || lower.includes("airport") || lower.includes("chauffeur") || lower.includes("car")) {
        replyText = "We offer private Mercedes S-Class airport transfers ($95 each way) and luxury executive vans for families ($140). Our private chauffeur will greet you curbside with iced refreshments and luggage assistance.";
        action = { label: "Book a Room with Transfer", href: "/rooms" };
      } else if (lower.includes("cancel") || lower.includes("refund") || lower.includes("policy")) {
        replyText = "Our standard Best Available Rate provides 100% free cancellation up to 48 hours prior to arrival. You can view or cancel anytime via our instant self-service lookup portal.";
        action = { label: "Lookup Reservation", href: "/lookup" };
      } else if (lower.includes("check-in") || lower.includes("checkout") || lower.includes("hours") || lower.includes("time")) {
        replyText = "Standard check-in begins at 15:00, and check-out is at 11:00. Guaranteed early arrival or 15:00 late check-out may be pre-arranged with the Front Desk.";
        action = { label: "Check Available Dates", href: "/rooms" };
      } else if (lower.includes("spa") || lower.includes("massage") || lower.includes("wellness")) {
        replyText = "Serenity Spa offers thermal hydrotherapy baths, holistic marine algae wraps, and oceanview duo massages from 08:00 to 20:00 daily.";
        action = { label: "Discover Spa & Wellness", href: "/experiences" };
      } else {
        replyText = "Thank you for inquiring. At Velora, every detail is tailored to your serenity. You can explore all 8 accommodation suites, reserve directly online, or speak with our Front Desk concierge.";
        action = { label: "Explore All Suites", href: "/rooms" };
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: "aura",
          text: replyText,
          time: "Just now",
          action: action,
        },
      ]);
      setIsTyping(false);
    }, 850);
  };

  return (
    <>
      {/* Discreet Luxury Floating Concierge Button */}
      {!isOpen && (
        <aside aria-label="Virtual Concierge Assistant" className="fixed bottom-6 right-6 z-50">
          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open Aura Virtual Concierge"
            className="group flex items-center gap-2.5 bg-velora-green-900 hover:bg-velora-green-800 text-velora-gold px-4 py-3 rounded-full border border-velora-gold/50 shadow-2xl hover:shadow-velora-gold/20 transition-all duration-300 transform hover:scale-105"
          >
            <div className="relative">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 absolute -top-0.5 -right-0.5 animate-pulse" />
              <div className="w-7 h-7 rounded-full bg-velora-gold/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-velora-gold" />
              </div>
            </div>
            <div className="text-left hidden sm:block">
              <span className="text-[10px] tracking-widest uppercase font-bold text-velora-gold block leading-tight">
                Aura AI
              </span>
              <span className="text-xs text-velora-ivory/90 font-medium">Virtual Butler</span>
            </div>
          </button>
        </aside>
      )}

      {/* Concierge Chat Drawer */}
      {isOpen && (
        <aside aria-label="Aura AI Virtual Butler Dialog" className="fixed bottom-6 right-6 z-50 w-[92vw] sm:w-[420px] h-[580px] bg-velora-ivory rounded-2xl shadow-2xl border border-velora-gold/40 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-300">
          {/* Header */}
          <div className="bg-velora-green-900 text-velora-ivory p-4 flex items-center justify-between border-b border-velora-gold/30 relative">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-velora-gold/50 bg-velora-green-800 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-velora-gold animate-spin-slow" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-serif text-lg tracking-wide text-velora-ivory">Aura</h3>
                  <span className="text-[9px] bg-velora-gold/20 text-velora-gold px-1.5 py-0.5 rounded uppercase tracking-widest font-semibold">
                    AI Butler
                  </span>
                </div>
                <p className="text-[10px] text-velora-ivory/70">Velora Hotels &amp; Resorts 24/7 Concierge</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-velora-ivory/60 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Close concierge"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Suggestion Chips */}
          <div className="bg-velora-green-800/10 p-2.5 border-b border-velora-border flex items-center gap-1.5 overflow-x-auto scrollbar-none text-[11px]">
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(p.query)}
                className="whitespace-nowrap px-2.5 py-1 rounded-full bg-white text-velora-green-900 border border-velora-border hover:border-velora-gold/50 hover:bg-velora-ivory font-medium transition-colors shadow-2xs"
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === "guest" ? "justify-end" : "justify-start"}`}
              >
                {msg.sender === "aura" && (
                  <div className="w-6 h-6 rounded-full bg-velora-green-900 text-velora-gold flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold">
                    V
                  </div>
                )}
                <div
                  className={`max-w-[82%] p-3.5 rounded-2xl ${
                    msg.sender === "guest"
                      ? "bg-velora-green-900 text-velora-ivory rounded-tr-none shadow-sm"
                      : "bg-white text-velora-charcoal border border-velora-border rounded-tl-none shadow-xs"
                  }`}
                >
                  <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  {msg.action && (
                    <Link
                      href={msg.action.href}
                      onClick={() => setIsOpen(false)}
                      className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-velora-green-900 bg-velora-gold/20 hover:bg-velora-gold hover:text-velora-green-950 px-3 py-1.5 rounded-full transition-colors"
                    >
                      <span>{msg.action.label}</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  )}
                  <span className={`block text-[9px] mt-1.5 ${msg.sender === "guest" ? "text-velora-ivory/50 text-right" : "text-velora-charcoal/40"}`}>
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-velora-charcoal/50 text-xs italic pl-8">
                <span className="w-1.5 h-1.5 rounded-full bg-velora-gold animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-velora-gold animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-velora-gold animate-bounce [animation-delay:0.4s]" />
                <span className="text-[11px]">Aura is writing...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-white border-t border-velora-border flex items-center gap-2">
            <input
              type="text"
              placeholder="Ask about dining, rooms, spa, transfers..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSend();
              }}
              className="flex-1 bg-velora-ivory text-velora-charcoal text-xs px-3.5 py-2.5 rounded-full border border-velora-border focus:outline-none focus:border-velora-gold"
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim()}
              className="w-9 h-9 rounded-full bg-velora-green-900 text-velora-gold hover:bg-velora-green-800 disabled:opacity-40 flex items-center justify-center transition-all shrink-0"
              aria-label="Send query to concierge"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </aside>
      )}
    </>
  );
}

