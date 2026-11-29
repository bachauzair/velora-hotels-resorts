"use client";

import React, { useState } from "react";
import {
  Sparkles,
  CheckCircle2,
  Clock,
  User,
  AlertCircle,
  Plus,
  Filter,
  Check,
  ShieldCheck,
} from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { useHotel } from "@/context/HotelContext";
import { HousekeepingTask, HousekeepingStatus } from "@/types";

export default function HousekeepingAdminPage() {
  const {
    housekeepingTasks,
    updateHousekeepingStatus,
    createHousekeepingTask,
    physicalRooms,
    staff,
  } = useHotel();

  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [newTaskModalOpen, setNewTaskModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // New task form states
  const [selectedRoomId, setSelectedRoomId] = useState(physicalRooms[0]?.id || "");
  const [taskType, setTaskType] = useState<"Checkout Clean" | "Daily Refresh" | "Deep Clean" | "Inspection">("Daily Refresh");
  const [priority, setPriority] = useState<"Low" | "Medium" | "High" | "Urgent">("Medium");
  const [notes, setNotes] = useState("");

  const filteredTasks = housekeepingTasks.filter((t) => {
    if (statusFilter !== "All" && t.status !== statusFilter) return false;
    return true;
  });

  const handleStatusChange = (taskId: string, newStatus: HousekeepingStatus) => {
    updateHousekeepingStatus(taskId, newStatus);
    setToast(`Task marked as ${newStatus}. Physical room status synchronized.`);
    setTimeout(() => setToast(null), 3000);
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    const room = physicalRooms.find((r) => r.id === selectedRoomId);
    if (!room) return;

    createHousekeepingTask({
      roomId: room.id,
      roomNumber: room.roomNumber,
      taskType,
      priority,
      notes,
    });

    setToast(`New housekeeping task created for Room ${room.roomNumber}.`);
    setTimeout(() => setToast(null), 3000);
    setNewTaskModalOpen(false);
    setNotes("");
  };

  return (
    <div className="space-y-6 pb-12">
      <AdminHeader
        title="Housekeeping &amp; Room Readiness"
        subtitle="Manage daily room cleanings, inspections, housekeeper staff assignments, and room sanitization."
      />

      <div className="px-6 space-y-4 max-w-7xl mx-auto">
        {toast && (
          <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        {/* Task Board Summary & Controls */}
        <div className="bg-white p-4 rounded-2xl border border-velora-border shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs">
            <span className="text-velora-muted font-medium">Filter Tasks:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-velora-ivory px-3 py-1.5 rounded-lg border border-velora-border"
            >
              <option value="All">All Statuses ({housekeepingTasks.length})</option>
              <option value="Dirty">Dirty</option>
              <option value="Cleaning">In Progress (Cleaning)</option>
              <option value="Clean">Clean (Pending Inspection)</option>
              <option value="Inspected">Inspected &amp; Ready</option>
              <option value="Maintenance Required">Maintenance Required</option>
            </select>
          </div>

          <button
            onClick={() => setNewTaskModalOpen(true)}
            className="bg-velora-green hover:bg-velora-green-700 text-velora-ivory text-xs font-semibold px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <Plus className="w-3.5 h-3.5 text-velora-gold" />
            <span>Dispatch Housekeeping Task</span>
          </button>
        </div>

        {/* Mobile-Friendly Task Cards List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className={`p-5 rounded-2xl border shadow-sm space-y-3 flex flex-col justify-between transition-all ${
                task.status === "Inspected"
                  ? "bg-white border-emerald-200"
                  : task.status === "Dirty"
                  ? "bg-white border-amber-300"
                  : task.status === "Cleaning"
                  ? "bg-white border-blue-200"
                  : "bg-white border-velora-border"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-serif text-2xl font-bold text-velora-charcoal">
                      Room {task.roomNumber}
                    </span>
                    <span
                      className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full ${
                        task.priority === "Urgent"
                          ? "bg-red-100 text-red-800"
                          : task.priority === "High"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {task.priority}
                    </span>
                  </div>

                  <span
                    className={`text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full ${
                      task.status === "Inspected"
                        ? "bg-emerald-100 text-emerald-800"
                        : task.status === "Clean"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-300"
                        : task.status === "Cleaning"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {task.status}
                  </span>
                </div>

                <h4 className="text-xs font-semibold text-velora-green mt-1">
                  {task.taskType}
                </h4>
                <p className="text-[11px] text-velora-charcoal/70 mt-1 leading-relaxed">
                  {task.notes || "Standard sanitization, linen replenishment, and room preparation."}
                </p>
                <div className="text-[10px] text-velora-muted flex items-center gap-1.5 mt-2">
                  <User className="w-3 h-3 text-velora-gold" />
                  <span>Assigned: {task.assignedStaffName || "Mateo Rodriguez"}</span>
                </div>
              </div>

              {/* Status Action Buttons */}
              <div className="pt-3 border-t border-velora-border flex items-center gap-1.5">
                {task.status === "Dirty" && (
                  <button
                    onClick={() => handleStatusChange(task.id, "Cleaning")}
                    className="w-full py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 text-xs font-medium rounded-lg"
                  >
                    Start Cleaning
                  </button>
                )}
                {task.status === "Cleaning" && (
                  <button
                    onClick={() => handleStatusChange(task.id, "Clean")}
                    className="w-full py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 text-xs font-medium rounded-lg"
                  >
                    Mark Clean
                  </button>
                )}
                {task.status === "Clean" && (
                  <button
                    onClick={() => handleStatusChange(task.id, "Inspected")}
                    className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-1 shadow-sm"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Inspect &amp; Ready</span>
                  </button>
                )}
                {task.status === "Inspected" && (
                  <span className="w-full text-center text-[11px] text-emerald-800 font-medium py-1">
                    ✓ Verified Ready for Arrival
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* New Housekeeping Task Modal */}
      {newTaskModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateTask}
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4"
          >
            <h3 className="font-serif text-lg font-bold text-velora-charcoal">
              Dispatch New Housekeeping Task
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                  Physical Room
                </label>
                <select
                  value={selectedRoomId}
                  onChange={(e) => setSelectedRoomId(e.target.value)}
                  className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border"
                >
                  {physicalRooms.map((pr) => (
                    <option key={pr.id} value={pr.id}>
                      Room {pr.roomNumber} (Status: {pr.status}, Cleanliness: {pr.housekeepingStatus})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                    Task Type
                  </label>
                  <select
                    value={taskType}
                    onChange={(e) => setTaskType(e.target.value as any)}
                    className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border"
                  >
                    <option value="Checkout Clean">Checkout Clean</option>
                    <option value="Daily Refresh">Daily Refresh</option>
                    <option value="Deep Clean">Deep Clean</option>
                    <option value="Inspection">Supervisor Inspection</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                    Priority
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent (Immediate Arrival)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                  Housekeeper Instructions / Special Notes
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="E.g. Extra feather pillows requested, replenish bath salts..."
                  className="w-full bg-velora-ivory p-2.5 rounded-lg border border-velora-border"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-velora-border">
              <button
                type="button"
                onClick={() => setNewTaskModalOpen(false)}
                className="px-4 py-2 text-xs font-medium text-velora-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-velora-green text-velora-ivory text-xs font-semibold rounded-lg shadow-sm"
              >
                Dispatch Task
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

