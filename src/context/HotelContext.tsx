"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  HotelSettings,
  RoomType,
  PhysicalRoom,
  Reservation,
  GuestProfile,
  StaffMember,
  HousekeepingTask,
  MaintenanceTask,
  SpecialOffer,
  HotelService,
  RatePlan,
  ReservationExtra,
  BookingStatus,
  PaymentStatus,
  PaymentMethod,
  RoomOperationalStatus,
  HousekeepingStatus,
  MaintenancePriority,
} from "@/types";
import { VeloraDB } from "@/lib/db";

export type SupportedCurrency = "USD" | "EUR" | "GBP" | "AED" | "JPY";

export const FX_RATES: Record<SupportedCurrency, { rate: number; symbol: string; label: string }> = {
  USD: { rate: 1.0, symbol: "$", label: "USD ($)" },
  EUR: { rate: 0.92, symbol: "€", label: "EUR (€)" },
  GBP: { rate: 0.79, symbol: "£", label: "GBP (£)" },
  AED: { rate: 3.67, symbol: "AED ", label: "AED (د.إ)" },
  JPY: { rate: 155.0, symbol: "¥", label: "JPY (¥)" },
};

export interface LiveNotification {
  id: string;
  message: string;
  type: "booking" | "checkin" | "housekeeping" | "maintenance";
  time: string;
}

interface HotelContextType {
  isInitialized: boolean;
  currency: SupportedCurrency;
  setCurrency: (c: SupportedCurrency) => void;
  formatPrice: (amountInUSD: number) => string;
  liveNotification: LiveNotification | null;
  dismissNotification: () => void;
  simulateLiveBooking: () => Reservation | undefined;
  settings: HotelSettings;
  roomTypes: RoomType[];
  physicalRooms: PhysicalRoom[];
  reservations: Reservation[];
  guests: GuestProfile[];
  staff: StaffMember[];
  housekeepingTasks: HousekeepingTask[];
  maintenanceTasks: MaintenanceTask[];
  specialOffers: SpecialOffer[];
  hotelServices: HotelService[];
  ratePlans: RatePlan[];
  extras: ReservationExtra[];
  analytics: ReturnType<typeof VeloraDB.getAnalytics>;
  currentUser: { email: string; role: string; name: string } | null;
  setCurrentUser: (user: { email: string; role: string; name: string } | null) => void;
  checkAvailability: typeof VeloraDB.checkAvailability;
  createReservation: typeof VeloraDB.createReservation;
  updateReservationStatus: typeof VeloraDB.updateReservationStatus;
  assignRoomToReservation: typeof VeloraDB.assignRoomToReservation;
  updatePhysicalRoomStatus: typeof VeloraDB.updatePhysicalRoomStatus;
  savePhysicalRoom: typeof VeloraDB.savePhysicalRoom;
  saveRoomType: typeof VeloraDB.saveRoomType;
  createHousekeepingTask: typeof VeloraDB.createHousekeepingTask;
  updateHousekeepingStatus: typeof VeloraDB.updateHousekeepingStatus;
  createMaintenanceTask: typeof VeloraDB.createMaintenanceTask;
  updateMaintenanceStatus: typeof VeloraDB.updateMaintenanceStatus;
  saveSpecialOffer: typeof VeloraDB.saveSpecialOffer;
  saveStaff: typeof VeloraDB.saveStaff;
  updateSettings: typeof VeloraDB.updateSettings;
  resetToSeedData: () => void;
  refreshData: () => void;
}

const HotelContext = createContext<HotelContextType | undefined>(undefined);

