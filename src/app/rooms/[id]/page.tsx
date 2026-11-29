"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Users,
  Bed,
  Maximize2,
  Calendar,
  Sparkles,
  CheckCircle2,
  X,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Clock,
  Wifi,
  Tv,
  Coffee,
  Bath,
  Wind,
  Compass,
  ArrowRight,
  Eye,
  Info,
} from "lucide-react";
import { useHotel } from "@/context/HotelContext";
import { formatCurrency, calculateNights, formatDateDisplay } from "@/lib/utils";
import { BookingFlowModal } from "@/components/booking/BookingFlowModal";

export default function RoomDetailPage() {
  const params = useParams();
  const router = useRouter();
  const roomId = params?.id as string;
  const { roomTypes, settings, checkAvailability, formatPrice } = useHotel();

  // Find target room type
  const room = roomTypes.find((r) => r.id === roomId || r.slug === roomId) || roomTypes[0];

  // Gallery viewer state
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"gallery" | "hotspots">("gallery");
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);

  const HOTSPOTS = [
    {
      id: 1,
      title: "Handcrafted King Master Bed",
      desc: "Bespoke goose-down bedding, 400-thread Egyptian cotton, and cashmere throw.",
      x: 35,
      y: 55,
      icon: Bed,
    },
    {
      id: 2,
      title: "Carrara Marble Soaking Tub",
      desc: "Freestanding stone bathtub with bespoke Velora botanical bath oils.",
      x: 75,
      y: 65,
      icon: Bath,
    },
    {
      id: 3,
      title: "Panoramic Ocean Sun Terrace",
      desc: "Private teak terrace overlooking turquoise coral waters with sunset dining loungers.",
      x: 82,
      y: 35,
      icon: Compass,
    },
    {
      id: 4,
      title: "Smart Acoustics & Climate",
      desc: "Bang & Olufsen high-fidelity acoustics and personalized circadian lighting.",
      x: 20,
      y: 38,
      icon: Sparkles,
    },
  ];

  // Booking panel inputs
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

  const [checkIn, setCheckIn] = useState(getTomorrow());
  const [checkOut, setCheckOut] = useState(getThreeDaysLater());
  const [adults, setAdults] = useState(room?.maxAdults || 2);
  const [children, setChildren] = useState(0);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  if (!room) {
    return (
      <div className="py-24 text-center">
        <h2 className="font-serif text-2xl">Residence Not Found</h2>
        <Link href="/rooms" className="text-velora-green hover:underline mt-4 inline-block">
          Return to Room Listings
        </Link>
      </div>
    );
  }

  // Gallery images array
  const allImages = room.images && room.images.length > 0 ? room.images : [room.featuredImage];

  // Calculate nights and estimated pricing
  const nights = calculateNights(checkIn, checkOut);
  const estimatedSubtotal = room.basePrice * nights;
  const estimatedTax = estimatedSubtotal * settings.taxRate;
  const estimatedTotal = estimatedSubtotal + estimatedTax;

  // Real-time availability check for this specific room
  const availCheck = checkAvailability({
    checkIn,
    checkOut,
    adults,
    children,
    roomTypeId: room.id,
  });
  const currentRoomAvail = availCheck.availableRoomTypes.find((r) => r.id === room.id);
  const isAvailable = (currentRoomAvail?.availableRoomsCount ?? 0) > 0;

  // Similar rooms
  const similarRooms = roomTypes.filter((r) => r.id !== room.id).slice(0, 3);

  return (
    <div className="bg-velora-ivory min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center space-x-2 text-xs text-velora-muted">
          <Link href="/" className="hover:text-velora-green">Home</Link>
          <span>/</span>
          <Link href="/rooms" className="hover:text-velora-green">Rooms &amp; Suites</Link>
          <span>/</span>
          <span className="text-velora-charcoal font-medium">{room.name}</span>
        </div>

        {/* SECTION A: LUXURY IMAGE GALLERY */}
        <div className="space-y-4">
          <div className="relative h-[420px] sm:h-[540px] rounded-3xl overflow-hidden shadow-luxury border-2 border-white bg-velora-green-900 group">
            <img
              src={allImages[activeImageIndex]}
              alt={room.name}
              className="w-full h-full object-cover transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

            {/* Category tag */}
            <div className="absolute top-6 left-6 flex items-center gap-2">
              <span className="bg-velora-green-900/90 text-velora-gold text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full border border-velora-gold/30 backdrop-blur-md">
                {room.category}
              </span>
            </div>

            {/* View Mode Switcher: Gallery vs Hotspots */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 flex items-center bg-black/60 backdrop-blur-md rounded-full p-1 border border-white/20 z-20">
              <button
                onClick={() => setViewMode("gallery")}
                className={`px-3 py-1 rounded-full text-xs transition-colors ${
                  viewMode === "gallery"
                    ? "bg-velora-gold text-velora-green-950 font-bold"
                    : "text-white/80 hover:text-white"
                }`}
              >
                Photo Gallery
              </button>
              <button
                onClick={() => setViewMode("hotspots")}
                className={`px-3 py-1 rounded-full text-xs flex items-center gap-1 transition-colors ${
                  viewMode === "hotspots"
                    ? "bg-velora-gold text-velora-green-950 font-bold"
                    : "text-white/80 hover:text-white"
                }`}
              >
                <Sparkles className="w-3 h-3" />
                <span>Interactive Suite Explorer</span>
              </button>
            </div>

            {/* Expand fullscreen button */}
            <button
              onClick={() => setLightboxOpen(true)}
              className="absolute top-6 right-6 p-3 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md transition-all flex items-center gap-1.5 text-xs"
            >
              <Eye className="w-4 h-4 text-velora-gold" />
              <span className="hidden sm:inline">Fullscreen Gallery</span>
            </button>

            {/* Hotspots Overlay */}
            {viewMode === "hotspots" && (
              <div className="absolute inset-0 z-20 pointer-events-auto">
                <div className="absolute top-16 left-6 bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[11px] text-velora-gold border border-velora-gold/40 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Click gold pins to discover signature suite features</span>
                </div>

                {HOTSPOTS.map((spot) => {
                  const Icon = spot.icon;
                  const isSelected = activeHotspot === spot.id;

                  return (
                    <div
                      key={spot.id}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2"
                    >
                      <button
                        onClick={() => setActiveHotspot(isSelected ? null : spot.id)}
                        className="relative group p-1"
                        aria-label={spot.title}
                      >
                        <span className="animate-ping absolute inset-0 rounded-full bg-velora-gold opacity-75" />
                        <div className="w-8 h-8 rounded-full bg-velora-green-950 border-2 border-velora-gold text-velora-gold flex items-center justify-center shadow-2xl relative z-10 transition-transform group-hover:scale-110">
                          <Icon className="w-4 h-4" />
                        </div>
                      </button>

                      {isSelected && (
                        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-64 bg-velora-green-950/95 text-velora-ivory p-3.5 rounded-xl border border-velora-gold/60 shadow-2xl backdrop-blur-md z-30 animate-in fade-in zoom-in-95 duration-200">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-serif text-sm font-semibold text-velora-gold">
                              {spot.title}
                            </span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveHotspot(null);
                              }}
                              className="text-white/50 hover:text-white p-0.5"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-[11px] text-velora-ivory/80 leading-relaxed font-light">
                            {spot.desc}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Thumbnail navigation over main image */}
            <div className="absolute bottom-6 inset-x-6 flex items-center justify-between">
              <div className="text-white">
                <h1 className="font-serif text-2xl sm:text-4xl font-normal drop-shadow-md">
                  {room.name}
                </h1>
                <p className="text-xs sm:text-sm text-velora-ivory/80 font-light drop-shadow">
                  {room.tagline}
                </p>
              </div>

              {/* Prev / Next controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setActiveImageIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1))
                  }
                  className="p-2.5 rounded-full bg-white/30 hover:bg-white text-velora-charcoal backdrop-blur-md transition-all"
                  aria-label="Previous room photo"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    setActiveImageIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1))
                  }
                  className="p-2.5 rounded-full bg-white/30 hover:bg-white text-velora-charcoal backdrop-blur-md transition-all"
                  aria-label="Next room photo"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Thumbnails row */}
          {allImages.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`h-20 w-32 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    idx === activeImageIndex
                      ? "border-velora-gold shadow-md scale-105"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* MAIN TWO-COLUMN BODY */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* LEFT: ROOM DETAILS, AMENITIES & POLICIES (8 COLS) */}
          <div className="lg:col-span-8 space-y-10">
            {/* Quick Specs Overview Strip */}
            <div className="bg-white p-5 rounded-2xl border border-velora-border shadow-sm grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-velora-ivory rounded-xl text-velora-gold">
                  <Maximize2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-velora-muted block text-[10px] uppercase font-semibold">Size</span>
                  <span className="font-semibold text-velora-charcoal">{room.sizeSqFt} sq ft</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-velora-ivory rounded-xl text-velora-gold">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-velora-muted block text-[10px] uppercase font-semibold">Occupancy</span>
                  <span className="font-semibold text-velora-charcoal">Up to {room.maxOccupancy} Guests</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-velora-ivory rounded-xl text-velora-gold">
                  <Bed className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-velora-muted block text-[10px] uppercase font-semibold">Bedding</span>
                  <span className="font-semibold text-velora-charcoal">{room.bedType}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-velora-ivory rounded-xl text-velora-gold">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-velora-muted block text-[10px] uppercase font-semibold">Orientation</span>
                  <span className="font-semibold text-velora-charcoal truncate">{room.viewType}</span>
                </div>
              </div>
            </div>

            {/* Room Narrative Description */}
            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-velora-charcoal font-semibold">
                About This Residence
              </h3>
              <p className="text-sm text-velora-charcoal/80 leading-relaxed font-light">
                {room.longDescription || room.description}
              </p>
              <p className="text-xs text-velora-charcoal/70 leading-relaxed font-light">
                Positioned on {room.floorInfo}, this accommodation combines tranquil views with optimal sound insulation, providing a quiet private oasis. Custom interior architectural woodwork and neutral tones celebrate light and natural serenity.
              </p>
            </div>

            {/* Room Amenities */}
            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-velora-charcoal font-semibold">
                Curated Room Amenities
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {room.amenities.map((amenity, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 p-3 bg-white rounded-xl border border-velora-border text-xs text-velora-charcoal"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Guest Capacity Breakdown */}
            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-velora-charcoal font-semibold">
                Guest Capacity &amp; Arrangements
              </h3>
              <div className="bg-white p-5 rounded-2xl border border-velora-border shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="text-velora-muted block text-[11px] uppercase font-semibold">Maximum Adults</span>
                  <span className="font-serif text-lg font-bold text-velora-green">{room.maxAdults} Adults</span>
                </div>
                <div>
                  <span className="text-velora-muted block text-[11px] uppercase font-semibold">Maximum Children</span>
                  <span className="font-serif text-lg font-bold text-velora-green">{room.maxChildren} Children</span>
                </div>
                <div>
                  <span className="text-velora-muted block text-[11px] uppercase font-semibold">Total Max Occupancy</span>
                  <span className="font-serif text-lg font-bold text-velora-green">{room.maxOccupancy} Guests</span>
                </div>
              </div>
            </div>

            {/* Hotel Policies */}
            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-velora-charcoal font-semibold">
                Hotel Policies &amp; Stay Guidelines
              </h3>
              <div className="bg-white p-6 rounded-2xl border border-velora-border space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-velora-gold shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-velora-charcoal block">Check-in &amp; Check-out</span>
                      <span className="text-velora-muted">
                        Check-in: {settings.checkInTime} • Check-out: {settings.checkOutTime}. Express mobile key available.
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-4 h-4 text-velora-gold shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-velora-charcoal block">Cancellation Window</span>
                      <span className="text-velora-muted">
                        Free cancellation up to 48 hours prior to arrival on flexible rate plans.
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-velora-border grid grid-cols-1 sm:grid-cols-3 gap-4 text-velora-charcoal/80">
                  <div>
                    <span className="font-semibold block text-velora-charcoal">Children Policy:</span>
                    <span className="text-velora-muted">Children under 12 stay free with existing bedding. Cribs complimentary upon request.</span>
                  </div>
                  <div>
                    <span className="font-semibold block text-velora-charcoal">Smoking Policy:</span>
                    <span className="text-velora-muted">100% smoke-free suites. Designated open-air garden terraces available.</span>
                  </div>
                  <div>
                    <span className="font-semibold block text-velora-charcoal">Pet Policy:</span>
                    <span className="text-velora-muted">Small well-mannered pets welcomed in garden terrace suites with prior concierge notice.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: INTERACTIVE BOOKING PANEL (4 COLS) */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-white p-6 rounded-2xl border border-velora-border shadow-luxury space-y-6">
              {/* Price header */}
              <div className="border-b border-velora-border pb-4">
                <span className="text-[10px] uppercase tracking-widest text-velora-muted block">
                  Best Available Direct Rate
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="font-serif text-3xl sm:text-4xl font-bold text-velora-green">
                    {formatPrice(room.basePrice)}
                  </span>
                  <span className="text-xs text-velora-muted">/ night</span>
                </div>
                <div className="mt-2 flex items-center gap-1.5 text-xs">
                  {isAvailable ? (
                    <span className="text-emerald-700 font-medium flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      {currentRoomAvail?.availableRoomsCount} Room(s) Available for these dates
                    </span>
                  ) : (
                    <span className="text-red-600 font-semibold">
                      Sold out for selected dates
                    </span>
                  )}
                </div>
              </div>

              {/* Booking inputs form */}
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] uppercase font-semibold text-velora-charcoal/80 mb-1">
                      Check-In
                    </label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full bg-velora-ivory/60 text-xs px-2.5 py-2 rounded-lg border border-velora-border font-medium focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-semibold text-velora-charcoal/80 mb-1">
                      Check-Out
                    </label>
                    <input
                      type="date"
                      value={checkOut}
                      min={checkIn}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full bg-velora-ivory/60 text-xs px-2.5 py-2 rounded-lg border border-velora-border font-medium focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] uppercase font-semibold text-velora-charcoal/80 mb-1">
                      Adults
                    </label>
                    <select
                      value={adults}
                      onChange={(e) => setAdults(Number(e.target.value))}
                      className="w-full bg-velora-ivory/60 text-xs px-2.5 py-2 rounded-lg border border-velora-border font-medium focus:bg-white"
                    >
                      {[...Array(room.maxAdults)].map((_, idx) => (
                        <option key={idx + 1} value={idx + 1}>
                          {idx + 1} Adult{idx > 0 ? "s" : ""}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-semibold text-velora-charcoal/80 mb-1">
                      Children
                    </label>
                    <select
                      value={children}
                      onChange={(e) => setChildren(Number(e.target.value))}
                      className="w-full bg-velora-ivory/60 text-xs px-2.5 py-2 rounded-lg border border-velora-border font-medium focus:bg-white"
                    >
                      {[...Array(room.maxChildren + 1)].map((_, idx) => (
                        <option key={idx} value={idx}>
                          {idx} Child{idx !== 1 ? "ren" : ""}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Estimated Pricing Breakdown */}
              <div className="bg-velora-ivory/70 p-4 rounded-xl border border-velora-border space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-velora-muted">{nights} Nights ({formatPrice(room.basePrice)}/nt)</span>
                  <span className="font-semibold text-velora-charcoal">{formatPrice(estimatedSubtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-velora-muted">Taxes &amp; Luxury Fees (12%)</span>
                  <span className="font-semibold text-velora-charcoal">{formatPrice(estimatedTax)}</span>
                </div>
                <div className="border-t border-velora-border pt-2 flex justify-between font-serif text-sm font-bold text-velora-green">
                  <span>Estimated Total</span>
                  <span>{formatPrice(estimatedTotal)}</span>
                </div>
              </div>

              {/* Book Now Button */}
              <button
                disabled={!isAvailable}
                onClick={() => setIsBookingModalOpen(true)}
                className="w-full bg-velora-gold hover:bg-velora-gold-hover text-velora-green-900 font-serif text-sm font-bold tracking-wider uppercase py-3.5 px-4 rounded-xl shadow-gold transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>{isAvailable ? "Reserve This Room" : "Dates Unavailable"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-[11px] text-velora-muted space-y-1 text-center">
                <p>✓ No booking fees or hidden charges</p>
                <p>✓ Instant confirmation with booking reference</p>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION I: SIMILAR ROOMS */}
        <div className="pt-12 border-t border-velora-border space-y-6">
          <h3 className="font-serif text-2xl sm:text-3xl text-velora-charcoal font-semibold">
            Similar Residences You May Love
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {similarRooms.map((simRoom) => (
              <Link
                key={simRoom.id}
                href={`/rooms/${simRoom.id}`}
                className="group bg-white rounded-2xl overflow-hidden border border-velora-border hover:border-velora-gold/50 shadow-sm transition-all block"
              >
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={simRoom.featuredImage}
                    alt={simRoom.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-velora-green-900/90 text-velora-gold text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                    {simRoom.category}
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-serif text-base font-semibold text-velora-charcoal group-hover:text-velora-green">
                      {simRoom.name}
                    </h4>
                    <span className="font-serif text-sm font-bold text-velora-green">
                      {formatCurrency(simRoom.basePrice)}
                    </span>
                  </div>
                  <p className="text-[11px] text-velora-muted line-clamp-1">
                    {simRoom.tagline}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
        >
          <button
            onClick={() => setLightboxOpen(false)}
            aria-label="Close fullscreen gallery viewer"
            className="absolute top-6 right-6 text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveImageIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
            }}
            aria-label="Previous image"
            className="absolute left-6 top-1/2 -translate-y-1/2 text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveImageIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1));
            }}
            aria-label="Next image"
            className="absolute right-6 top-1/2 -translate-y-1/2 text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div onClick={(e) => e.stopPropagation()} className="max-w-5xl max-h-[85vh] flex flex-col items-center">
            <img
              src={allImages[activeImageIndex]}
              alt={room.name}
              className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl"
            />
            <div className="mt-4 text-center text-white">
              <h4 className="font-serif text-lg font-medium text-velora-gold">
                {room.name} — Image {activeImageIndex + 1} of {allImages.length}
              </h4>
            </div>
          </div>
        </div>
      )}

      {/* Booking Flow Modal */}
      {isBookingModalOpen && (
        <BookingFlowModal
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
          preSelectedRoomTypeId={room.id}
          initialCheckIn={checkIn}
          initialCheckOut={checkOut}
          initialAdults={adults}
          initialChildren={children}
        />
      )}
    </div>
  );
}

