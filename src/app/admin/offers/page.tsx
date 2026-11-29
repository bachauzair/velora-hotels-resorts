"use client";

import React, { useState } from "react";
import { Gift, Plus, Edit2, Sparkles, CheckCircle2, X } from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { useHotel } from "@/context/HotelContext";
import { SpecialOffer } from "@/types";

export default function OffersAdminPage() {
  const { specialOffers, saveSpecialOffer } = useHotel();
  const [editingOffer, setEditingOffer] = useState<SpecialOffer | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Form states
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [discount, setDiscount] = useState(15);
  const [description, setDescription] = useState("");
  const [inclusionsText, setInclusionsText] = useState("");

  const handleOpenEdit = (offer: SpecialOffer) => {
    setEditingOffer(offer);
    setTitle(offer.title);
    setSubtitle(offer.subtitle);
    setDiscount(offer.discountPercentage || 15);
    setDescription(offer.description);
    setInclusionsText(offer.inclusions.join("\n"));
    setModalOpen(true);
  };

  const handleToggleActive = (offer: SpecialOffer) => {
    saveSpecialOffer({ ...offer, isActive: !offer.isActive });
    setToast(`Offer "${offer.title}" toggled.`);
    setTimeout(() => setToast(null), 2500);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: SpecialOffer = editingOffer
      ? {
          ...editingOffer,
          title,
          subtitle,
          discountPercentage: Number(discount),
          description,
          inclusions: inclusionsText.split("\n").filter(Boolean),
        }
      : {
          id: `offer-${Date.now()}`,
          title,
          subtitle,
          slug: title.toLowerCase().replace(/[^a-z0-9]/g, "-"),
          description,
          image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800",
          discountPercentage: Number(discount),
          validFrom: "2026-01-01",
          validTo: "2026-12-31",
          inclusions: inclusionsText.split("\n").filter(Boolean),
          terms: "Standard reservation terms apply.",
          isActive: true,
        };

    saveSpecialOffer(updated);
    setToast(`Package "${updated.title}" saved successfully.`);
    setTimeout(() => setToast(null), 3000);
    setModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12">
      <AdminHeader
        title="Promotional Packages &amp; Offers"
        subtitle="Manage signature rate bundles, seasonal percentage discounts, and package inclusions."
      />

      <div className="px-6 space-y-4 max-w-7xl mx-auto">
        {toast && (
          <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        <div className="flex justify-end">
          <button
            onClick={() => {
              setEditingOffer(null);
              setTitle("");
              setSubtitle("");
              setDiscount(15);
              setDescription("");
              setInclusionsText("");
              setModalOpen(true);
            }}
            className="bg-velora-green hover:bg-velora-green-700 text-velora-ivory text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 shadow-sm"
          >
            <Plus className="w-3.5 h-3.5 text-velora-gold" />
            <span>Create Promotional Package</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specialOffers.map((offer) => (
            <div
              key={offer.id}
              className="bg-white rounded-2xl border border-velora-border shadow-sm p-6 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="bg-velora-gold text-velora-green-900 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                    {offer.discountPercentage}% Savings
                  </span>
                  <button
                    onClick={() => handleToggleActive(offer)}
                    className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                      offer.isActive
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {offer.isActive ? "Active on Web" : "Disabled"}
                  </button>
                </div>

                <h4 className="font-serif text-lg font-bold text-velora-charcoal">{offer.title}</h4>
                <p className="text-xs text-velora-muted">{offer.subtitle}</p>
                <p className="text-xs text-velora-charcoal/80 leading-relaxed font-light">
                  {offer.description}
                </p>

                <div className="pt-2 text-[11px] text-velora-charcoal/70 space-y-1">
                  <span className="font-semibold block text-velora-charcoal">Inclusions:</span>
                  {offer.inclusions.slice(0, 3).map((inc, i) => (
                    <div key={i} className="truncate">• {inc}</div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-velora-border flex justify-end">
                <button
                  onClick={() => handleOpenEdit(offer)}
                  className="text-xs text-velora-green hover:underline flex items-center gap-1 font-semibold"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit Package</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSave}
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 text-xs"
          >
            <div className="flex items-center justify-between border-b border-velora-border pb-3">
              <h3 className="font-serif text-lg font-bold">
                {editingOffer ? "Edit Promotional Package" : "Create New Package"}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-velora-muted p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                Package Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="E.g. Coastal Serenity Retreat"
                className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border font-bold"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                  Tagline Subtitle
                </label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                  Discount (%)
                </label>
                <input
                  type="number"
                  min={5}
                  max={50}
                  value={discount}
                  onChange={(e) => setDiscount(Number(e.target.value))}
                  className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border font-bold"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                Description
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-velora-ivory p-2 rounded-lg border border-velora-border"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                Inclusions (One per line)
              </label>
              <textarea
                rows={3}
                value={inclusionsText}
                onChange={(e) => setInclusionsText(e.target.value)}
                placeholder="Free daily champagne breakfast&#10;Couple's 60-min massage&#10;Late checkout 3:00 PM"
                className="w-full bg-velora-ivory p-2 rounded-lg border border-velora-border font-mono text-[11px]"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-velora-border">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 text-xs font-medium text-velora-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-velora-green text-velora-ivory text-xs font-semibold rounded-lg"
              >
                Save Package
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

