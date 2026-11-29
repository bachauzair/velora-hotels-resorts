"use client";

import React, { useState } from "react";
import {
  Search,
  Filter,
  Eye,
  CheckCircle2,
  XCircle,
  Calendar,
  User,
  Printer,
  Edit3,
  DollarSign,
  ArrowRight,
  Shield,
  X,
} from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { useHotel } from "@/context/HotelContext";
import { Reservation, BookingStatus, PaymentStatus } from "@/types";
import { formatCurrency, formatDateDisplay } from "@/lib/utils";

export default function ReservationsAdminPage() {
  const {
    reservations,
    physicalRooms,
    updateReservationStatus,
    assignRoomToReservation,
  } = useHotel();

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [paymentFilter, setPaymentFilter] = useState<string>("All");
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);

  // Edit modal state
  const [editStatus, setEditStatus] = useState<BookingStatus>("Confirmed");
  const [editPaymentStatus, setEditPaymentStatus] = useState<PaymentStatus>("Paid");
  const [editRoomId, setEditRoomId] = useState<string>("");
  const [staffNote, setStaffNote] = useState<string>("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Filtered reservations
  const filteredReservations = reservations.filter((r) => {
    // Search
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      const refMatch = r.bookingReference.toLowerCase().includes(term);
      const nameMatch = `${r.guest.firstName} ${r.guest.lastName}`.toLowerCase().includes(term);
      const emailMatch = r.guest.email.toLowerCase().includes(term);
      if (!refMatch && !nameMatch && !emailMatch) return false;
    }

    // Status filter
    if (statusFilter !== "All" && r.bookingStatus !== statusFilter) return false;

    // Payment status filter
    if (paymentFilter !== "All" && r.paymentStatus !== paymentFilter) return false;

    return true;
  });

  const handleOpenDetailModal = (r: Reservation) => {
    setSelectedReservation(r);
    setEditStatus(r.bookingStatus);
    setEditPaymentStatus(r.paymentStatus);
    setEditRoomId(r.physicalRoomId || "");
    setStaffNote("");
  };

  const handleSaveReservationChanges = () => {
    if (!selectedReservation) return;

    // Update status & notes
    updateReservationStatus(
      selectedReservation.id,
      editStatus,
      editPaymentStatus,
      staffNote ? `[${new Date().toLocaleDateString()}] ${staffNote}` : undefined
    );

    // Reassign physical room if changed
    if (editRoomId && editRoomId !== selectedReservation.physicalRoomId) {
      assignRoomToReservation(selectedReservation.id, editRoomId);
    }

    setToastMessage(`Reservation ${selectedReservation.bookingReference} successfully updated.`);
    setTimeout(() => setToastMessage(null), 3500);
    setSelectedReservation(null);
  };

  return (
    <div className="space-y-6 pb-12">
      <AdminHeader
        title="Reservation Management"
        subtitle="Manage live reservations, check booking dates, reassign physical rooms, and audit payments."
      />

      <div className="px-6 space-y-4 max-w-7xl mx-auto">
        {toastMessage && (
          <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Filters & Search Toolbar */}
        <div className="bg-white p-4 rounded-2xl border border-velora-border shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-velora-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search reference, guest name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-velora-ivory/60 text-xs pl-9 pr-4 py-2 rounded-lg border border-velora-border focus:bg-white focus:outline-none focus:border-velora-green"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto text-xs">
            <div className="flex items-center gap-2">
              <span className="text-velora-muted font-medium">Status:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-velora-ivory px-3 py-1.5 rounded-lg border border-velora-border"
              >
                <option value="All">All Statuses</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Checked In">Checked In</option>
                <option value="Checked Out">Checked Out</option>
                <option value="Pending">Pending</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-velora-muted font-medium">Payment:</span>
              <select
                value={paymentFilter}
                onChange={(e) => setPaymentFilter(e.target.value)}
                className="bg-velora-ivory px-3 py-1.5 rounded-lg border border-velora-border"
              >
                <option value="All">All Payments</option>
                <option value="Paid">Paid</option>
                <option value="Deposit Paid">Deposit Paid</option>
                <option value="Unpaid">Unpaid</option>
                <option value="Refunded">Refunded</option>
              </select>
            </div>
          </div>
        </div>

        {/* Reservations Table */}
        <div className="bg-white rounded-2xl border border-velora-border shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-velora-ivory/80 text-velora-charcoal/80 uppercase font-semibold text-[10px] tracking-wider border-b border-velora-border">
                  <th className="py-3 px-4">Booking Ref</th>
                  <th className="py-3 px-4">Guest</th>
                  <th className="py-3 px-4">Residence &amp; Room</th>
                  <th className="py-3 px-4">Stay Dates</th>
                  <th className="py-3 px-4">Total Amount</th>
                  <th className="py-3 px-4">Booking Status</th>
                  <th className="py-3 px-4">Payment</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-velora-border/60">
                {filteredReservations.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-12 text-center text-velora-muted text-xs">
                      No reservations found matching the selected filter criteria.
                    </td>
                  </tr>
                ) : (
                  filteredReservations.map((res) => (
                    <tr key={res.id} className="hover:bg-velora-ivory/40 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-velora-green">
                        {res.bookingReference}
                      </td>
                      <td className="py-3 px-4">
                        <span className="font-semibold text-velora-charcoal block">
                          {res.guest.firstName} {res.guest.lastName}
                        </span>
                        <span className="text-[10px] text-velora-muted block">{res.guest.email}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="font-medium text-velora-charcoal block">{res.roomTypeName}</span>
                        <span className="text-[10px] text-velora-muted">
                          {res.physicalRoomNumber ? `Room ${res.physicalRoomNumber}` : "Not assigned"}
                        </span>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className="font-medium text-velora-charcoal block">
                          {res.checkInDate} &rarr; {res.checkOutDate}
                        </span>
                        <span className="text-[10px] text-velora-muted">
                          {res.pricing.nights} Night{res.pricing.nights > 1 ? "s" : ""}, {res.adults} Adults
                        </span>
                      </td>
                      <td className="py-3 px-4 font-serif font-bold text-velora-green">
                        {formatCurrency(res.pricing.grandTotal)}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase ${
                            res.bookingStatus === "Checked In"
                              ? "bg-emerald-100 text-emerald-800"
                              : res.bookingStatus === "Confirmed"
                              ? "bg-blue-100 text-blue-800"
                              : res.bookingStatus === "Cancelled"
                              ? "bg-red-100 text-red-800"
                              : res.bookingStatus === "Checked Out"
                              ? "bg-gray-100 text-gray-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {res.bookingStatus}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                            res.paymentStatus === "Paid"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-300"
                              : res.paymentStatus === "Deposit Paid"
                              ? "bg-velora-gold/20 text-velora-gold-dark border border-velora-gold/40"
                              : res.paymentStatus === "Refunded"
                              ? "bg-purple-50 text-purple-700 border border-purple-200"
                              : "bg-amber-50 text-amber-700 border border-amber-300"
                          }`}
                        >
                          {res.paymentStatus}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => handleOpenDetailModal(res)}
                          className="p-1.5 rounded-lg text-velora-green hover:bg-velora-green hover:text-white transition-colors"
                          title="View & Edit Reservation"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* DETAIL & EDIT MODAL */}
      {selectedReservation && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-6 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-velora-border pb-3">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-velora-gold font-bold">
                  Reservation Detail &amp; Operations
                </span>
                <h3 className="font-serif text-xl font-bold text-velora-charcoal">
                  Ref: {selectedReservation.bookingReference}
                </h3>
              </div>
              <button
                onClick={() => setSelectedReservation(null)}
                className="text-velora-muted hover:text-velora-charcoal p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Guest info strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-velora-ivory/60 p-3.5 rounded-xl text-xs">
              <div>
                <span className="text-velora-muted block text-[10px] uppercase">Guest</span>
                <span className="font-semibold">
                  {selectedReservation.guest.firstName} {selectedReservation.guest.lastName}
                </span>
                <span className="text-[10px] text-velora-muted block">{selectedReservation.guest.phone}</span>
              </div>
              <div>
                <span className="text-velora-muted block text-[10px] uppercase">Stay Duration</span>
                <span className="font-semibold">
                  {selectedReservation.checkInDate} &rarr; {selectedReservation.checkOutDate}
                </span>
                <span className="text-[10px] text-velora-muted block">
                  {selectedReservation.pricing.nights} Nights ({selectedReservation.adults} Adults)
                </span>
              </div>
              <div>
                <span className="text-velora-muted block text-[10px] uppercase">Total Charged</span>
                <span className="font-serif text-base font-bold text-velora-green block">
                  {formatCurrency(selectedReservation.pricing.grandTotal)}
                </span>
                <span className="text-[10px] text-velora-muted">Method: {selectedReservation.paymentMethod}</span>
              </div>
            </div>

            {/* Editable Controls */}
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-semibold text-velora-charcoal mb-1">
                    Booking Status
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as BookingStatus)}
                    className="w-full bg-velora-ivory text-xs px-3 py-2 rounded-lg border border-velora-border font-medium"
                  >
                    <option value="Confirmed">Confirmed</option>
                    <option value="Checked In">Checked In</option>
                    <option value="Checked Out">Checked Out</option>
                    <option value="Pending">Pending</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-semibold text-velora-charcoal mb-1">
                    Payment Status
                  </label>
                  <select
                    value={editPaymentStatus}
                    onChange={(e) => setEditPaymentStatus(e.target.value as PaymentStatus)}
                    className="w-full bg-velora-ivory text-xs px-3 py-2 rounded-lg border border-velora-border font-medium"
                  >
                    <option value="Paid">Paid</option>
                    <option value="Deposit Paid">Deposit Paid</option>
                    <option value="Unpaid">Unpaid</option>
                    <option value="Refunded">Refunded</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-semibold text-velora-charcoal mb-1">
                    Assign Physical Room
                  </label>
                  <select
                    value={editRoomId}
                    onChange={(e) => setEditRoomId(e.target.value)}
                    className="w-full bg-velora-ivory text-xs px-3 py-2 rounded-lg border border-velora-border font-medium"
                  >
                    <option value="">Unassigned</option>
                    {physicalRooms.map((pr) => (
                      <option key={pr.id} value={pr.id}>
                        Room {pr.roomNumber} ({pr.status})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-semibold text-velora-charcoal mb-1">
                  Internal Staff Operations Note
                </label>
                <textarea
                  rows={2}
                  value={staffNote}
                  onChange={(e) => setStaffNote(e.target.value)}
                  placeholder="E.g. VIP welcome card arranged, complimentary late check-out approved..."
                  className="w-full bg-velora-ivory text-xs p-2.5 rounded-lg border border-velora-border"
                />
              </div>

              {selectedReservation.internalStaffNotes && (
                <div className="p-3 bg-velora-ivory/40 rounded-lg border border-velora-border text-[11px] text-velora-charcoal/80 space-y-1">
                  <span className="font-semibold block text-velora-muted uppercase text-[9px]">
                    Internal Note History:
                  </span>
                  <p className="whitespace-pre-line">{selectedReservation.internalStaffNotes}</p>
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between pt-2 border-t border-velora-border">
              <button
                onClick={() => window.print()}
                className="text-xs text-velora-charcoal hover:text-velora-green flex items-center gap-1.5"
              >
                <Printer className="w-4 h-4 text-velora-gold" />
                <span>Print Confirmation</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedReservation(null)}
                  className="px-4 py-2 text-xs font-medium text-velora-muted hover:text-velora-charcoal"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveReservationChanges}
                  className="px-5 py-2 bg-velora-green hover:bg-velora-green-700 text-velora-ivory text-xs font-semibold rounded-lg shadow-sm"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

