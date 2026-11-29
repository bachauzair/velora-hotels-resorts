"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  X,
  Calendar,
  Users,
  CheckCircle2,
  ShieldCheck,
  CreditCard,
  Building,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Coffee,
  Printer,
  AlertCircle,
  Clock,
  MapPin,
  Lock,
} from "lucide-react";
import { useHotel } from "@/context/HotelContext";
import { RoomType, RatePlan, ReservationExtra, PaymentMethod, Reservation } from "@/types";
import { formatCurrency, calculateNights, formatDateDisplay } from "@/lib/utils";

interface BookingFlowModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedRoomTypeId?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialAdults?: number;
  initialChildren?: number;
}

export function BookingFlowModal({
  isOpen,
  onClose,
  preSelectedRoomTypeId,
  initialCheckIn,
  initialCheckOut,
  initialAdults = 2,
  initialChildren = 0,
}: BookingFlowModalProps) {
  const {
    roomTypes,
    ratePlans,
    extras: availableExtras,
    settings,
    checkAvailability,
    createReservation,
    currentUser,
  } = useHotel();

  // Helper date generators
  const getTomorrow = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  };

  const getThreeDaysLater = () => {
    const d = new Date();
    d.setDate(d.getDate() + 4);
    return d.toISOString().split("T")[0];
  };

  // Flow step state: 1: Search & Room -> 2: Rate & Extras -> 3: Guest & Payment -> 4: Confirmation
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Search parameters
  const [checkIn, setCheckIn] = useState(initialCheckIn || getTomorrow());
  const [checkOut, setCheckOut] = useState(initialCheckOut || getThreeDaysLater());
  const [adults, setAdults] = useState(initialAdults);
  const [children, setChildren] = useState(initialChildren);
  const [roomsCount, setRoomsCount] = useState(1);

  // Selected choices
  const [selectedRoomTypeId, setSelectedRoomTypeId] = useState<string>(
    preSelectedRoomTypeId || (roomTypes[0]?.id ?? "rt-deluxe-king")
  );
  const [selectedRatePlanId, setSelectedRatePlanId] = useState<string>("rate-standard");
  const [selectedExtras, setSelectedExtras] = useState<ReservationExtra[]>([]);

  // Guest details form
  const [guestFirstName, setGuestFirstName] = useState(currentUser?.name?.split(" ")[0] || "");
  const [guestLastName, setGuestLastName] = useState(currentUser?.name?.split(" ").slice(1).join(" ") || "");
  const [guestEmail, setGuestEmail] = useState(currentUser?.email || "");
  const [guestPhone, setGuestPhone] = useState("+1 (555) 019-2834");
  const [guestCountry, setGuestCountry] = useState("United States");
  const [specialRequests, setSpecialRequests] = useState("");
  const [estimatedArrival, setEstimatedArrival] = useState("15:00");

  // Payment method
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("stripe");
  const [cardNumber, setCardNumber] = useState("4242 •••• •••• 4242");
  const [cardExpiry, setCardExpiry] = useState("12/28");
  const [cardCvc, setCardCvc] = useState("888");

  // Flow outcome
  const [createdBooking, setCreatedBooking] = useState<Reservation | null>(null);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  // Real-time server-style availability query
  const availability = checkAvailability({
    checkIn,
    checkOut,
    adults,
    children,
  });

  const selectedRoomType = roomTypes.find((r) => r.id === selectedRoomTypeId) || roomTypes[0];
  const selectedRatePlan = ratePlans.find((r) => r.id === selectedRatePlanId) || ratePlans[0];

  const selectedRoomAvailability = availability.availableRoomTypes.find(
    (r) => r.id === selectedRoomTypeId
  );
  const isRoomAvailable = (selectedRoomAvailability?.availableRoomsCount ?? 0) >= roomsCount;

  // Pricing calculations
  const nights = calculateNights(checkIn, checkOut);
  const nightlyBase = (selectedRoomType?.basePrice || 250) * (selectedRatePlan?.priceMultiplier || 1.0);
  const subtotalNights = nightlyBase * nights * roomsCount;

  const extrasTotal = selectedExtras.reduce((acc, curr) => {
    if (curr.priceUnit === "per_night") return acc + curr.price * nights;
    if (curr.priceUnit === "per_person") return acc + curr.price * (adults + children);
    return acc + curr.price;
  }, 0);

  const taxesAndFees = (subtotalNights + extrasTotal) * settings.taxRate;
  const grandTotal = subtotalNights + extrasTotal + taxesAndFees;
  const depositRequired = Math.round(grandTotal * 0.25);

  const toggleExtra = (extra: ReservationExtra) => {
    if (selectedExtras.some((e) => e.id === extra.id)) {
      setSelectedExtras(selectedExtras.filter((e) => e.id !== extra.id));
    } else {
      setSelectedExtras([...selectedExtras, extra]);
    }
  };

  const handleConfirmReservation = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError(null);

    if (!guestFirstName || !guestLastName || !guestEmail || !guestPhone) {
      setBookingError("Please fill in all required guest information fields.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate real transactional booking processing
      await new Promise((r) => setTimeout(r, 600));

      const result = createReservation({
        roomTypeId: selectedRoomTypeId,
        checkInDate: checkIn,
        checkOutDate: checkOut,
        adults,
        children,
        roomsCount,
        ratePlanId: selectedRatePlanId,
        extras: selectedExtras,
        guest: {
          firstName: guestFirstName,
          lastName: guestLastName,
          email: guestEmail,
          phone: guestPhone,
          country: guestCountry,
          specialRequests,
          estimatedArrivalTime: estimatedArrival,
        },
        paymentMethod,
        userId: currentUser?.role === "guest" ? currentUser.email : undefined,
      });

      if (result.success && result.reservation) {
        setCreatedBooking(result.reservation);
        setStep(4);
      } else {
        setBookingError(result.error || "Reservation could not be completed. Room may have just been booked.");
      }
    } catch {
      setBookingError("An unexpected error occurred while processing reservation.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl border border-velora-border max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header Bar */}
        <div className="bg-velora-green-900 text-velora-ivory px-6 py-4 flex items-center justify-between border-b border-velora-gold/20 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border border-velora-gold/40 flex items-center justify-center bg-velora-green-800">
              <span className="font-serif text-velora-gold font-bold">V</span>
            </div>
            <div>
              <h3 className="font-serif text-lg tracking-wide">
                {step === 4 ? "Reservation Confirmed" : "Velora Booking Engine"}
              </h3>
              <p className="text-[11px] text-velora-gold/90 font-light">
                {step === 1 && "Step 1: Select Stay Dates & Accommodation"}
                {step === 2 && "Step 2: Choose Rate Plan & Bespoke Extras"}
                {step === 3 && "Step 3: Guest Details & Secure Payment"}
                {step === 4 && `Booking Reference: ${createdBooking?.bookingReference}`}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-velora-ivory/60 hover:text-velora-ivory p-1.5 rounded-full hover:bg-velora-green-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Multi-step Breadcrumb Tracker (if not in confirmation) */}
        {step < 4 && (
          <div className="bg-velora-ivory/80 px-6 py-2.5 border-b border-velora-border flex items-center justify-between text-xs shrink-0">
            <div className="flex items-center space-x-2 sm:space-x-4">
              <span
                className={`font-medium ${
                  step >= 1 ? "text-velora-green font-semibold" : "text-velora-muted"
                }`}
              >
                1. Room &amp; Dates
              </span>
              <span className="text-velora-muted">&gt;</span>
              <span
                className={`font-medium ${
                  step >= 2 ? "text-velora-green font-semibold" : "text-velora-muted"
                }`}
              >
                2. Rate &amp; Extras
              </span>
              <span className="text-velora-muted">&gt;</span>
              <span
                className={`font-medium ${
                  step >= 3 ? "text-velora-green font-semibold" : "text-velora-muted"
                }`}
              >
                3. Checkout
              </span>
            </div>
            <div className="text-[11px] text-velora-green font-medium hidden sm:flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-velora-gold" />
              <span>Real-Time Inventory Secured</span>
            </div>
          </div>
        )}

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {bookingError && (
            <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg border border-red-200 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{bookingError}</span>
            </div>
          )}

          {/* STEP 1: DATES & ROOM SELECTION */}
          {step === 1 && (
            <div className="space-y-6">
              {/* Dates & Guests bar */}
              <div className="bg-velora-ivory/60 p-4 rounded-xl border border-velora-border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-velora-charcoal/70 font-semibold mb-1">
                    Check-in
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full bg-white text-xs px-3 py-2 rounded-lg border border-velora-border font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-velora-charcoal/70 font-semibold mb-1">
                    Check-out ({nights} Night{nights > 1 ? "s" : ""})
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    min={checkIn}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-white text-xs px-3 py-2 rounded-lg border border-velora-border font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-velora-charcoal/70 font-semibold mb-1">
                    Guests (Adults / Children)
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={adults}
                      onChange={(e) => setAdults(Number(e.target.value))}
                      className="w-1/2 bg-white text-xs px-2 py-2 rounded-lg border border-velora-border font-medium"
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>
                          {n} Adult{n > 1 ? "s" : ""}
                        </option>
                      ))}
                    </select>
                    <select
                      value={children}
                      onChange={(e) => setChildren(Number(e.target.value))}
                      className="w-1/2 bg-white text-xs px-2 py-2 rounded-lg border border-velora-border font-medium"
                    >
                      {[0, 1, 2, 3].map((n) => (
                        <option key={n} value={n}>
                          {n} Child{n !== 1 ? "ren" : ""}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-velora-charcoal/70 font-semibold mb-1">
                    Rooms
                  </label>
                  <select
                    value={roomsCount}
                    onChange={(e) => setRoomsCount(Number(e.target.value))}
                    className="w-full bg-white text-xs px-3 py-2 rounded-lg border border-velora-border font-medium"
                  >
                    {[1, 2, 3].map((n) => (
                      <option key={n} value={n}>
                        {n} Room{n > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Room Cards List */}
              <div className="space-y-3">
                <h4 className="font-serif text-base text-velora-charcoal font-semibold">
                  Select Room or Suite
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {availability.availableRoomTypes.map((rt) => {
                    const isSelected = selectedRoomTypeId === rt.id;
                    const isSoldOut = rt.availableRoomsCount < roomsCount;

                    return (
                      <div
                        key={rt.id}
                        onClick={() => !isSoldOut && setSelectedRoomTypeId(rt.id)}
                        className={`relative rounded-xl border p-3.5 transition-all flex gap-3.5 cursor-pointer ${
                          isSoldOut
                            ? "opacity-60 bg-gray-50 border-gray-200 cursor-not-allowed"
                            : isSelected
                            ? "border-velora-gold bg-velora-gold/5 shadow-md ring-1 ring-velora-gold"
                            : "border-velora-border hover:border-velora-green/50 bg-white"
                        }`}
                      >
                        <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0 bg-velora-green-900/10 relative">
                          <img
                            src={rt.featuredImage}
                            alt={rt.name}
                            className="w-full h-full object-cover"
                          />
                          {rt.isPopular && (
                            <span className="absolute top-1 left-1 bg-velora-gold text-velora-green-900 text-[9px] font-bold px-1.5 py-0.5 rounded">
                              Popular
                            </span>
                          )}
                        </div>

                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div>
                            <div className="flex items-center justify-between gap-1">
                              <h5 className="font-serif text-sm font-semibold text-velora-charcoal truncate">
                                {rt.name}
                              </h5>
                              <div className="text-right shrink-0">
                                <span className="font-serif text-base font-bold text-velora-green">
                                  {formatCurrency(rt.basePrice)}
                                </span>
                                <span className="text-[10px] text-velora-muted block">/ night</span>
                              </div>
                            </div>
                            <p className="text-[11px] text-velora-charcoal/70 line-clamp-1 mt-0.5">
                              {rt.tagline}
                            </p>
                            <div className="text-[10px] text-velora-muted flex items-center gap-2 mt-1">
                              <span>{rt.bedType}</span>
                              <span>•</span>
                              <span>{rt.sizeSqFt} sq ft</span>
                            </div>
                          </div>

                          <div className="pt-2 flex items-center justify-between text-xs">
                            {isSoldOut ? (
                              <span className="text-red-600 font-semibold text-[11px]">
                                Sold out for these dates
                              </span>
                            ) : (
                              <span className="text-emerald-700 text-[11px] font-medium flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                {rt.availableRoomsCount} room{rt.availableRoomsCount > 1 ? "s" : ""} available
                              </span>
                            )}

                            <span
                              className={`text-[11px] font-medium ${
                                isSelected ? "text-velora-gold" : "text-velora-charcoal/60"
                              }`}
                            >
                              {isSelected ? "Selected ✓" : isSoldOut ? "Unavailable" : "Select"}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: RATE PLANS & BESPOKE EXTRAS */}
          {step === 2 && (
            <div className="space-y-6">
              {/* Selected Room Banner */}
              <div className="bg-velora-green-900 text-velora-ivory p-4 rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-velora-gold font-medium">
                    Selected Accommodation
                  </span>
                  <h4 className="font-serif text-lg font-semibold">{selectedRoomType.name}</h4>
                  <p className="text-xs text-velora-ivory/70">
                    {formatDateDisplay(checkIn)} &rarr; {formatDateDisplay(checkOut)} ({nights} Nights, {adults + children} Guests)
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-serif text-xl font-bold text-velora-gold">
                    {formatCurrency(nightlyBase)}
                  </span>
                  <span className="text-[11px] text-velora-ivory/60 block">per night</span>
                </div>
              </div>

              {/* Rate Plans */}
              <div className="space-y-3">
                <h4 className="font-serif text-base text-velora-charcoal font-semibold">
                  Choose Rate Plan
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ratePlans.map((plan) => {
                    const isSelected = selectedRatePlanId === plan.id;
                    const planNightly = selectedRoomType.basePrice * plan.priceMultiplier;

                    return (
                      <div
                        key={plan.id}
                        onClick={() => setSelectedRatePlanId(plan.id)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                          isSelected
                            ? "border-velora-gold bg-velora-gold/5 ring-1 ring-velora-gold"
                            : "border-velora-border hover:border-velora-green/40 bg-white"
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <h5 className="font-serif text-sm font-semibold text-velora-charcoal">
                              {plan.name}
                            </h5>
                            <p className="text-[11px] text-velora-charcoal/70 mt-1 leading-relaxed">
                              {plan.description}
                            </p>
                          </div>
                          <div className="text-right shrink-0 ml-2">
                            <span className="font-serif text-sm font-bold text-velora-green">
                              {formatCurrency(planNightly)}
                            </span>
                            <span className="text-[10px] text-velora-muted block">/ nt</span>
                          </div>
                        </div>

                        <div className="mt-2.5 pt-2 border-t border-velora-border/60 flex items-center justify-between text-[11px]">
                          <span className="text-velora-muted">{plan.cancellationPolicy}</span>
                          <span
                            className={`font-semibold ${
                              isSelected ? "text-velora-gold" : "text-velora-charcoal/50"
                            }`}
                          >
                            {isSelected ? "Active ✓" : "Choose"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Optional Extras */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-base text-velora-charcoal font-semibold">
                    Enhance Your Stay (Optional Extras)
                  </h4>
                  <span className="text-xs text-velora-muted">Selected: {selectedExtras.length}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {availableExtras.map((extra) => {
                    const isSelected = selectedExtras.some((e) => e.id === extra.id);
                    return (
                      <div
                        key={extra.id}
                        onClick={() => toggleExtra(extra)}
                        className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                          isSelected
                            ? "border-velora-green bg-velora-green/5 ring-1 ring-velora-green"
                            : "border-velora-border hover:border-velora-green/30 bg-white"
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded mt-0.5 border flex items-center justify-center shrink-0 ${
                            isSelected
                              ? "bg-velora-green border-velora-green text-white"
                              : "border-velora-border bg-white"
                          }`}
                        >
                          {isSelected && "✓"}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-semibold text-velora-charcoal truncate">
                              {extra.name}
                            </span>
                            <span className="text-xs font-serif font-bold text-velora-green shrink-0">
                              +{formatCurrency(extra.price)}{" "}
                              <span className="text-[9px] font-normal text-velora-muted">
                                {extra.priceUnit.replace("_", " ")}
                              </span>
                            </span>
                          </div>
                          <p className="text-[11px] text-velora-charcoal/70 line-clamp-1 mt-0.5">
                            {extra.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: GUEST INFORMATION & PAYMENT */}
          {step === 3 && (
            <form onSubmit={handleConfirmReservation} className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Guest Details Column */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="bg-velora-ivory/60 p-4 rounded-xl border border-velora-border space-y-3">
                    <h4 className="font-serif text-base text-velora-charcoal font-semibold flex items-center gap-2">
                      <Users className="w-4 h-4 text-velora-gold" />
                      Guest Contact Information
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-velora-charcoal/80 font-semibold mb-1">
                          First Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={guestFirstName}
                          onChange={(e) => setGuestFirstName(e.target.value)}
                          placeholder="Eleanor"
                          className="w-full bg-white text-xs px-3 py-2 rounded-lg border border-velora-border focus:outline-none focus:border-velora-green"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-velora-charcoal/80 font-semibold mb-1">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={guestLastName}
                          onChange={(e) => setGuestLastName(e.target.value)}
                          placeholder="Vance"
                          className="w-full bg-white text-xs px-3 py-2 rounded-lg border border-velora-border focus:outline-none focus:border-velora-green"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-velora-charcoal/80 font-semibold mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={guestEmail}
                          onChange={(e) => setGuestEmail(e.target.value)}
                          placeholder="eleanor@example.com"
                          className="w-full bg-white text-xs px-3 py-2 rounded-lg border border-velora-border focus:outline-none focus:border-velora-green"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-velora-charcoal/80 font-semibold mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={guestPhone}
                          onChange={(e) => setGuestPhone(e.target.value)}
                          placeholder="+1 (555) 000-0000"
                          className="w-full bg-white text-xs px-3 py-2 rounded-lg border border-velora-border focus:outline-none focus:border-velora-green"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-velora-charcoal/80 font-semibold mb-1">
                          Country of Residence
                        </label>
                        <input
                          type="text"
                          value={guestCountry}
                          onChange={(e) => setGuestCountry(e.target.value)}
                          placeholder="United States"
                          className="w-full bg-white text-xs px-3 py-2 rounded-lg border border-velora-border focus:outline-none focus:border-velora-green"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-velora-charcoal/80 font-semibold mb-1">
                          Estimated Arrival Time
                        </label>
                        <select
                          value={estimatedArrival}
                          onChange={(e) => setEstimatedArrival(e.target.value)}
                          className="w-full bg-white text-xs px-3 py-2 rounded-lg border border-velora-border focus:outline-none focus:border-velora-green"
                        >
                          {["14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00+"].map((t) => (
                            <option key={t} value={t}>
                              Around {t} (Check-in starts 15:00)
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-velora-charcoal/80 font-semibold mb-1">
                        Special Requests or Dietary Requirements
                      </label>
                      <textarea
                        rows={2}
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        placeholder="E.g. High floor requested, celebrating 10th anniversary, feather pillow preference..."
                        className="w-full bg-white text-xs p-3 rounded-lg border border-velora-border focus:outline-none focus:border-velora-green"
                      />
                    </div>
                  </div>

                  {/* Payment Selection Box */}
                  <div className="bg-white p-4 rounded-xl border border-velora-border space-y-3">
                    <h4 className="font-serif text-base text-velora-charcoal font-semibold flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <Lock className="w-4 h-4 text-velora-gold" />
                        Select Payment Method
                      </span>
                      <span className="text-[10px] text-velora-muted flex items-center gap-1 font-normal">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> 256-bit SSL Encrypted
                      </span>
                    </h4>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("stripe")}
                        className={`p-3 rounded-lg border text-left transition-all ${
                          paymentMethod === "stripe"
                            ? "border-velora-gold bg-velora-gold/5 ring-1 ring-velora-gold"
                            : "border-velora-border hover:border-velora-green/40"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <CreditCard className="w-4 h-4 text-velora-gold" />
                          <span className="text-xs font-semibold text-velora-charcoal">
                            Online Payment (Stripe Demo)
                          </span>
                        </div>
                        <p className="text-[10px] text-velora-muted mt-1">
                          Instant card confirmation
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod("pay_at_hotel")}
                        className={`p-3 rounded-lg border text-left transition-all ${
                          paymentMethod === "pay_at_hotel"
                            ? "border-velora-gold bg-velora-gold/5 ring-1 ring-velora-gold"
                            : "border-velora-border hover:border-velora-green/40"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Building className="w-4 h-4 text-velora-gold" />
                          <span className="text-xs font-semibold text-velora-charcoal">
                            Pay at Front Desk
                          </span>
                        </div>
                        <p className="text-[10px] text-velora-muted mt-1">
                          Settle upon arrival at hotel
                        </p>
                      </button>
                    </div>

                    {paymentMethod === "stripe" && (
                      <div className="p-3 bg-velora-ivory/60 rounded-lg border border-velora-border space-y-2.5">
                        <div className="flex items-center justify-between text-[11px] text-velora-muted">
                          <span>Card Details (Pre-filled Sandbox Mode)</span>
                          <span className="text-emerald-700 font-medium">Test Mode Active</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="col-span-2">
                            <input
                              type="text"
                              value={cardNumber}
                              onChange={(e) => setCardNumber(e.target.value)}
                              className="w-full bg-white text-xs px-3 py-2 rounded border border-velora-border font-mono"
                              placeholder="4242 4242 4242 4242"
                            />
                          </div>
                          <div>
                            <input
                              type="text"
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              className="w-full bg-white text-xs px-3 py-2 rounded border border-velora-border text-center font-mono"
                              placeholder="MM/YY"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right: Booking Summary Breakdown */}
                <div className="bg-velora-ivory/80 p-4 rounded-xl border border-velora-border space-y-4 h-fit">
                  <h4 className="font-serif text-base text-velora-charcoal font-semibold border-b border-velora-border pb-2">
                    Stay Summary
                  </h4>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-velora-muted">Room Type</span>
                      <span className="font-semibold text-velora-charcoal text-right">
                        {selectedRoomType.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-velora-muted">Rate Plan</span>
                      <span className="font-semibold text-velora-charcoal text-right">
                        {selectedRatePlan.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-velora-muted">Duration</span>
                      <span className="font-medium text-velora-charcoal">
                        {nights} Night{nights > 1 ? "s" : ""}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-velora-muted">Dates</span>
                      <span className="font-medium text-velora-charcoal text-right text-[11px]">
                        {checkIn} &rarr; {checkOut}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-velora-muted">Guests</span>
                      <span className="font-medium text-velora-charcoal">
                        {adults} Adult{adults > 1 ? "s" : ""}, {children} Child
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-velora-border pt-3 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-velora-muted">Room Subtotal</span>
                      <span className="font-medium text-velora-charcoal">
                        {formatCurrency(subtotalNights)}
                      </span>
                    </div>
                    {selectedExtras.length > 0 && (
                      <div className="flex justify-between text-velora-gold-dark">
                        <span>Bespoke Extras ({selectedExtras.length})</span>
                        <span>+{formatCurrency(extrasTotal)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-velora-muted">Taxes &amp; Luxury Surcharges (12%)</span>
                      <span className="font-medium text-velora-charcoal">
                        {formatCurrency(taxesAndFees)}
                      </span>
                    </div>
                  </div>

                  <div className="border-t-2 border-velora-gold/40 pt-3">
                    <div className="flex justify-between items-baseline">
                      <span className="font-serif text-base font-bold text-velora-charcoal">
                        Total Amount
                      </span>
                      <span className="font-serif text-xl font-bold text-velora-green">
                        {formatCurrency(grandTotal)}
                      </span>
                    </div>
                    <p className="text-[10px] text-velora-muted mt-1">
                      {paymentMethod === "pay_at_hotel"
                        ? "Payment due at check-in desk."
                        : "Includes all applicable hotel taxes & service charges."}
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-velora-green hover:bg-velora-green-700 text-velora-ivory font-serif text-sm tracking-wider font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Reserving Your Stay...</span>
                    ) : (
                      <>
                        <span>Complete Reservation</span>
                        <ArrowRight className="w-4 h-4 text-velora-gold" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* STEP 4: CONFIRMATION & RECEIPT VOUCHER */}
          {step === 4 && createdBooking && (
            <div className="space-y-6">
              <div className="text-center py-4 bg-emerald-50 rounded-2xl border border-emerald-200 p-6">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-emerald-950">
                  Stay Confirmed! We Look Forward to Welcoming You.
                </h3>
                <p className="text-xs text-emerald-800 max-w-md mx-auto mt-1">
                  A confirmation voucher has been generated and recorded in the Velora Front Desk &amp; Guest Management System.
                </p>

                <div className="mt-4 inline-flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-emerald-300 shadow-sm">
                  <span className="text-xs text-emerald-900 font-medium">Booking Reference:</span>
                  <span className="font-mono text-sm font-bold text-velora-green tracking-wider">
                    {createdBooking.bookingReference}
                  </span>
                </div>
              </div>

              {/* Printable Confirmation Card */}
              <div className="bg-white p-6 rounded-2xl border border-velora-border shadow-sm print-container space-y-4">
                <div className="flex items-center justify-between border-b border-velora-border pb-4">
                  <div>
                    <span className="font-serif text-lg font-bold text-velora-green block">
                      VELORA HOTELS &amp; RESORTS
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-velora-gold">
                      Official Guest Folio &amp; Reservation Voucher
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-2.5 py-1 bg-emerald-100 text-emerald-800 text-[11px] font-semibold rounded uppercase">
                      {createdBooking.bookingStatus}
                    </span>
                    <span className="block text-[10px] text-velora-muted mt-0.5">
                      Payment: {createdBooking.paymentStatus}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs py-2">
                  <div>
                    <span className="text-velora-muted block text-[10px] uppercase">Guest Name</span>
                    <span className="font-semibold text-velora-charcoal">
                      {createdBooking.guest.firstName} {createdBooking.guest.lastName}
                    </span>
                  </div>
                  <div>
                    <span className="text-velora-muted block text-[10px] uppercase">Stay Dates</span>
                    <span className="font-semibold text-velora-charcoal">
                      {formatDateDisplay(createdBooking.checkInDate)} &rarr; {formatDateDisplay(createdBooking.checkOutDate)}
                    </span>
                  </div>
                  <div>
                    <span className="text-velora-muted block text-[10px] uppercase">Room Reserved</span>
                    <span className="font-semibold text-velora-charcoal">
                      {createdBooking.roomTypeName}
                      {createdBooking.physicalRoomNumber && ` (Room ${createdBooking.physicalRoomNumber})`}
                    </span>
                  </div>
                  <div>
                    <span className="text-velora-muted block text-[10px] uppercase">Total Charged</span>
                    <span className="font-serif text-sm font-bold text-velora-green">
                      {formatCurrency(createdBooking.pricing.grandTotal)}
                    </span>
                  </div>
                </div>

                {createdBooking.extras.length > 0 && (
                  <div className="bg-velora-ivory/60 p-3 rounded-lg text-xs space-y-1">
                    <span className="font-semibold text-velora-charcoal block">Included Extras:</span>
                    {createdBooking.extras.map((extra) => (
                      <div key={extra.id} className="flex justify-between text-velora-charcoal/80">
                        <span>• {extra.name}</span>
                        <span>{formatCurrency(extra.price)}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="pt-2 text-[11px] text-velora-muted leading-relaxed border-t border-velora-border">
                  <p>
                    Check-in time is from 15:00. Check-out time is until 11:00. Present your booking reference or photo ID upon arrival at the Front Desk reception.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  onClick={() => window.print()}
                  className="bg-white border border-velora-border hover:bg-velora-ivory text-velora-charcoal text-xs font-semibold px-4 py-2.5 rounded-lg flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  <Printer className="w-4 h-4 text-velora-gold" />
                  Print Voucher / Save PDF
                </button>

                <div className="flex items-center gap-3">
                  <Link
                    href={`/lookup?ref=${createdBooking.bookingReference}`}
                    onClick={onClose}
                    className="text-xs text-velora-green hover:underline font-medium"
                  >
                    View in Reservation Lookup &rarr;
                  </Link>
                  <button
                    onClick={onClose}
                    className="bg-velora-green hover:bg-velora-green-700 text-velora-ivory text-xs font-semibold px-5 py-2.5 rounded-lg transition-colors"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation Bar (for steps 1-3) */}
        {step < 4 && (
          <div className="bg-white px-6 py-3.5 border-t border-velora-border flex items-center justify-between shrink-0">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)}
                className="text-xs text-velora-charcoal/70 hover:text-velora-charcoal flex items-center gap-1 font-medium transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back
              </button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <span className="text-[10px] text-velora-muted uppercase block">Estimated Total</span>
                <span className="font-serif text-base font-bold text-velora-green">
                  {formatCurrency(grandTotal)}
                </span>
              </div>

              {step === 1 && (
                <button
                  type="button"
                  disabled={!isRoomAvailable}
                  onClick={() => setStep(2)}
                  className="bg-velora-green hover:bg-velora-green-700 text-velora-ivory text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-lg transition-colors flex items-center gap-1.5 disabled:opacity-40"
                >
                  <span>Select Rate &amp; Extras</span>
                  <ArrowRight className="w-3.5 h-3.5 text-velora-gold" />
                </button>
              )}

              {step === 2 && (
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="bg-velora-green hover:bg-velora-green-700 text-velora-ivory text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-3.5 h-3.5 text-velora-gold" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

