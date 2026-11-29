"use client";

import React, { useState } from "react";
import {
  Wrench,
  AlertTriangle,
  Plus,
  CheckCircle2,
  Clock,
  User,
  ShieldAlert,
  ArrowRight,
  X,
} from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { useHotel } from "@/context/HotelContext";
import { MaintenanceTask, MaintenancePriority } from "@/types";

export default function MaintenanceAdminPage() {
  const {
    maintenanceTasks,
    physicalRooms,
    createMaintenanceTask,
    updateMaintenanceStatus,
  } = useHotel();

  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // New issue form states
  const [selectedRoomId, setSelectedRoomId] = useState(physicalRooms[0]?.id || "");
  const [issueTitle, setIssueTitle] = useState("");
  const [issueDescription, setIssueDescription] = useState("");
  const [priority, setPriority] = useState<MaintenancePriority>("Medium");

  const handleCreateIssue = (e: React.FormEvent) => {
    e.preventDefault();
    const room = physicalRooms.find((r) => r.id === selectedRoomId);
    if (!room) return;

    createMaintenanceTask({
      roomId: room.id,
      roomNumber: room.roomNumber,
      title: issueTitle,
      description: issueDescription,
      priority,
      reportedBy: "Hotel Staff Front Desk",
    });

    setToast(
      `Maintenance ticket recorded for Room ${room.roomNumber}. Room inventory blocked from new reservations.`
    );
    setTimeout(() => setToast(null), 3500);
    setModalOpen(false);
    setIssueTitle("");
    setIssueDescription("");
  };

  const handleStatusUpdate = (taskId: string, newStatus: any) => {
    updateMaintenanceStatus(taskId, newStatus);
    setToast(`Maintenance task updated to "${newStatus}".`);
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="space-y-6 pb-12">
      <AdminHeader
        title="Engineering &amp; Maintenance Logs"
        subtitle="Report engineering tasks, assign repair technicians, and automatically block affected rooms from availability."
      />

      <div className="px-6 space-y-4 max-w-7xl mx-auto">
        {toast && (
          <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        <div className="bg-white p-4 rounded-2xl border border-velora-border shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-velora-muted">
            <ShieldAlert className="w-4 h-4 text-amber-600" />
            <span>
              Rooms under active maintenance (Reported, In Progress) are automatically excluded from the public booking engine.
            </span>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Report Maintenance Issue</span>
          </button>
        </div>

        {/* Task Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {maintenanceTasks.map((task) => (
            <div
              key={task.id}
              className="bg-white p-6 rounded-2xl border border-velora-border shadow-sm space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-xl font-bold text-velora-charcoal">
                    Room {task.roomNumber}
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                      task.priority === "Urgent"
                        ? "bg-red-100 text-red-800 border border-red-300"
                        : task.priority === "High"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {task.priority} Priority
                  </span>
                </div>

                <h4 className="text-sm font-semibold text-velora-charcoal">
                  {task.title}
                </h4>

                <p className="text-xs text-velora-muted leading-relaxed">
                  {task.description}
                </p>

                <div className="text-[11px] text-velora-charcoal/70 space-y-1 pt-1">
                  <div className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-velora-gold" />
                    <span>Technician: {task.assignedStaffName || "David Chen"}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-velora-muted">
                    <Clock className="w-3.5 h-3.5 text-velora-gold" />
                    <span>Reported: {task.reportedAt.split("T")[0]}</span>
                  </div>
                </div>
              </div>

              {/* Status Action Buttons */}
              <div className="pt-3 border-t border-velora-border flex items-center justify-between text-xs">
                <span
                  className={`font-semibold uppercase text-[10px] px-2 py-0.5 rounded ${
                    task.status === "Completed"
                      ? "bg-emerald-100 text-emerald-800"
                      : task.status === "In Progress"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {task.status}
                </span>

                {task.status !== "Completed" ? (
                  <button
                    onClick={() => handleStatusUpdate(task.id, "Completed")}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Mark Repaired</span>
                  </button>
                ) : (
                  <span className="text-emerald-700 text-[11px] font-medium">
                    ✓ Resolved &amp; Inventory Unblocked
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* New Maintenance Issue Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateIssue}
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-velora-border pb-3">
              <h3 className="font-serif text-lg font-bold">Report Maintenance Issue</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-velora-muted p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                  Affected Physical Room *
                </label>
                <select
                  value={selectedRoomId}
                  onChange={(e) => setSelectedRoomId(e.target.value)}
                  className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border font-semibold"
                >
                  {physicalRooms.map((pr) => (
                    <option key={pr.id} value={pr.id}>
                      Room {pr.roomNumber} (Status: {pr.status})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                  Issue Title *
                </label>
                <input
                  type="text"
                  required
                  value={issueTitle}
                  onChange={(e) => setIssueTitle(e.target.value)}
                  placeholder="E.g. AC Thermostat Coolant Fault"
                  className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border font-medium"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                  Priority Level
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as any)}
                  className="w-full bg-velora-ivory px-3 py-2 rounded-lg border border-velora-border"
                >
                  <option value="Low">Low (Cosmetic / Bulb)</option>
                  <option value="Medium">Medium (Plumbing / Slider)</option>
                  <option value="High">High (Climate Control)</option>
                  <option value="Urgent">Urgent (Safety / Out of Order)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-semibold text-velora-muted mb-1">
                  Detailed Issue Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={issueDescription}
                  onChange={(e) => setIssueDescription(e.target.value)}
                  placeholder="Describe the issue, symptoms, and parts required..."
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
                className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold rounded-lg shadow-sm"
              >
                Log Maintenance
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

