"use client";

import React, { useState } from "react";
import { UserCheck, Plus, Edit2, Shield, Phone, Mail, CheckCircle2, X } from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { useHotel } from "@/context/HotelContext";
import { StaffMember, StaffRole } from "@/types";

export default function StaffAdminPage() {
  const { staff, saveStaff } = useHotel();
  const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<StaffRole>("Front Desk");
  const [department, setDepartment] = useState("Guest Services");

  const handleOpenEdit = (s: StaffMember) => {
    setEditingStaff(s);
    setName(s.name);
    setEmail(s.email);
    setPhone(s.phone);
    setRole(s.role);
    setDepartment(s.department);
    setModalOpen(true);
  };

  const handleToggleActive = (s: StaffMember) => {
    saveStaff({ ...s, isActive: !s.isActive });
    setToast(`Account status updated for ${s.name}.`);
    setTimeout(() => setToast(null), 2500);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: StaffMember = editingStaff
      ? { ...editingStaff, name, email, phone, role, department }
      : {
          id: `staff-${Date.now()}`,
          name,
          email,
          phone,
          role,
          department,
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400",
          isActive: true,
          joinedDate: new Date().toISOString().split("T")[0],
        };

    saveStaff(updated);
    setToast(`Staff member "${updated.name}" saved.`);
    setTimeout(() => setToast(null), 3000);
    setModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12">
      <AdminHeader
        title="Hotel Staff &amp; Access Roles"
        subtitle="Manage hotel personnel accounts, role-based operational permissions, and departmental assignments."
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
              setEditingStaff(null);
              setName("");
              setEmail("");
              setPhone("+1 (800) 835-0099");
              setRole("Front Desk");
              setDepartment("Guest Services");
              setModalOpen(true);
            }}
            className="bg-velora-green hover:bg-velora-green-700 text-velora-ivory text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 shadow-sm"
          >
            <Plus className="w-3.5 h-3.5 text-velora-gold" />
            <span>Add Staff Member</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {staff.map((member) => (
            <div
              key={member.id}
              className="bg-white p-6 rounded-2xl border border-velora-border shadow-sm space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-velora-gold/40 shrink-0">
                      <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-bold text-velora-charcoal">{member.name}</h4>
                      <span className="text-xs text-velora-gold-dark font-semibold block">{member.role}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleToggleActive(member)}
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                      member.isActive ? "bg-emerald-100 text-emerald-800" : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {member.isActive ? "Active" : "Disabled"}
                  </button>
                </div>

                <div className="space-y-1.5 text-xs text-velora-muted pt-1">
                  <p>Department: <strong className="text-velora-charcoal">{member.department}</strong></p>
                  <p>Email: <span className="text-velora-charcoal">{member.email}</span></p>
                  <p>Phone: <span className="text-velora-charcoal">{member.phone}</span></p>
                </div>
              </div>

              <div className="pt-3 border-t border-velora-border flex justify-end">
                <button
                  onClick={() => handleOpenEdit(member)}
                  className="text-xs text-velora-green hover:underline flex items-center gap-1 font-semibold"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit Profile</span>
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
                {editingStaff ? "Edit Staff Account" : "Add Staff Account"}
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
                Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border font-semibold"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                Work Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                  Assigned Role
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as StaffRole)}
                  className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border"
                >
                  <option value="Hotel Owner">Hotel Owner</option>
                  <option value="General Manager">General Manager</option>
                  <option value="Administrator">Administrator</option>
                  <option value="Front Desk">Front Desk</option>
                  <option value="Housekeeping">Housekeeping</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Accountant">Accountant</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                  Department
                </label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border"
                />
              </div>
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
                Save Staff
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

