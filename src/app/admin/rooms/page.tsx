"use client";

import React, { useState } from "react";
import {
  BedDouble,
  Plus,
  Edit,
  Sparkles,
  Wrench,
  CheckCircle2,
  X,
  Filter,
} from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { useHotel } from "@/context/HotelContext";
import { PhysicalRoom, RoomOperationalStatus, HousekeepingStatus } from "@/types";

export default function RoomsAdminPage() {
  const { physicalRooms, roomTypes, updatePhysicalRoomStatus, savePhysicalRoom } = useHotel();
  const [floorFilter, setFloorFilter] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [editingRoom, setEditingRoom] = useState<PhysicalRoom | null>(null);
  const [newRoomModalOpen, setNewRoomModalOpen] = useState(false);

  // Form states
  const [formRoomNumber, setFormRoomNumber] = useState("");
  const [formRoomTypeId, setFormRoomTypeId] = useState(roomTypes[0]?.id || "");
  const [formFloor, setFormFloor] = useState(1);
  const [formStatus, setFormStatus] = useState<RoomOperationalStatus>("Available");
  const [formHousekeepingStatus, setFormHousekeepingStatus] = useState<HousekeepingStatus>("Clean");

  const filtered = physicalRooms.filter((r) => {
    if (floorFilter !== "All" && String(r.floor) !== floorFilter) return false;
    if (statusFilter !== "All" && r.status !== statusFilter) return false;
    return true;
  });

  const handleOpenEdit = (room: PhysicalRoom) => {
    setEditingRoom(room);
    setFormRoomNumber(room.roomNumber);
    setFormRoomTypeId(room.roomTypeId);
    setFormFloor(room.floor);
    setFormStatus(room.status);
    setFormHousekeepingStatus(room.housekeepingStatus);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingRoom) {
      savePhysicalRoom({
        ...editingRoom,
        roomNumber: formRoomNumber,
        roomTypeId: formRoomTypeId,
        floor: Number(formFloor),
        status: formStatus,
        housekeepingStatus: formHousekeepingStatus,
      });
      setEditingRoom(null);
    } else {
      // New room
      savePhysicalRoom({
        id: `room-${Date.now()}`,
        roomNumber: formRoomNumber,
        roomTypeId: formRoomTypeId,
        floor: Number(formFloor),
        status: formStatus,
        housekeepingStatus: formHousekeepingStatus,
      });
      setNewRoomModalOpen(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <AdminHeader
        title="Physical Room Inventory"
        subtitle="Configure physical room units across floors, assign suite categories, and audit room readiness."
      />

      <div className="px-6 space-y-4 max-w-7xl mx-auto">
        {/* Controls Toolbar */}
        <div className="bg-white p-4 rounded-2xl border border-velora-border shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-velora-muted font-medium">Floor:</span>
              <select
                value={floorFilter}
                onChange={(e) => setFloorFilter(e.target.value)}
                className="bg-velora-ivory px-3 py-1.5 rounded-lg border border-velora-border"
              >
                <option value="All">All Floors</option>
                <option value="1">Floor 1 (Garden)</option>
                <option value="2">Floor 2</option>
                <option value="3">Floor 3</option>
                <option value="4">Floor 4</option>
                <option value="5">Floor 5 (Penthouse)</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-velora-muted font-medium">Status:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-velora-ivory px-3 py-1.5 rounded-lg border border-velora-border"
              >
                <option value="All">All Statuses</option>
                <option value="Available">Available</option>
                <option value="Occupied">Occupied</option>
                <option value="Cleaning">Cleaning</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>
          </div>

          <button
            onClick={() => {
              setEditingRoom(null);
              setFormRoomNumber(`${physicalRooms.length + 101}`);
              setFormRoomTypeId(roomTypes[0]?.id || "");
              setFormFloor(1);
              setFormStatus("Available");
              setFormHousekeepingStatus("Clean");
              setNewRoomModalOpen(true);
            }}
            className="bg-velora-green hover:bg-velora-green-700 text-velora-ivory text-xs font-semibold px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <Plus className="w-3.5 h-3.5 text-velora-gold" />
            <span>Add Physical Room</span>
          </button>
        </div>

        {/* Room Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((room) => {
            const rt = roomTypes.find((t) => t.id === room.roomTypeId);

            return (
              <div
                key={room.id}
                className="bg-white p-5 rounded-2xl border border-velora-border shadow-sm space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-2xl font-bold text-velora-charcoal">
                      Room {room.roomNumber}
                    </span>
                    <span
                      className={`text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full ${
                        room.status === "Occupied"
                          ? "bg-emerald-100 text-emerald-800"
                          : room.status === "Available"
                          ? "bg-blue-50 text-blue-700 border border-blue-200"
                          : room.status === "Maintenance"
                          ? "bg-red-100 text-red-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {room.status}
                    </span>
                  </div>

                  <h4 className="text-xs font-semibold text-velora-green mt-1">
                    {rt?.name || "Standard Room"}
                  </h4>
                  <p className="text-[11px] text-velora-muted">
                    Floor {room.floor} • Base Rate: ${rt?.basePrice || 250}/nt
                  </p>
                </div>

                <div className="pt-3 border-t border-velora-border flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-velora-muted">Cleaning:</span>
                    <span className="text-[11px] font-medium text-velora-charcoal">
                      {room.housekeepingStatus}
                    </span>
                  </div>

                  <button
                    onClick={() => handleOpenEdit(room)}
                    className="p-1 text-velora-muted hover:text-velora-green transition-colors"
                    title="Edit Room Details"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Edit / New Room Modal */}
      {(editingRoom || newRoomModalOpen) && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveEdit}
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-velora-border pb-3">
              <h3 className="font-serif text-lg font-bold">
                {editingRoom ? `Edit Physical Room ${editingRoom.roomNumber}` : "Add New Physical Room"}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setEditingRoom(null);
                  setNewRoomModalOpen(false);
                }}
                className="text-velora-muted p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[11px] uppercase font-semibold text-velora-muted mb-1">
                  Room Number
                </label>
                <input
                  type="text"
                  required
                  value={formRoomNumber}
                  onChange={(e) => setFormRoomNumber(e.target.value)}
                  className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border font-bold"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase font-semibold text-velora-muted mb-1">
                  Room Type / Category
                </label>
                <select
                  value={formRoomTypeId}
                  onChange={(e) => setFormRoomTypeId(e.target.value)}
                  className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border"
                >
                  {roomTypes.map((rt) => (
                    <option key={rt.id} value={rt.id}>
                      {rt.name} (${rt.basePrice}/nt)
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase font-semibold text-velora-muted mb-1">
                    Floor
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={formFloor}
                    onChange={(e) => setFormFloor(Number(e.target.value))}
                    className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-semibold text-velora-muted mb-1">
                    Operational Status
                  </label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as RoomOperationalStatus)}
                    className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border"
                  >
                    <option value="Available">Available</option>
                    <option value="Occupied">Occupied</option>
                    <option value="Cleaning">Cleaning</option>
                    <option value="Maintenance">Maintenance</option>
                    <option value="Out of Service">Out of Service</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase font-semibold text-velora-muted mb-1">
                  Housekeeping Status
                </label>
                <select
                  value={formHousekeepingStatus}
                  onChange={(e) => setFormHousekeepingStatus(e.target.value as HousekeepingStatus)}
                  className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border"
                >
                  <option value="Clean">Clean</option>
                  <option value="Dirty">Dirty</option>
                  <option value="Cleaning">Cleaning in progress</option>
                  <option value="Inspected">Inspected (Ready)</option>
                  <option value="Maintenance Required">Maintenance Required</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-velora-border">
              <button
                type="button"
                onClick={() => {
                  setEditingRoom(null);
                  setNewRoomModalOpen(false);
                }}
                className="px-4 py-2 text-xs font-medium text-velora-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-velora-green text-velora-ivory text-xs font-semibold rounded-lg"
              >
                Save Room
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

