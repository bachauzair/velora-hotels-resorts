import {
  RoomType,
  PhysicalRoom,
  Reservation,
  GuestProfile,
  StaffMember,
  HousekeepingTask,
  MaintenanceTask,
  SpecialOffer,
  HotelService,
  HotelSettings,
  RatePlan,
  ReservationExtra,
  BookingStatus,
  PaymentStatus,
  PaymentMethod,
  RoomOperationalStatus,
  HousekeepingStatus,
  MaintenancePriority,
} from "@/types";
import {
  initialHotelSettings,
  initialRatePlans,
  initialExtras,
  initialRoomTypes,
  initialPhysicalRooms,
  initialStaffMembers,
  initialGuestProfiles,
  initialReservations,
  initialHousekeepingTasks,
  initialMaintenanceTasks,
  initialSpecialOffers,
  initialHotelServices,
} from "@/data/seedData";
import { areDateRangesOverlapping, calculateNights, generateBookingReference } from "./utils";

const STORAGE_KEYS = {
  SETTINGS: "velora_hotel_settings",
  ROOM_TYPES: "velora_room_types",
  PHYSICAL_ROOMS: "velora_physical_rooms",
  RESERVATIONS: "velora_reservations",
  GUESTS: "velora_guest_profiles",
  STAFF: "velora_staff_members",
  HOUSEKEEPING: "velora_housekeeping_tasks",
  MAINTENANCE: "velora_maintenance_tasks",
  OFFERS: "velora_special_offers",
  SERVICES: "velora_hotel_services",
  CURRENT_USER: "velora_current_user",
};

// Safe LocalStorage helpers
function getItem<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (err) {
    console.warn(`Error reading localStorage key "${key}":`, err);
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    // Dispatch custom event for cross-component reactive updates
    window.dispatchEvent(new Event("velora_data_updated"));
  } catch (err) {
    console.warn(`Error writing localStorage key "${key}":`, err);
  }
}

