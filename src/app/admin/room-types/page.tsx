"use client";

import React, { useState } from "react";
import {
  Layers,
  Plus,
  Edit2,
  Users,
  Bed,
  Maximize2,
  DollarSign,
  X,
  CheckCircle2,
} from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { useHotel } from "@/context/HotelContext";
import { RoomType } from "@/types";
import { formatCurrency } from "@/lib/utils";

export default function RoomTypesAdminPage() {
  const { roomTypes, saveRoomType } = useHotel();
  const [editingType, setEditingType] = useState<RoomType | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Form states
  const [formName, setFormName] = useState("");
  const [formCategory, setFormCategory] = useState("Deluxe Rooms");
  const [formBasePrice, setFormBasePrice] = useState(250);
  const [formWeekendPrice, setFormWeekendPrice] = useState(290);
  const [formSizeSqFt, setFormSizeSqFt] = useState(450);
  const [formMaxAdults, setFormMaxAdults] = useState(2);
  const [formMaxChildren, setFormMaxChildren] = useState(1);
  const [formBedType, setFormBedType] = useState("King Size Bed");
  const [formDescription, setFormDescription] = useState("");
  const [formFeaturedImage, setFormFeaturedImage] = useState("");

  const handleOpenEdit = (rt: RoomType) => {
    setEditingType(rt);
    setFormName(rt.name);
    setFormCategory(rt.category);
    setFormBasePrice(rt.basePrice);
    setFormWeekendPrice(rt.weekendPrice || rt.basePrice + 40);
    setFormSizeSqFt(rt.sizeSqFt);
    setFormMaxAdults(rt.maxAdults);
    setFormMaxChildren(rt.maxChildren);
    setFormBedType(rt.bedType);
    setFormDescription(rt.description);
    setFormFeaturedImage(rt.featuredImage);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: RoomType = editingType
      ? {
          ...editingType,
          name: formName,
          category: formCategory,
          basePrice: Number(formBasePrice),
          weekendPrice: Number(formWeekendPrice),
          sizeSqFt: Number(formSizeSqFt),
          maxAdults: Number(formMaxAdults),
          maxChildren: Number(formMaxChildren),
          maxOccupancy: Number(formMaxAdults) + Number(formMaxChildren),
          bedType: formBedType,
          description: formDescription,
          featuredImage: formFeaturedImage || editingType.featuredImage,
        }
      : {
          id: `rt-${Date.now()}`,
          name: formName,
          slug: formName.toLowerCase().replace(/[^a-z0-9]/g, "-"),
          category: formCategory,
          tagline: "Exclusive luxury residence",
          description: formDescription,
          longDescription: formDescription,
          basePrice: Number(formBasePrice),
          weekendPrice: Number(formWeekendPrice),
          sizeSqFt: Number(formSizeSqFt),
          maxAdults: Number(formMaxAdults),
          maxChildren: Number(formMaxChildren),
          maxOccupancy: Number(formMaxAdults) + Number(formMaxChildren),
          bedType: formBedType,
          numberOfBeds: 1,
          viewType: "Scenic Resort View",
          floorInfo: "Floor 2 & 3",
          featuredImage:
            formFeaturedImage ||
            "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200",
          images: [
            formFeaturedImage ||
              "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200",
          ],
          amenities: ["Free Wi-Fi", "Rain Shower", "Nespresso Machine", "Smart TV"],
        };

    saveRoomType(updated);
    setToast(`Room category "${updated.name}" saved successfully.`);
    setTimeout(() => setToast(null), 3000);
    setModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12">
      <AdminHeader
        title="Room Categories &amp; Rate Plans"
        subtitle="Configure suite descriptions, occupancy parameters, base pricing, and marketing imagery."
      />

      <div className="px-6 space-y-4 max-w-7xl mx-auto">
        {toast && (
          <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        <div className="flex items-center justify-between">
          <span className="text-xs text-velora-muted font-medium">
            {roomTypes.length} Configured Room Categories
          </span>
          <button
            onClick={() => {
              setEditingType(null);
              setFormName("");
              setFormCategory("Deluxe Rooms");
              setFormBasePrice(250);
              setFormWeekendPrice(290);
              setFormSizeSqFt(450);
              setFormMaxAdults(2);
              setFormMaxChildren(1);
              setFormBedType("King Size Bed");
              setFormDescription("");
              setFormFeaturedImage("");
              setModalOpen(true);
            }}
            className="bg-velora-green hover:bg-velora-green-700 text-velora-ivory text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 shadow-sm"
          >
            <Plus className="w-3.5 h-3.5 text-velora-gold" />
            <span>Create Room Type</span>
          </button>
        </div>

        {/* Categories Table / Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roomTypes.map((rt) => (
            <div
              key={rt.id}
              className="bg-white rounded-2xl border border-velora-border shadow-sm overflow-hidden flex flex-col justify-between"
            >
              <div className="h-44 overflow-hidden relative">
                <img src={rt.featuredImage} alt={rt.name} className="w-full h-full object-cover" />
                <span className="absolute top-3 left-3 bg-velora-green-900 text-velora-gold text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                  {rt.category}
                </span>
                <span className="absolute bottom-3 right-3 bg-white/90 text-velora-green text-xs font-bold font-serif px-2.5 py-1 rounded-lg backdrop-blur-md">
                  {formatCurrency(rt.basePrice)}/nt
                </span>
              </div>

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-serif text-lg font-bold text-velora-charcoal">{rt.name}</h4>
                  <p className="text-xs text-velora-muted line-clamp-2 mt-1">{rt.description}</p>
                </div>

                <div className="pt-3 border-t border-velora-border grid grid-cols-3 gap-2 text-[11px] text-velora-charcoal/80">
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3 text-velora-gold" />
                    <span>Max {rt.maxOccupancy}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Maximize2 className="w-3 h-3 text-velora-gold" />
                    <span>{rt.sizeSqFt} sq ft</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Bed className="w-3 h-3 text-velora-gold" />
                    <span className="truncate">{rt.bedType.split(" ")[0]}</span>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => handleOpenEdit(rt)}
                    className="text-xs text-velora-green hover:underline flex items-center gap-1 font-semibold"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Edit Category &amp; Pricing</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit / Create Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleSave}
            className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 my-8"
          >
            <div className="flex items-center justify-between border-b border-velora-border pb-3">
              <h3 className="font-serif text-lg font-bold">
                {editingType ? `Edit Category: ${editingType.name}` : "Create New Room Category"}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-velora-muted p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                    Room Type Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="E.g. Royal Horizon Suite"
                    className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                    Category Group
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border"
                  >
                    <option value="Standard Rooms">Standard Rooms</option>
                    <option value="Deluxe Rooms">Deluxe Rooms</option>
                    <option value="Superior Rooms">Superior Rooms</option>
                    <option value="Junior Suites">Junior Suites</option>
                    <option value="Executive Suites">Executive Suites</option>
                    <option value="Presidential Suites">Presidential Suites</option>
                    <option value="Family Rooms">Family Rooms</option>
                    <option value="Private Villas">Private Villas</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                    Base Nightly Rate ($ USD) *
                  </label>
                  <input
                    type="number"
                    required
                    min={50}
                    value={formBasePrice}
                    onChange={(e) => setFormBasePrice(Number(e.target.value))}
                    className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border font-bold font-serif text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                    Weekend Rate ($ USD)
                  </label>
                  <input
                    type="number"
                    min={50}
                    value={formWeekendPrice}
                    onChange={(e) => setFormWeekendPrice(Number(e.target.value))}
                    className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border font-bold font-serif text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                    Size (sq ft)
                  </label>
                  <input
                    type="number"
                    value={formSizeSqFt}
                    onChange={(e) => setFormSizeSqFt(Number(e.target.value))}
                    className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                    Max Adults
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={6}
                    value={formMaxAdults}
                    onChange={(e) => setFormMaxAdults(Number(e.target.value))}
                    className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                    Max Children
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={4}
                    value={formMaxChildren}
                    onChange={(e) => setFormMaxChildren(Number(e.target.value))}
                    className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                  Bedding Configuration
                </label>
                <input
                  type="text"
                  value={formBedType}
                  onChange={(e) => setFormBedType(e.target.value)}
                  placeholder="E.g. California King Bed"
                  className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                  Featured Image URL
                </label>
                <input
                  type="url"
                  value={formFeaturedImage}
                  onChange={(e) => setFormFeaturedImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                  Marketing Description
                </label>
                <textarea
                  rows={2}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Curated description of the guest experience..."
                  className="w-full bg-velora-ivory p-2.5 rounded-lg border border-velora-border"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-velora-border">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 text-xs font-medium text-velora-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-velora-green text-velora-ivory text-xs font-semibold rounded-lg shadow-sm"
              >
                Save Category
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

