"use client";

import React, { useState } from "react";
import {
  CreditCard,
  DollarSign,
  Printer,
  CheckCircle2,
  XCircle,
  Filter,
  Search,
  ArrowUpRight,
  Receipt,
  Sparkles,
} from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { useHotel } from "@/context/HotelContext";
import { PaymentStatus } from "@/types";
import { formatCurrency, formatDateDisplay } from "@/lib/utils";

export default function PaymentsAdminPage() {
  const { reservations, updateReservationStatus } = useHotel();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("All");
  const [selectedReceipt, setSelectedReceipt] = useState<(typeof reservations)[0] | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const filtered = reservations.filter((r) => {
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      const refMatch = r.bookingReference.toLowerCase().includes(term);
      const guestMatch = `${r.guest.firstName} ${r.guest.lastName}`.toLowerCase().includes(term);
      if (!refMatch && !guestMatch) return false;
    }
    if (filterStatus !== "All" && r.paymentStatus !== filterStatus) return false;
    return true;
  });

  const totalCollected = reservations
    .filter((r) => r.paymentStatus === "Paid")
    .reduce((sum, r) => sum + (r.pricing?.grandTotal || 0), 0);

  const totalDeposits = reservations
    .filter((r) => r.paymentStatus === "Deposit Paid")
    .reduce((sum, r) => sum + (r.pricing?.depositRequired || 0), 0);

  const totalPending = reservations
    .filter((r) => r.paymentStatus === "Unpaid")
    .reduce((sum, r) => sum + (r.pricing?.grandTotal || 0), 0);

  const handleMarkAsPaid = (resId: string) => {
    updateReservationStatus(resId, undefined as any, "Paid", "Front desk confirmed cash/card receipt");
    setToast("Payment status updated to Paid.");
    setTimeout(() => setToast(null), 3000);
  };

  const handleRecordRefund = (resId: string) => {
    updateReservationStatus(resId, "Cancelled", "Refunded", "Refund processed by finance staff");
    setToast("Refund recorded and booking updated to Refunded.");
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="space-y-6 pb-12">
      <AdminHeader
        title="Payments, Invoicing &amp; Folios"
        subtitle="Audit payment gateways, record offline desk receipts, process refunds, and generate guest invoices."
      />

      <div className="px-6 space-y-4 max-w-7xl mx-auto">
        {toast && (
          <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        {/* Financial KPI Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-velora-border shadow-sm space-y-1">
            <span className="text-[11px] font-semibold text-velora-muted uppercase tracking-wider">
              Settled &amp; Paid In Full
            </span>
            <div className="font-serif text-3xl font-bold text-emerald-700">
              {formatCurrency(totalCollected)}
            </div>
            <p className="text-[11px] text-velora-muted">From verified online &amp; terminal payments</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-velora-border shadow-sm space-y-1">
            <span className="text-[11px] font-semibold text-velora-muted uppercase tracking-wider">
              Active Deposit Holds
            </span>
            <div className="font-serif text-3xl font-bold text-velora-gold-dark">
              {formatCurrency(totalDeposits)}
            </div>
            <p className="text-[11px] text-velora-muted">25% guaranteed arrival deposits</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-velora-border shadow-sm space-y-1">
            <span className="text-[11px] font-semibold text-velora-muted uppercase tracking-wider">
              Unsettled Balances
            </span>
            <div className="font-serif text-3xl font-bold text-amber-600">
              {formatCurrency(totalPending)}
            </div>
            <p className="text-[11px] text-velora-muted">Due at check-in reception</p>
          </div>
        </div>

        {/* Filters Toolbar */}
        <div className="bg-white p-4 rounded-2xl border border-velora-border shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-velora-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search reference or guest..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-velora-ivory/60 text-xs pl-9 pr-4 py-2 rounded-lg border border-velora-border focus:bg-white focus:outline-none focus:border-velora-green"
            />
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-velora-muted font-medium">Payment Status:</span>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-velora-ivory px-3 py-1.5 rounded-lg border border-velora-border"
            >
              <option value="All">All Transactions</option>
              <option value="Paid">Paid</option>
              <option value="Deposit Paid">Deposit Paid</option>
              <option value="Unpaid">Unpaid</option>
              <option value="Refunded">Refunded</option>
            </select>
          </div>
        </div>

        {/* Payments Table */}
        <div className="bg-white rounded-2xl border border-velora-border shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-velora-ivory/80 text-velora-charcoal/80 uppercase font-semibold text-[10px] tracking-wider border-b border-velora-border">
                  <th className="py-3 px-4">Booking Ref</th>
                  <th className="py-3 px-4">Guest</th>
                  <th className="py-3 px-4">Method</th>
                  <th className="py-3 px-4">Stay Amount</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Date Recorded</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-velora-border/60">
                {filtered.map((r) => (
                  <tr key={r.id} className="hover:bg-velora-ivory/40 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-velora-green">
                      {r.bookingReference}
                    </td>
                    <td className="py-3 px-4 font-semibold text-velora-charcoal">
                      {r.guest.firstName} {r.guest.lastName}
                    </td>
                    <td className="py-3 px-4 uppercase text-[10px] font-medium text-velora-muted">
                      {r.paymentMethod.replace("_", " ")}
                    </td>
                    <td className="py-3 px-4 font-serif font-bold text-velora-green">
                      {formatCurrency(r.pricing.grandTotal)}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                          r.paymentStatus === "Paid"
                            ? "bg-emerald-100 text-emerald-800"
                            : r.paymentStatus === "Deposit Paid"
                            ? "bg-velora-gold/20 text-velora-gold-dark"
                            : r.paymentStatus === "Refunded"
                            ? "bg-purple-100 text-purple-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {r.paymentStatus}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-velora-muted">{r.createdAt.split("T")[0]}</td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button
                        onClick={() => setSelectedReceipt(r)}
                        className="text-xs text-velora-green hover:underline font-semibold"
                        title="Print Guest Folio Receipt"
                      >
                        Receipt
                      </button>
                      {r.paymentStatus === "Unpaid" && (
                        <button
                          onClick={() => handleMarkAsPaid(r.id)}
                          className="text-[11px] bg-emerald-600 text-white px-2 py-1 rounded font-medium hover:bg-emerald-700"
                        >
                          Mark Paid
                        </button>
                      )}
                      {r.paymentStatus === "Paid" && r.bookingStatus !== "Cancelled" && (
                        <button
                          onClick={() => handleRecordRefund(r.id)}
                          className="text-[11px] text-red-600 hover:underline"
                        >
                          Refund
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Printable Receipt Modal */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 print-container">
            <div className="flex items-center justify-between border-b border-velora-border pb-3 no-print">
              <span className="font-serif text-lg font-bold">Guest Folio &amp; Invoice</span>
              <button
                onClick={() => setSelectedReceipt(null)}
                className="text-velora-muted p-1"
              >
                Close
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="flex justify-between items-baseline">
                <div>
                  <h4 className="font-serif text-xl font-bold text-velora-green">
                    VELORA HOTELS &amp; RESORTS
                  </h4>
                  <p className="text-[10px] text-velora-muted">142 Emerald Coast Blvd, Azure Bay</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase text-velora-muted block">Invoice Ref</span>
                  <span className="font-mono font-bold">{selectedReceipt.bookingReference}</span>
                </div>
              </div>

              <div className="bg-velora-ivory/60 p-3 rounded-lg space-y-1">
                <p><strong>Billed To:</strong> {selectedReceipt.guest.firstName} {selectedReceipt.guest.lastName}</p>
                <p><strong>Stay:</strong> {selectedReceipt.roomTypeName} ({selectedReceipt.checkInDate} to {selectedReceipt.checkOutDate})</p>
                <p><strong>Payment Status:</strong> {selectedReceipt.paymentStatus} ({selectedReceipt.paymentMethod})</p>
              </div>

              <div className="space-y-2 border-t border-velora-border pt-2">
                <div className="flex justify-between">
                  <span>Room Charges ({selectedReceipt.pricing.nights} Nights)</span>
                  <span>{formatCurrency(selectedReceipt.pricing.subtotalNights)}</span>
                </div>
                {selectedReceipt.pricing.extrasTotal > 0 && (
                  <div className="flex justify-between">
                    <span>Selected Services &amp; Extras</span>
                    <span>{formatCurrency(selectedReceipt.pricing.extrasTotal)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Taxes &amp; Surcharges (12%)</span>
                  <span>{formatCurrency(selectedReceipt.pricing.taxesAndFees)}</span>
                </div>
                <div className="border-t border-velora-border pt-2 flex justify-between font-serif text-base font-bold text-velora-green">
                  <span>Total Settled</span>
                  <span>{formatCurrency(selectedReceipt.pricing.grandTotal)}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-velora-border no-print">
              <button
                onClick={() => window.print()}
                className="bg-velora-green text-velora-ivory text-xs px-4 py-2 rounded-lg font-semibold flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5 text-velora-gold" />
                <span>Print Official Receipt</span>
              </button>
              <button
                onClick={() => setSelectedReceipt(null)}
                className="px-4 py-2 text-xs font-medium text-velora-muted"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