export function HotelProvider({ children }: { children: React.ReactNode }) {
  const [isInitialized, setIsInitialized] = useState(false);
  const [settings, setSettings] = useState<HotelSettings>(VeloraDB.getSettings());
  const [roomTypes, setRoomTypes] = useState<RoomType[]>([]);
  const [physicalRooms, setPhysicalRooms] = useState<PhysicalRoom[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [guests, setGuests] = useState<GuestProfile[]>([]);
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [housekeepingTasks, setHousekeepingTasks] = useState<HousekeepingTask[]>([]);
  const [maintenanceTasks, setMaintenanceTasks] = useState<MaintenanceTask[]>([]);
  const [specialOffers, setSpecialOffers] = useState<SpecialOffer[]>([]);
  const [hotelServices, setHotelServices] = useState<HotelService[]>([]);
  const [currentUser, setCurrentUserState] = useState<{ email: string; role: string; name: string } | null>(null);
  const [currency, setCurrencyState] = useState<SupportedCurrency>("USD");
  const [liveNotification, setLiveNotification] = useState<LiveNotification | null>(null);

  const setCurrency = (c: SupportedCurrency) => {
    setCurrencyState(c);
    try {
      window.localStorage.setItem("velora_preferred_currency", c);
    } catch {}
  };

  const formatPrice = useCallback(
    (amountInUSD: number): string => {
      const info = FX_RATES[currency] || FX_RATES.USD;
      const converted = Math.round(amountInUSD * info.rate);
      return `${info.symbol}${converted.toLocaleString("en-US")}`;
    },
    [currency]
  );

  const dismissNotification = () => setLiveNotification(null);

  const simulateLiveBooking = (): Reservation | undefined => {
    const rooms = VeloraDB.getRoomTypes();
    const targetRoom = rooms[Math.floor(Math.random() * rooms.length)] || rooms[0];
    const names = [
      { first: "Lord Alistair", last: "Cavendish", email: "alistair.c@mayfair-advisors.co.uk", phone: "+44 20 7946 0991", country: "United Kingdom" },
      { first: "Camille", last: "Laurent", email: "c.laurent@beaute-paris.fr", phone: "+33 1 42 68 55 00", country: "France" },
      { first: "Sheikh Tariq", last: "Al-Zahrani", email: "tariq.z@gulfinvest.ae", phone: "+971 4 301 2222", country: "United Arab Emirates" },
      { first: "Kenji", last: "Takahashi", email: "k.takahashi@tokyo-arch.jp", phone: "+81 3 5555 0192", country: "Japan" },
      { first: "Dr. Evelyn", last: "Vance", email: "evance@stanford.edu", phone: "+1 650 723 2300", country: "United States" },
    ];
    const guest = names[Math.floor(Math.random() * names.length)];

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const checkout = new Date(tomorrow);
    checkout.setDate(checkout.getDate() + 3);

    const checkInStr = tomorrow.toISOString().split("T")[0];
    const checkOutStr = checkout.toISOString().split("T")[0];
    const total = targetRoom.basePrice * 3 * 1.12;

    const newRes = VeloraDB.createReservation({
      roomTypeId: targetRoom.id,
      guest: {
        firstName: guest.first,
        lastName: guest.last,
        email: guest.email,
        phone: guest.phone,
        country: guest.country,
        specialRequests: "VIP arrival: Chilled vintage champagne and orchids upon arrival.",
      },
      checkInDate: checkInStr,
      checkOutDate: checkOutStr,
      adults: 2,
      children: 0,
      ratePlanId: "rp-breakfast",
      extras: [
        {
          id: "ext-champagne",
          name: "Dom Pérignon & Caviar Welcome",
          description: "Chilled bottle of vintage Dom Pérignon with Royal Oscietra caviar",
          price: 180,
          priceUnit: "per_stay",
          selected: true,
          quantity: 1,
        },
      ],
      paymentMethod: "stripe",
    });

    refreshData();

    setLiveNotification({
      id: Math.random().toString(),
      message: `Live Booking: ${guest.first} ${guest.last} booked ${targetRoom.name} ($${Math.round(total + 180).toLocaleString()})`,
      type: "booking",
      time: "Just now",
    });

    return newRes.reservation;
  };

  const refreshData = useCallback(() => {
    setSettings(VeloraDB.getSettings());
    setRoomTypes(VeloraDB.getRoomTypes());
    setPhysicalRooms(VeloraDB.getPhysicalRooms());
    setReservations(VeloraDB.getReservations());
    setGuests(VeloraDB.getGuests());
    setStaff(VeloraDB.getStaff());
    setHousekeepingTasks(VeloraDB.getHousekeepingTasks());
    setMaintenanceTasks(VeloraDB.getMaintenanceTasks());
    setSpecialOffers(VeloraDB.getSpecialOffers());
    setHotelServices(VeloraDB.getHotelServices());
  }, []);

  useEffect(() => {
    VeloraDB.init();
    refreshData();
    setIsInitialized(true);

    // Read cached login
    const savedUser = window.localStorage.getItem("velora_current_user");
    if (savedUser) {
      try {
        setCurrentUserState(JSON.parse(savedUser));
      } catch {}
    }

    const handleDataUpdate = () => {
      refreshData();
    };

    window.addEventListener("velora_data_updated", handleDataUpdate);
    return () => {
      window.removeEventListener("velora_data_updated", handleDataUpdate);
    };
  }, [refreshData]);

  const setCurrentUser = (user: { email: string; role: string; name: string } | null) => {
    setCurrentUserState(user);
    if (user) {
      window.localStorage.setItem("velora_current_user", JSON.stringify(user));
    } else {
      window.localStorage.removeItem("velora_current_user");
    }
  };

  const resetToSeedData = () => {
    VeloraDB.resetToSeedData();
    refreshData();
  };

  const analytics = VeloraDB.getAnalytics();

  return (
    <HotelContext.Provider
      value={{
        isInitialized,
        currency,
        setCurrency,
        formatPrice,
        liveNotification,
        dismissNotification,
        simulateLiveBooking,
        settings,
        roomTypes,
        physicalRooms,
        reservations,
        guests,
        staff,
        housekeepingTasks,
        maintenanceTasks,
        specialOffers,
        hotelServices,
        ratePlans: VeloraDB.getRatePlans(),
        extras: VeloraDB.getExtras(),
        analytics,
        currentUser,
        setCurrentUser,
        checkAvailability: VeloraDB.checkAvailability,
        createReservation: (data) => {
          const res = VeloraDB.createReservation(data);
          refreshData();
          return res;
        },
        updateReservationStatus: (...args) => {
          const res = VeloraDB.updateReservationStatus(...args);
          refreshData();
          return res;
        },
        assignRoomToReservation: (...args) => {
          const res = VeloraDB.assignRoomToReservation(...args);
          refreshData();
          return res;
        },
        updatePhysicalRoomStatus: (...args) => {
          const res = VeloraDB.updatePhysicalRoomStatus(...args);
          refreshData();
          return res;
        },
        savePhysicalRoom: (...args) => {
          const res = VeloraDB.savePhysicalRoom(...args);
          refreshData();
          return res;
        },
        saveRoomType: (...args) => {
          const res = VeloraDB.saveRoomType(...args);
          refreshData();
          return res;
        },
        createHousekeepingTask: (...args) => {
          const res = VeloraDB.createHousekeepingTask(...args);
          refreshData();
          return res;
        },
        updateHousekeepingStatus: (...args) => {
          const res = VeloraDB.updateHousekeepingStatus(...args);
          refreshData();
          return res;
        },
        createMaintenanceTask: (...args) => {
          const res = VeloraDB.createMaintenanceTask(...args);
          refreshData();
          return res;
        },
        updateMaintenanceStatus: (...args) => {
          const res = VeloraDB.updateMaintenanceStatus(...args);
          refreshData();
          return res;
        },
        saveSpecialOffer: (...args) => {
          const res = VeloraDB.saveSpecialOffer(...args);
          refreshData();
          return res;
        },
        saveStaff: (...args) => {
          const res = VeloraDB.saveStaff(...args);
          refreshData();
          return res;
        },
        updateSettings: (...args) => {
          const res = VeloraDB.updateSettings(...args);
          refreshData();
          return res;
        },
        resetToSeedData,
        refreshData,
      }}
    >
      {children}
    </HotelContext.Provider>
  );
}

export function useHotel() {
  const context = useContext(HotelContext);
  if (!context) {
    throw new Error("useHotel must be used within a HotelProvider");
  }
  return context;
}
