"use client";

import React, { useState, useMemo, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Filter,
  Users,
  Bed,
  Maximize2,
  Calendar,
  Sparkles,
  CheckCircle2,
  XCircle,
  SlidersHorizontal,
  ArrowRight,
  Search,
  Check,
} from "lucide-react";
import { useHotel } from "@/context/HotelContext";
import { formatCurrency, calculateNights } from "@/lib/utils";
import { BookingFlowModal } from "@/components/booking/BookingFlowModal";
import { Scale, X } from "lucide-react";

function RoomsPageContent() {
  const searchParams = useSearchParams();
  const { roomTypes, checkAvailability, formatPrice } = useHotel();

  // Search date inputs
  const initialCheckInParam = searchParams.get("checkIn") || "";
  const initialCheckOutParam = searchParams.get("checkOut") || "";
  const initialAdultsParam = Number(searchParams.get("adults")) || 2;
  const initialChildrenParam = Number(searchParams.get("children")) || 0;
  const initialRoomsParam = Number(searchParams.get("rooms")) || 1;

  const [checkIn, setCheckIn] = useState(initialCheckInParam || "");
  const [checkOut, setCheckOut] = useState(initialCheckOutParam || "");
  const [adults, setAdults] = useState(initialAdultsParam);
  const [children, setChildren] = useState(initialChildrenParam);
  const [roomsCount, setRoomsCount] = useState(initialRoomsParam);

  // Filters
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedBedType, setSelectedBedType] = useState<string>("All");
  const [maxPrice, setMaxPrice] = useState<number>(1500);
  const [selectedAmenity, setSelectedAmenity] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"recommended" | "price-asc" | "price-desc" | "size">("recommended");

  // Booking modal trigger
  const [bookingModalRoomId, setBookingModalRoomId] = useState<string | null>(null);

  // Side-by-Side Comparison state
  const [comparedRoomIds, setComparedRoomIds] = useState<string[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

  const toggleCompare = (id: string) => {
    if (comparedRoomIds.includes(id)) {
      setComparedRoomIds(comparedRoomIds.filter((item) => item !== id));
    } else {
      if (comparedRoomIds.length >= 3) {
        alert("You can compare up to 3 suites side-by-side.");
        return;
      }
      setComparedRoomIds([...comparedRoomIds, id]);
    }
  };

  // Run availability computation
  const availabilityQuery = useMemo(() => {
    if (!checkIn || !checkOut) {
      // If dates not set, default all to normal display
      return null;
    }
    return checkAvailability({
      checkIn,
      checkOut,
      adults,
      children,
    });
  }, [checkIn, checkOut, adults, children, checkAvailability]);

  // Categories list
  const categories = [
    "All",
    "Standard Rooms",
    "Deluxe Rooms",
    "Superior Rooms",
    "Junior Suites",
    "Executive Suites",
    "Presidential Suites",
    "Family Rooms",
    "Private Villas",
  ];

  // Filtered rooms
  const filteredRooms = useMemo(() => {
    return roomTypes
      .filter((rt) => {
        // Category filter
        if (selectedCategory !== "All" && rt.category !== selectedCategory) return false;

        // Bed type filter
        if (selectedBedType !== "All" && !rt.bedType.toLowerCase().includes(selectedBedType.toLowerCase())) return false;

        // Price filter
        if (rt.basePrice > maxPrice) return false;

        // Amenity filter
        if (selectedAmenity !== "All" && !rt.amenities.some((a) => a.toLowerCase().includes(selectedAmenity.toLowerCase()))) {
          return false;
        }

        // Occupancy filter
        if (rt.maxOccupancy < adults + children) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.basePrice - b.basePrice;
        if (sortBy === "price-desc") return b.basePrice - a.basePrice;
        if (sortBy === "size") return b.sizeSqFt - a.sizeSqFt;
        return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
      });
  }, [roomTypes, selectedCategory, selectedBedType, maxPrice, selectedAmenity, adults, children, sortBy]);

  return (
    <div className="bg-velora-ivory min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Page Banner Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-velora-gold uppercase tracking-[0.25em] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Accommodations Portfolio</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-velora-charcoal">
            Rooms, Suites &amp; Private Villas
          </h1>
          <p className="text-xs sm:text-sm text-velora-muted leading-relaxed font-light">
            Every residence has been engineered for peerless tranquility, featuring tactile natural materials, acoustics soundproofing, and bespoke amenities.
          </p>
        </div>

        {/* Live Date Search & Filter Toolbar */}
        <div className="bg-white p-5 rounded-2xl border border-velora-border shadow-sm space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-velora-charcoal/70 font-semibold mb-1">
                Check-in
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full bg-velora-ivory/60 text-xs px-3 py-2 rounded-lg border border-velora-border font-medium focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-velora-charcoal/70 font-semibold mb-1">
                Check-out
              </label>
              <input
                type="date"
                value={checkOut}
                min={checkIn}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full bg-velora-ivory/60 text-xs px-3 py-2 rounded-lg border border-velora-border font-medium focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-velora-charcoal/70 font-semibold mb-1">
                Guests
              </label>
              <div className="flex gap-2">
                <select
                  value={adults}
                  onChange={(e) => setAdults(Number(e.target.value))}
                  className="w-1/2 bg-velora-ivory/60 text-xs px-2 py-2 rounded-lg border border-velora-border font-medium focus:bg-white"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} Adult{n > 1 ? "s" : ""}
                    </option>
                  ))}
                </select>
                <select
                  value={children}
                  onChange={(e) => setChildren(Number(e.target.value))}
                  className="w-1/2 bg-velora-ivory/60 text-xs px-2 py-2 rounded-lg border border-velora-border font-medium focus:bg-white"
                >
                  {[0, 1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n} Child{n !== 1 ? "ren" : ""}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-velora-charcoal/70 font-semibold mb-1">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full bg-velora-ivory/60 text-xs px-3 py-2 rounded-lg border border-velora-border font-medium focus:bg-white"
              >
                <option value="recommended">Recommended &amp; Popular</option>
                <option value="price-asc">Price: Lowest first</option>
                <option value="price-desc">Price: Highest first</option>
                <option value="size">Size: Largest first</option>
              </select>
            </div>

            <div>
              <button
                type="button"
                onClick={() => {
                  // Instant availability refresh
                  if (!checkIn) {
                    const d = new Date();
                    d.setDate(d.getDate() + 1);
                    setCheckIn(d.toISOString().split("T")[0]);
                    const d2 = new Date();
                    d2.setDate(d2.getDate() + 4);
                    setCheckOut(d2.toISOString().split("T")[0]);
                  }
                }}
                className="w-full bg-velora-green hover:bg-velora-green-700 text-velora-ivory text-xs font-serif font-semibold tracking-wider py-2.5 px-4 rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Search className="w-3.5 h-3.5 text-velora-gold" />
                <span>Verify Dates</span>
              </button>
            </div>
          </div>

          {/* Category Chips Bar */}
          <div className="pt-2 border-t border-velora-border flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-[11px] text-velora-muted uppercase font-semibold shrink-0 mr-1 flex items-center gap-1">
              <Filter className="w-3 h-3 text-velora-gold" />
              Category:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs px-3 py-1.5 rounded-full transition-all shrink-0 font-medium ${
                  selectedCategory === cat
                    ? "bg-velora-green text-velora-ivory shadow-sm font-semibold"
                    : "bg-velora-ivory hover:bg-velora-border text-velora-charcoal/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Secondary Filter Row: Price slider & Amenities */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs">
            <div className="flex items-center gap-3">
              <span className="text-velora-charcoal font-medium shrink-0">
                Max Nightly Rate:
              </span>
              <input
                type="range"
                min={200}
                max={1500}
                step={50}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-velora-green cursor-pointer"
              />
              <span className="font-semibold text-velora-green shrink-0 font-serif">
                ${maxPrice}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-velora-charcoal font-medium shrink-0">Bed Type:</span>
              <select
                value={selectedBedType}
                onChange={(e) => setSelectedBedType(e.target.value)}
                className="bg-velora-ivory text-xs px-2.5 py-1 rounded border border-velora-border"
              >
                <option value="All">All Bed Configurations</option>
                <option value="King">King Beds</option>
                <option value="Queen">Queen Beds</option>
                <option value="Twin">Multiple Beds</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-velora-charcoal font-medium shrink-0">Feature:</span>
              <select
                value={selectedAmenity}
                onChange={(e) => setSelectedAmenity(e.target.value)}
                className="bg-velora-ivory text-xs px-2.5 py-1 rounded border border-velora-border"
              >
                <option value="All">All Amenities</option>
                <option value="Balcony">Private Balcony</option>
                <option value="Tub">Soaking Tub</option>
                <option value="Pool">Private Pool</option>
                <option value="Butler">Butler Service</option>
                <option value="Ocean">Ocean View</option>
              </select>
            </div>
          </div>
        </div>

        {/* Room Results List */}
        {filteredRooms.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-velora-border p-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-velora-ivory flex items-center justify-center mx-auto text-velora-muted">
              <XCircle className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-velora-charcoal">
              No Residences Match Your Selected Criteria
            </h3>
            <p className="text-xs text-velora-muted max-w-md mx-auto">
              Please adjust your guest count, price ceiling, or category filter to discover available suites.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSelectedBedType("All");
                setMaxPrice(1500);
                setSelectedAmenity("All");
                setAdults(2);
                setChildren(0);
              }}
              className="mt-2 bg-velora-green text-velora-ivory text-xs font-serif font-semibold px-5 py-2.5 rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between text-xs text-velora-muted px-1">
              <span>Showing {filteredRooms.length} luxury accommodation choices</span>
              {checkIn && checkOut && (
                <span className="text-velora-green font-medium">
                  Dates checked: {checkIn} &rarr; {checkOut} ({calculateNights(checkIn, checkOut)} nights)
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredRooms.map((room) => {
                // If dates were supplied, check real-time availability counts
                const availObj = availabilityQuery?.availableRoomTypes.find((r) => r.id === room.id);
                const hasDateContext = Boolean(availabilityQuery);
                const availableCount = availObj?.availableRoomsCount ?? 2;
                const isSoldOut = hasDateContext && availableCount < roomsCount;

                return (
                  <div
                    key={room.id}
                    className="group bg-white rounded-2xl overflow-hidden border border-velora-border hover:border-velora-gold/50 shadow-sm hover:shadow-luxury transition-all duration-300 flex flex-col justify-between"
                  >
                    {/* Image Area */}
                    <div className="relative h-72 overflow-hidden bg-velora-green-900">
                      <img
                        src={room.featuredImage}
                        alt={room.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="bg-velora-green-900/90 text-velora-gold text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full border border-velora-gold/30 backdrop-blur-md">
                          {room.category}
                        </span>
                        {room.isPopular && (
                          <span className="bg-velora-gold text-velora-green-900 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                            Popular Choice
                          </span>
                        )}
                      </div>

                      {/* Live Inventory Status Pill & Compare */}
                      <div className="absolute top-4 right-4 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleCompare(room.id);
                          }}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase backdrop-blur-md flex items-center gap-1 border transition-all ${
                            comparedRoomIds.includes(room.id)
                              ? "bg-velora-gold text-velora-green-950 border-white shadow-md"
                              : "bg-black/50 text-white/90 border-white/30 hover:bg-black/70"
                          }`}
                        >
                          <Scale className="w-3 h-3" />
                          <span>{comparedRoomIds.includes(room.id) ? "Comparing" : "Compare"}</span>
                        </button>

                        {isSoldOut ? (
                          <span className="bg-red-900/90 text-red-200 text-[10px] font-semibold px-2.5 py-1 rounded-full border border-red-500/40 backdrop-blur-md">
                            Sold Out
                          </span>
                        ) : hasDateContext ? (
                          <span className="bg-emerald-950/90 text-emerald-300 text-[10px] font-medium px-2.5 py-1 rounded-full border border-emerald-500/40 backdrop-blur-md flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                            {availableCount} Available
                          </span>
                        ) : (
                          <span className="bg-white/80 text-velora-charcoal text-[10px] font-medium px-2.5 py-1 rounded-full backdrop-blur-md">
                            Available to Book
                          </span>
                        )}
                      </div>

                      {/* Pricing Tag */}
                      <div className="absolute bottom-4 left-4 text-white">
                        <span className="text-[10px] uppercase tracking-wider text-velora-ivory/70 block">
                          Starting From
                        </span>
                        <div className="flex items-baseline gap-1">
                          <span className="font-serif text-3xl font-bold text-velora-gold">
                            {formatPrice(room.basePrice)}
                          </span>
                          <span className="text-xs text-velora-ivory/70">/ night</span>
                        </div>
                      </div>
                    </div>

                    {/* Room Details Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <h3 className="font-serif text-2xl font-medium text-velora-charcoal group-hover:text-velora-green transition-colors">
                          {room.name}
                        </h3>
                        <p className="text-xs text-velora-charcoal/70 line-clamp-2 leading-relaxed font-light">
                          {room.longDescription || room.description}
                        </p>
                      </div>

                      {/* Room Spec Badges */}
                      <div className="grid grid-cols-3 gap-2 py-3 border-y border-velora-border/70 text-[11px] text-velora-charcoal/80">
                        <div className="flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-velora-gold shrink-0" />
                          <span>Max {room.maxOccupancy} Guests</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Maximize2 className="w-3.5 h-3.5 text-velora-gold shrink-0" />
                          <span>{room.sizeSqFt} sq ft</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Bed className="w-3.5 h-3.5 text-velora-gold shrink-0" />
                          <span className="truncate">{room.bedType}</span>
                        </div>
                      </div>

                      {/* Amenities checklist */}
                      <div className="grid grid-cols-2 gap-1.5 pt-1">
                        {room.amenities.slice(0, 4).map((a, i) => (
                          <div key={i} className="flex items-center gap-1.5 text-[11px] text-velora-muted">
                            <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                            <span className="truncate">{a}</span>
                          </div>
                        ))}
                      </div>

                      {/* CTAs */}
                      <div className="pt-2 grid grid-cols-2 gap-3">
                        <Link
                          href={`/rooms/${room.id}`}
                          className="w-full text-center py-2.5 px-3 rounded-lg border border-velora-green/30 text-velora-green hover:bg-velora-green hover:text-white text-xs font-serif font-semibold tracking-wider transition-all"
                        >
                          View Details &amp; Gallery
                        </Link>

                        <button
                          disabled={isSoldOut}
                          onClick={() => setBookingModalRoomId(room.id)}
                          className="w-full py-2.5 px-3 rounded-lg bg-velora-gold hover:bg-velora-gold-hover text-velora-green-900 text-xs font-serif font-semibold tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-sm disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{isSoldOut ? "Sold Out" : "Check & Book"}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

        {/* Booking Flow Modal */}
        {bookingModalRoomId && (
          <BookingFlowModal
            isOpen={Boolean(bookingModalRoomId)}
            onClose={() => setBookingModalRoomId(null)}
            preSelectedRoomTypeId={bookingModalRoomId}
            initialCheckIn={checkIn}
            initialCheckOut={checkOut}
            initialAdults={adults}
            initialChildren={children}
          />
        )}

        {/* Floating Comparison Drawer Bar */}
        {comparedRoomIds.length > 0 && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-velora-green-950 text-velora-ivory border border-velora-gold/50 shadow-2xl rounded-full px-5 py-3 flex items-center gap-4 animate-in slide-in-from-bottom-4 duration-300 backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs">
              <Scale className="w-4 h-4 text-velora-gold" />
              <span className="font-medium">
                {comparedRoomIds.length} {comparedRoomIds.length === 1 ? "Suite" : "Suites"} Selected
              </span>
              <span className="text-velora-ivory/50 hidden sm:inline">(max 3)</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsCompareModalOpen(true)}
                className="bg-velora-gold hover:bg-velora-gold-hover text-velora-green-950 px-4 py-1.5 rounded-full text-xs font-serif font-bold uppercase tracking-wider transition-all"
              >
                Compare Side-by-Side &rarr;
              </button>
              <button
                onClick={() => setComparedRoomIds([])}
                className="text-velora-ivory/60 hover:text-white text-xs underline px-1"
              >
                Clear
              </button>
            </div>
          </div>
        )}

        {/* Side-by-Side Suite Comparison Modal */}
        {isCompareModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-velora-ivory text-velora-charcoal max-w-5xl w-full rounded-3xl shadow-2xl border border-velora-gold/40 overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
              {/* Modal Header */}
              <div className="bg-velora-green-900 text-velora-ivory p-6 flex items-center justify-between border-b border-velora-gold/30">
                <div>
                  <span className="text-velora-gold text-xs uppercase tracking-[0.25em] font-semibold block">
                    Accommodation Analysis
                  </span>
                  <h3 className="font-serif text-2xl">Side-by-Side Residence Comparison</h3>
                </div>
                <button
                  onClick={() => setIsCompareModalOpen(false)}
                  className="text-velora-ivory/60 hover:text-white p-2 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Comparison Grid */}
              <div className="p-6 overflow-y-auto flex-1">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {comparedRoomIds.map((id) => {
                    const room = roomTypes.find((r) => r.id === id);
                    if (!room) return null;

                    return (
                      <div
                        key={room.id}
                        className="bg-white rounded-2xl border border-velora-border overflow-hidden shadow-sm flex flex-col justify-between"
                      >
                        <div>
                          <div className="relative h-44">
                            <img
                              src={room.featuredImage}
                              alt={room.name}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute top-3 left-3 bg-velora-green-900/90 text-velora-gold text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
                              {room.category}
                            </div>
                          </div>

                          <div className="p-5 space-y-4">
                            <div>
                              <h4 className="font-serif text-xl font-medium text-velora-green-900">
                                {room.name}
                              </h4>
                              <div className="flex items-baseline gap-1 mt-1">
                                <span className="font-serif text-2xl font-bold text-velora-gold">
                                  {formatPrice(room.basePrice)}
                                </span>
                                <span className="text-xs text-velora-charcoal/60">/ night</span>
                              </div>
                            </div>

                            <div className="space-y-2 border-t border-velora-border pt-3 text-xs text-velora-charcoal/80">
                              <div className="flex justify-between py-1 border-b border-velora-border/40">
                                <span className="text-velora-charcoal/60">Living Space</span>
                                <span className="font-medium">{room.sizeSqFt} sq ft ({Math.round(room.sizeSqFt * 0.0929)} m²)</span>
                              </div>
                              <div className="flex justify-between py-1 border-b border-velora-border/40">
                                <span className="text-velora-charcoal/60">Occupancy</span>
                                <span className="font-medium">Max {room.maxOccupancy} Guests</span>
                              </div>
                              <div className="flex justify-between py-1 border-b border-velora-border/40">
                                <span className="text-velora-charcoal/60">Bedding Layout</span>
                                <span className="font-medium">{room.bedType}</span>
                              </div>
                              <div className="flex justify-between py-1 border-b border-velora-border/40">
                                <span className="text-velora-charcoal/60">Orientation / View</span>
                                <span className="font-medium">Ocean &amp; Botanical Gardens</span>
                              </div>
                            </div>

                            <div>
                              <span className="text-[10px] uppercase tracking-wider font-semibold text-velora-green-900 block mb-1.5">
                                Key Inclusions:
                              </span>
                              <div className="space-y-1">
                                {room.amenities.slice(0, 6).map((a, i) => (
                                  <div key={i} className="flex items-center gap-1.5 text-[11px] text-velora-charcoal/70">
                                    <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                                    <span>{a}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="p-5 pt-0 space-y-2">
                          <button
                            onClick={() => {
                              setIsCompareModalOpen(false);
                              setBookingModalRoomId(room.id);
                            }}
                            className="w-full py-2.5 bg-velora-gold hover:bg-velora-gold-hover text-velora-green-900 font-serif font-bold text-xs uppercase tracking-wider rounded-xl transition-colors"
                          >
                            Book {room.name}
                          </button>
                          <button
                            onClick={() => toggleCompare(room.id)}
                            className="w-full text-center text-[11px] text-velora-charcoal/50 hover:text-red-600 transition-colors py-1"
                          >
                            Remove from comparison
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
    </div>
  );
}

export default function RoomsPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center font-serif text-velora-green">Loading residences...</div>}>
      <RoomsPageContent />
    </Suspense>
  );
}
