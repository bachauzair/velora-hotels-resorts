export type BookingStatus = 'Pending' | 'Confirmed' | 'Checked In' | 'Checked Out' | 'Cancelled' | 'No Show';

export type PaymentStatus = 'Unpaid' | 'Deposit Paid' | 'Paid' | 'Refunded' | 'Failed';

export type PaymentMethod = 'pay_at_hotel' | 'credit_card' | 'stripe' | 'bank_transfer' | 'cash';

export type RoomOperationalStatus = 'Available' | 'Occupied' | 'Cleaning' | 'Maintenance' | 'Out of Service';

export type HousekeepingStatus = 'Dirty' | 'Cleaning' | 'Clean' | 'Inspected' | 'Maintenance Required';

export type MaintenanceStatus = 'Reported' | 'Assigned' | 'In Progress' | 'Completed';

export type MaintenancePriority = 'Low' | 'Medium' | 'High' | 'Urgent';

export type StaffRole = 
  | 'Hotel Owner' 
  | 'General Manager' 
  | 'Administrator' 
  | 'Front Desk' 
  | 'Receptionist' 
  | 'Housekeeping' 
  | 'Maintenance' 
  | 'Accountant';

export interface RatePlan {
  id: string;
  name: string;
  code: 'RO' | 'BB' | 'HB' | 'FB' | 'FLEX' | 'NON_REF';
  description: string;
  priceMultiplier: number; // e.g. 1.0 for Room Only, 1.15 for Breakfast, 1.30 for Half Board
  includesBreakfast: boolean;
  cancellationPolicy: string;
  isRefundable: boolean;
}

export interface RoomType {
  id: string;
  name: string;
  slug: string;
  category: string;
  tagline: string;
  description: string;
  longDescription: string;
  basePrice: number; // price per night in USD
  weekendPrice?: number;
  sizeSqFt: number;
  maxAdults: number;
  maxChildren: number;
  maxOccupancy: number;
  bedType: string;
  numberOfBeds: number;
  viewType: string;
  floorInfo: string;
  images: string[];
  featuredImage: string;
  amenities: string[];
  isPopular?: boolean;
  isFeatured?: boolean;
}

export interface PhysicalRoom {
  id: string;
  roomNumber: string;
  roomTypeId: string;
  floor: number;
  status: RoomOperationalStatus;
  housekeepingStatus: HousekeepingStatus;
  currentReservationId?: string;
  notes?: string;
  lastCleanedAt?: string;
  lastInspectedBy?: string;
}

export interface ReservationExtra {
  id: string;
  name: string;
  description: string;
  price: number; // in USD
  priceUnit: 'per_stay' | 'per_night' | 'per_person';
  selected?: boolean;
  quantity?: number;
}

export interface ReservationGuestInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  specialRequests?: string;
  estimatedArrivalTime?: string;
}

export interface ReservationPriceBreakdown {
  nights: number;
  roomBasePricePerNight: number;
  ratePlanMultiplier: number;
  subtotalNights: number;
  ratePlanName: string;
  extrasTotal: number;
  taxesAndFees: number; // e.g. 12%
  discountAmount: number;
  grandTotal: number;
  depositRequired: number; // 20% or 1 night
}

export interface Reservation {
  id: string;
  bookingReference: string; // e.g. VEL-2026-8942
  userId?: string; // if registered guest
  roomTypeId: string;
  roomTypeName: string;
  physicalRoomId?: string; // assigned physical room ID
  physicalRoomNumber?: string;
  checkInDate: string; // YYYY-MM-DD
  checkOutDate: string; // YYYY-MM-DD
  adults: number;
  children: number;
  roomsCount: number;
  ratePlanId: string;
  ratePlanName: string;
  extras: ReservationExtra[];
  guest: ReservationGuestInfo;
  pricing: ReservationPriceBreakdown;
  bookingStatus: BookingStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  notes?: string;
  internalStaffNotes?: string;
  createdAt: string;
  updatedAt: string;
  checkedInAt?: string;
  checkedOutAt?: string;
  cancelledAt?: string;
  cancellationReason?: string;
}

export interface GuestProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  totalStays: number;
  totalSpent: number;
  vipStatus: boolean;
  notes?: string;
  preferredRoomType?: string;
  createdAt: string;
}

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  role: StaffRole;
  department: string;
  phone: string;
  avatar: string;
  isActive: boolean;
  joinedDate: string;
}

export interface HousekeepingTask {
  id: string;
  roomId: string;
  roomNumber: string;
  taskType: 'Checkout Clean' | 'Daily Refresh' | 'Deep Clean' | 'Inspection';
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: HousekeepingStatus;
  assignedStaffId?: string;
  assignedStaffName?: string;
  notes?: string;
  createdAt: string;
  completedAt?: string;
}

export interface MaintenanceTask {
  id: string;
  roomId: string;
  roomNumber: string;
  title: string;
  description: string;
  priority: MaintenancePriority;
  status: MaintenanceStatus;
  assignedStaffName?: string;
  reportedBy: string;
  reportedAt: string;
  resolvedAt?: string;
  notes?: string;
}

export interface SpecialOffer {
  id: string;
  title: string;
  subtitle: string;
  slug: string;
  description: string;
  image: string;
  discountPercentage?: number;
  fixedPrice?: number;
  validFrom: string;
  validTo: string;
  inclusions: string[];
  terms: string;
  isActive: boolean;
}

export interface HotelService {
  id: string;
  name: string;
  category: 'Dining' | 'Wellness & Spa' | 'Transport' | 'Concierge' | 'Laundry';
  description: string;
  price: number;
  priceType: 'fixed' | 'hourly' | 'per_item';
  isAvailable: boolean;
}

export interface ServiceCharge {
  id: string;
  reservationId: string;
  roomNumber: string;
  serviceName: string;
  amount: number;
  date: string;
  status: 'Billed' | 'Paid';
  addedBy: string;
}

export interface HotelReview {
  id: string;
  author: string;
  country: string;
  rating: number;
  title: string;
  comment: string;
  stayType: 'Couple Retreat' | 'Family Vacation' | 'Executive Stay' | 'Honeymoon' | 'Solo Getaway';
  stayDate: string;
  avatar: string;
}

export interface HotelSettings {
  hotelName: string;
  tagline: string;
  address: string;
  city: string;
  country: string;
  phone: string;
  email: string;
  checkInTime: string;
  checkOutTime: string;
  currency: string;
  currencySymbol: string;
  taxRate: number; // e.g. 12%
  cancellationWindowHours: number; // e.g. 48 hours
}