export const VeloraDB = {
  // Initialization
  init: () => {
    if (typeof window === "undefined") return;
    if (!window.localStorage.getItem(STORAGE_KEYS.ROOM_TYPES)) {
      VeloraDB.resetToSeedData();
    }
  },

  resetToSeedData: () => {
    if (typeof window === "undefined") return;
    setItem(STORAGE_KEYS.SETTINGS, initialHotelSettings);
    setItem(STORAGE_KEYS.ROOM_TYPES, initialRoomTypes);
    setItem(STORAGE_KEYS.PHYSICAL_ROOMS, initialPhysicalRooms);
    setItem(STORAGE_KEYS.RESERVATIONS, initialReservations);
    setItem(STORAGE_KEYS.GUESTS, initialGuestProfiles);
    setItem(STORAGE_KEYS.STAFF, initialStaffMembers);
    setItem(STORAGE_KEYS.HOUSEKEEPING, initialHousekeepingTasks);
    setItem(STORAGE_KEYS.MAINTENANCE, initialMaintenanceTasks);
    setItem(STORAGE_KEYS.OFFERS, initialSpecialOffers);
    setItem(STORAGE_KEYS.SERVICES, initialHotelServices);
  },

  // Settings
  getSettings: (): HotelSettings => getItem(STORAGE_KEYS.SETTINGS, initialHotelSettings),
  updateSettings: (newSettings: Partial<HotelSettings>) => {
    const current = VeloraDB.getSettings();
    const updated = { ...current, ...newSettings };
    setItem(STORAGE_KEYS.SETTINGS, updated);
    return updated;
  },

  // Room Types
  getRoomTypes: (): RoomType[] => getItem(STORAGE_KEYS.ROOM_TYPES, initialRoomTypes),
  getRoomTypeById: (id: string): RoomType | undefined => {
    return VeloraDB.getRoomTypes().find((rt) => rt.id === id);
  },
  getRoomTypeBySlug: (slug: string): RoomType | undefined => {
    return VeloraDB.getRoomTypes().find((rt) => rt.slug === slug);
  },
  saveRoomType: (roomType: RoomType) => {
    const list = VeloraDB.getRoomTypes();
    const index = list.findIndex((rt) => rt.id === roomType.id);
    if (index >= 0) {
      list[index] = roomType;
    } else {
      list.push(roomType);
    }
    setItem(STORAGE_KEYS.ROOM_TYPES, list);
    return roomType;
  },

  // Physical Rooms
  getPhysicalRooms: (): PhysicalRoom[] => getItem(STORAGE_KEYS.PHYSICAL_ROOMS, initialPhysicalRooms),
  getPhysicalRoomById: (id: string): PhysicalRoom | undefined => {
    return VeloraDB.getPhysicalRooms().find((r) => r.id === id);
  },
  updatePhysicalRoomStatus: (
    roomId: string,
    status: RoomOperationalStatus,
    housekeepingStatus?: HousekeepingStatus
  ) => {
    const rooms = VeloraDB.getPhysicalRooms();
    const index = rooms.findIndex((r) => r.id === roomId);
    if (index >= 0) {
      rooms[index].status = status;
      if (housekeepingStatus) {
        rooms[index].housekeepingStatus = housekeepingStatus;
      }
      setItem(STORAGE_KEYS.PHYSICAL_ROOMS, rooms);
      return rooms[index];
    }
    return null;
  },
  savePhysicalRoom: (room: PhysicalRoom) => {
    const rooms = VeloraDB.getPhysicalRooms();
    const index = rooms.findIndex((r) => r.id === room.id);
    if (index >= 0) {
      rooms[index] = room;
    } else {
      rooms.push(room);
    }
    setItem(STORAGE_KEYS.PHYSICAL_ROOMS, rooms);
    return room;
  },

  // Rate Plans & Extras
  getRatePlans: (): RatePlan[] => initialRatePlans,
  getRatePlanById: (id: string): RatePlan | undefined => {
    return initialRatePlans.find((rp) => rp.id === id) || initialRatePlans[0];
  },
  getExtras: (): ReservationExtra[] => initialExtras,

  // Availability Algorithm
  checkAvailability: (params: {
    checkIn: string;
    checkOut: string;
    adults: number;
    children: number;
    roomTypeId?: string;
  }): {
    availableRoomTypes: Array<RoomType & { availableRoomsCount: number; assignedRoomCandidate?: PhysicalRoom }>;
    isAvailable: boolean;
  } => {
    const { checkIn, checkOut, adults, children, roomTypeId } = params;
    const totalGuests = Number(adults) + Number(children);
    const roomTypes = VeloraDB.getRoomTypes();
    const physicalRooms = VeloraDB.getPhysicalRooms();
    const reservations = VeloraDB.getReservations();
    const maintenanceTasks = VeloraDB.getMaintenanceTasks();

    // Filter active reservations that overlap with this stay period
    const overlappingReservations = reservations.filter((res) => {
      if (res.bookingStatus === "Cancelled") return false;
      return areDateRangesOverlapping(checkIn, checkOut, res.checkInDate, res.checkOutDate);
    });

    const bookedPhysicalRoomIds = new Set(
      overlappingReservations.map((res) => res.physicalRoomId).filter(Boolean) as string[]
    );

    // Physical rooms currently under maintenance
    const maintenanceRoomIds = new Set(
      maintenanceTasks
        .filter((task) => task.status === "In Progress" || task.status === "Assigned")
        .map((task) => task.roomId)
    );

    const results = roomTypes
      .filter((rt) => {
        if (roomTypeId && rt.id !== roomTypeId) return false;
        if (rt.maxOccupancy < totalGuests) return false;
        return true;
      })
      .map((rt) => {
        // Physical rooms belonging to this room type
        const roomsOfType = physicalRooms.filter((r) => r.roomTypeId === rt.id);

        // Filter out rooms that are booked or in maintenance
        const freeRooms = roomsOfType.filter((r) => {
          if (bookedPhysicalRoomIds.has(r.id)) return false;
          if (maintenanceRoomIds.has(r.id)) return false;
          if (r.status === "Maintenance" || r.status === "Out of Service") return false;
          return true;
        });

        return {
          ...rt,
          availableRoomsCount: freeRooms.length,
          assignedRoomCandidate: freeRooms[0],
        };
      });

    return {
      availableRoomTypes: results,
      isAvailable: results.some((r) => r.availableRoomsCount > 0),
    };
  },

  // Reservations
  getReservations: (): Reservation[] => getItem(STORAGE_KEYS.RESERVATIONS, initialReservations),
  getReservationById: (id: string): Reservation | undefined => {
    return VeloraDB.getReservations().find((r) => r.id === id);
  },
  getReservationByReference: (ref: string): Reservation | undefined => {
    const cleanRef = ref.trim().toUpperCase();
    return VeloraDB.getReservations().find((r) => r.bookingReference.toUpperCase() === cleanRef);
  },
  createReservation: (data: {
    roomTypeId: string;
    checkInDate: string;
    checkOutDate: string;
    adults: number;
    children: number;
    roomsCount?: number;
    ratePlanId: string;
    extras: ReservationExtra[];
    guest: {
      firstName: string;
      lastName: string;
      email: string;
      phone: string;
      country: string;
      specialRequests?: string;
      estimatedArrivalTime?: string;
    };
    paymentMethod: PaymentMethod;
    userId?: string;
    depositAmount?: number;
  }): { success: boolean; reservation?: Reservation; error?: string } => {
    const roomType = VeloraDB.getRoomTypeById(data.roomTypeId);
    if (!roomType) return { success: false, error: "Invalid room type." };

    // Strict availability check
    const availability = VeloraDB.checkAvailability({
      checkIn: data.checkInDate,
      checkOut: data.checkOutDate,
      adults: data.adults,
      children: data.children,
      roomTypeId: data.roomTypeId,
    });

    const rtAvailability = availability.availableRoomTypes.find((r) => r.id === data.roomTypeId);
    if (!rtAvailability || rtAvailability.availableRoomsCount < (data.roomsCount || 1)) {
      return { success: false, error: "Selected room type is fully booked for these dates." };
    }

    const ratePlan = VeloraDB.getRatePlanById(data.ratePlanId) || initialRatePlans[0];
    const nights = calculateNights(data.checkInDate, data.checkOutDate);
    const baseNightly = roomType.basePrice * ratePlan.priceMultiplier;
    const subtotalNights = baseNightly * nights * (data.roomsCount || 1);

    const extrasTotal = data.extras.reduce((acc, curr) => {
      if (curr.priceUnit === "per_night") {
        return acc + curr.price * nights;
      }
      if (curr.priceUnit === "per_person") {
        return acc + curr.price * (data.adults + data.children);
      }
      return acc + curr.price;
    }, 0);

    const settings = VeloraDB.getSettings();
    const taxesAndFees = (subtotalNights + extrasTotal) * settings.taxRate;
    const grandTotal = subtotalNights + extrasTotal + taxesAndFees;
    const depositRequired = Math.round(grandTotal * 0.25);

    const assignedRoom = rtAvailability.assignedRoomCandidate;

    const newReservation: Reservation = {
      id: `res-${Date.now()}`,
      bookingReference: generateBookingReference(),
      userId: data.userId,
      roomTypeId: roomType.id,
      roomTypeName: roomType.name,
      physicalRoomId: assignedRoom?.id,
      physicalRoomNumber: assignedRoom?.roomNumber,
      checkInDate: data.checkInDate,
      checkOutDate: data.checkOutDate,
      adults: data.adults,
      children: data.children,
      roomsCount: data.roomsCount || 1,
      ratePlanId: ratePlan.id,
      ratePlanName: ratePlan.name,
      extras: data.extras,
      guest: data.guest,
      pricing: {
        nights,
        roomBasePricePerNight: roomType.basePrice,
        ratePlanMultiplier: ratePlan.priceMultiplier,
        subtotalNights,
        ratePlanName: ratePlan.name,
        extrasTotal,
        taxesAndFees,
        discountAmount: 0,
        grandTotal,
        depositRequired,
      },
      bookingStatus: "Confirmed",
      paymentStatus: data.paymentMethod === "pay_at_hotel" ? "Unpaid" : "Paid",
      paymentMethod: data.paymentMethod,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const reservations = VeloraDB.getReservations();
    reservations.unshift(newReservation);
    setItem(STORAGE_KEYS.RESERVATIONS, reservations);

    // Also update guest directory
    VeloraDB.upsertGuestProfile({
      firstName: data.guest.firstName,
      lastName: data.guest.lastName,
      email: data.guest.email,
      phone: data.guest.phone,
      country: data.guest.country,
      totalSpent: grandTotal,
      preferredRoomType: roomType.id,
    });

    return { success: true, reservation: newReservation };
  },

  updateReservationStatus: (
    id: string,
    bookingStatus: BookingStatus,
    paymentStatus?: PaymentStatus,
    notes?: string
  ) => {
    const list = VeloraDB.getReservations();
    const index = list.findIndex((r) => r.id === id);
    if (index >= 0) {
      list[index].bookingStatus = bookingStatus;
      if (paymentStatus) {
        list[index].paymentStatus = paymentStatus;
      }
      if (notes) {
        list[index].internalStaffNotes = (list[index].internalStaffNotes ? list[index].internalStaffNotes + "\n" : "") + notes;
      }
      if (bookingStatus === "Checked In") {
        list[index].checkedInAt = new Date().toISOString();
        if (list[index].physicalRoomId) {
          VeloraDB.updatePhysicalRoomStatus(list[index].physicalRoomId!, "Occupied");
        }
      }
      if (bookingStatus === "Checked Out") {
        list[index].checkedOutAt = new Date().toISOString();
        if (list[index].physicalRoomId) {
          VeloraDB.updatePhysicalRoomStatus(list[index].physicalRoomId!, "Cleaning", "Dirty");
          // Automatically trigger housekeeping checkout clean task
          VeloraDB.createHousekeepingTask({
            roomId: list[index].physicalRoomId!,
            roomNumber: list[index].physicalRoomNumber || "Room",
            taskType: "Checkout Clean",
            priority: "High",
            notes: `Checkout clean after departure of ${list[index].guest.firstName} ${list[index].guest.lastName}`,
          });
        }
      }
      if (bookingStatus === "Cancelled") {
        list[index].cancelledAt = new Date().toISOString();
        if (list[index].physicalRoomId) {
          VeloraDB.updatePhysicalRoomStatus(list[index].physicalRoomId!, "Available", "Clean");
        }
      }
      list[index].updatedAt = new Date().toISOString();
      setItem(STORAGE_KEYS.RESERVATIONS, list);
      return list[index];
    }
    return null;
  },

  assignRoomToReservation: (reservationId: string, physicalRoomId: string) => {
    const reservations = VeloraDB.getReservations();
    const room = VeloraDB.getPhysicalRoomById(physicalRoomId);
    if (!room) return false;

    const resIndex = reservations.findIndex((r) => r.id === reservationId);
    if (resIndex >= 0) {
      reservations[resIndex].physicalRoomId = room.id;
      reservations[resIndex].physicalRoomNumber = room.roomNumber;
      reservations[resIndex].updatedAt = new Date().toISOString();
      setItem(STORAGE_KEYS.RESERVATIONS, reservations);
      return true;
    }
    return false;
  },

  // Guests
  getGuests: (): GuestProfile[] => getItem(STORAGE_KEYS.GUESTS, initialGuestProfiles),
  upsertGuestProfile: (info: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    country: string;
    totalSpent?: number;
    preferredRoomType?: string;
  }) => {
    const guests = VeloraDB.getGuests();
    const existing = guests.find((g) => g.email.toLowerCase() === info.email.toLowerCase());
    if (existing) {
      existing.totalStays += 1;
      if (info.totalSpent) existing.totalSpent += info.totalSpent;
      if (existing.totalSpent > 3000) existing.vipStatus = true;
      existing.phone = info.phone || existing.phone;
      existing.country = info.country || existing.country;
      setItem(STORAGE_KEYS.GUESTS, guests);
      return existing;
    } else {
      const newGuest: GuestProfile = {
        id: `guest-${Date.now()}`,
        firstName: info.firstName,
        lastName: info.lastName,
        email: info.email,
        phone: info.phone,
        country: info.country,
        totalStays: 1,
        totalSpent: info.totalSpent || 0,
        vipStatus: (info.totalSpent || 0) > 3000,
        preferredRoomType: info.preferredRoomType,
        createdAt: new Date().toISOString().split("T")[0],
      };
      guests.push(newGuest);
      setItem(STORAGE_KEYS.GUESTS, guests);
      return newGuest;
    }
  },

  // Staff
  getStaff: (): StaffMember[] => getItem(STORAGE_KEYS.STAFF, initialStaffMembers),
  saveStaff: (staff: StaffMember) => {
    const list = VeloraDB.getStaff();
    const index = list.findIndex((s) => s.id === staff.id);
    if (index >= 0) {
      list[index] = staff;
    } else {
      list.push(staff);
    }
    setItem(STORAGE_KEYS.STAFF, list);
    return staff;
  },

  // Housekeeping
  getHousekeepingTasks: (): HousekeepingTask[] => getItem(STORAGE_KEYS.HOUSEKEEPING, initialHousekeepingTasks),
  createHousekeepingTask: (task: {
    roomId: string;
    roomNumber: string;
    taskType: 'Checkout Clean' | 'Daily Refresh' | 'Deep Clean' | 'Inspection';
    priority: 'Low' | 'Medium' | 'High' | 'Urgent';
    assignedStaffId?: string;
    assignedStaffName?: string;
    notes?: string;
  }) => {
    const tasks = VeloraDB.getHousekeepingTasks();
    const newTask: HousekeepingTask = {
      id: `hk-${Date.now()}`,
      roomId: task.roomId,
      roomNumber: task.roomNumber,
      taskType: task.taskType,
      priority: task.priority,
      status: "Dirty",
      assignedStaffId: task.assignedStaffId || "staff-4",
      assignedStaffName: task.assignedStaffName || "Mateo Rodriguez",
      notes: task.notes,
      createdAt: new Date().toISOString(),
    };
    tasks.unshift(newTask);
    setItem(STORAGE_KEYS.HOUSEKEEPING, tasks);
    return newTask;
  },
  updateHousekeepingStatus: (taskId: string, status: HousekeepingStatus, notes?: string) => {
    const tasks = VeloraDB.getHousekeepingTasks();
    const index = tasks.findIndex((t) => t.id === taskId);
    if (index >= 0) {
      tasks[index].status = status;
      if (notes) tasks[index].notes = notes;
      if (status === "Inspected" || status === "Clean") {
        tasks[index].completedAt = new Date().toISOString();
        // Update physical room
        const room = VeloraDB.getPhysicalRoomById(tasks[index].roomId);
        if (room && room.status !== "Occupied") {
          VeloraDB.updatePhysicalRoomStatus(
            room.id,
            status === "Inspected" ? "Available" : "Cleaning",
            status
          );
        }
      }
      setItem(STORAGE_KEYS.HOUSEKEEPING, tasks);
      return tasks[index];
    }
    return null;
  },

  // Maintenance
  getMaintenanceTasks: (): MaintenanceTask[] => getItem(STORAGE_KEYS.MAINTENANCE, initialMaintenanceTasks),
  createMaintenanceTask: (task: {
    roomId: string;
    roomNumber: string;
    title: string;
    description: string;
    priority: MaintenancePriority;
    assignedStaffName?: string;
    reportedBy: string;
  }) => {
    const tasks = VeloraDB.getMaintenanceTasks();
    const newTask: MaintenanceTask = {
      id: `maint-${Date.now()}`,
      roomId: task.roomId,
      roomNumber: task.roomNumber,
      title: task.title,
      description: task.description,
      priority: task.priority,
      status: "Reported",
      assignedStaffName: task.assignedStaffName || "David Chen",
      reportedBy: task.reportedBy,
      reportedAt: new Date().toISOString(),
    };
    tasks.unshift(newTask);
    setItem(STORAGE_KEYS.MAINTENANCE, tasks);
    // Block physical room from booking inventory
    VeloraDB.updatePhysicalRoomStatus(task.roomId, "Maintenance", "Maintenance Required");
    return newTask;
  },
  updateMaintenanceStatus: (taskId: string, status: 'Reported' | 'Assigned' | 'In Progress' | 'Completed', notes?: string) => {
    const tasks = VeloraDB.getMaintenanceTasks();
    const index = tasks.findIndex((t) => t.id === taskId);
    if (index >= 0) {
      tasks[index].status = status;
      if (notes) tasks[index].notes = notes;
      if (status === "Completed") {
        tasks[index].resolvedAt = new Date().toISOString();
        // Unblock physical room
        const room = VeloraDB.getPhysicalRoomById(tasks[index].roomId);
        if (room) {
          VeloraDB.updatePhysicalRoomStatus(room.id, "Available", "Inspected");
        }
      }
      setItem(STORAGE_KEYS.MAINTENANCE, tasks);
      return tasks[index];
    }
    return null;
  },

  // Offers
  getSpecialOffers: (): SpecialOffer[] => getItem(STORAGE_KEYS.OFFERS, initialSpecialOffers),
  saveSpecialOffer: (offer: SpecialOffer) => {
    const offers = VeloraDB.getSpecialOffers();
    const index = offers.findIndex((o) => o.id === offer.id);
    if (index >= 0) {
      offers[index] = offer;
    } else {
      offers.push(offer);
    }
    setItem(STORAGE_KEYS.OFFERS, offers);
    return offer;
  },

  // Hotel Services
  getHotelServices: (): HotelService[] => getItem(STORAGE_KEYS.SERVICES, initialHotelServices),

  // Analytics & KPI calculations
  getAnalytics: () => {
    const rooms = VeloraDB.getPhysicalRooms();
    const reservations = VeloraDB.getReservations();
    const today = new Date().toISOString().split("T")[0];

    const totalRooms = rooms.length;
    const occupiedRooms = rooms.filter((r) => r.status === "Occupied").length;
    const availableRooms = rooms.filter((r) => r.status === "Available").length;
    const maintenanceRooms = rooms.filter((r) => r.status === "Maintenance").length;
    const cleaningRooms = rooms.filter((r) => r.status === "Cleaning").length;

    const occupancyRate = totalRooms > 0 ? Math.round((occupiedRooms / totalRooms) * 100) : 0;

    const todayCheckIns = reservations.filter(
      (r) => r.checkInDate === today && r.bookingStatus !== "Cancelled"
    );
    const todayCheckOuts = reservations.filter(
      (r) => r.checkOutDate === today && r.bookingStatus !== "Cancelled"
    );
    const upcomingReservations = reservations.filter(
      (r) => r.checkInDate >= today && r.bookingStatus === "Confirmed"
    );
    const pendingBookings = reservations.filter((r) => r.bookingStatus === "Pending");

    // Total revenue from confirmed, checked in, or checked out reservations
    const validReservations = reservations.filter((r) => r.bookingStatus !== "Cancelled");
    const totalRevenue = validReservations.reduce((acc, r) => acc + (r.pricing?.grandTotal || 0), 0);

    // Today's estimated revenue (daily share)
    const todayRevenue = validReservations
      .filter((r) => r.checkInDate <= today && r.checkOutDate > today)
      .reduce((acc, r) => {
        const nightly = r.pricing?.roomBasePricePerNight * (r.pricing?.ratePlanMultiplier || 1);
        return acc + (nightly || 0);
      }, 0);

    // Average Daily Rate (ADR)
    const totalOccupiedNights = validReservations.reduce((acc, r) => acc + (r.pricing?.nights || 1), 0);
    const adr = totalOccupiedNights > 0 ? Math.round(totalRevenue / totalOccupiedNights) : 340;

    // RevPAR = ADR * OccupancyRate
    const revPar = Math.round((adr * occupancyRate) / 100);

    return {
      totalRooms,
      occupiedRooms,
      availableRooms,
      maintenanceRooms,
      cleaningRooms,
      occupancyRate,
      todayCheckInsCount: todayCheckIns.length,
      todayCheckOutsCount: todayCheckOuts.length,
      upcomingReservationsCount: upcomingReservations.length,
      pendingBookingsCount: pendingBookings.length,
      totalRevenue,
      todayRevenue,
      adr,
      revPar,
      todayCheckIns,
      todayCheckOuts,
    };
  },
};

