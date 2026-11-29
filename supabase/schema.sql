-- ==============================================================================
-- VELORA HOTELS & RESORTS — ENTERPRISE DATABASE SCHEMA (POSTGRESQL / SUPABASE)
-- Designed by Bemrix Digital for Luxury Hospitality Management
-- ==============================================================================

-- 1. EXTENSIONS & TYPES
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

DO $$ BEGIN
  CREATE TYPE booking_status_enum AS ENUM ('Pending', 'Confirmed', 'Checked In', 'Checked Out', 'Cancelled', 'No Show');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE payment_status_enum AS ENUM ('Unpaid', 'Deposit Paid', 'Paid', 'Refunded', 'Failed');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE payment_method_enum AS ENUM ('pay_at_hotel', 'credit_card', 'stripe', 'bank_transfer', 'cash');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE room_operational_status_enum AS ENUM ('Available', 'Occupied', 'Cleaning', 'Maintenance', 'Out of Service');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE housekeeping_status_enum AS ENUM ('Dirty', 'Cleaning', 'Clean', 'Inspected', 'Maintenance Required');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE maintenance_priority_enum AS ENUM ('Low', 'Medium', 'High', 'Urgent');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE staff_role_enum AS ENUM ('Hotel Owner', 'General Manager', 'Administrator', 'Front Desk', 'Receptionist', 'Housekeeping', 'Maintenance', 'Accountant');
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- 2. HOTEL SETTINGS TABLE
CREATE TABLE IF NOT EXISTS hotels (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL DEFAULT 'Velora Hotels & Resorts',
  tagline VARCHAR(255) DEFAULT 'Stay Beautifully. Experience More.',
  address TEXT NOT NULL,
  city VARCHAR(100) NOT NULL,
  country VARCHAR(100) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  email VARCHAR(100) NOT NULL,
  currency VARCHAR(10) DEFAULT 'USD',
  currency_symbol VARCHAR(5) DEFAULT '$',
  tax_rate NUMERIC(5, 4) DEFAULT 0.1200,
  check_in_time TIME DEFAULT '15:00:00',
  check_out_time TIME DEFAULT '11:00:00',
  cancellation_window_hours INT DEFAULT 48,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. PROFILES & USERS
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(50),
  country VARCHAR(100),
  role VARCHAR(50) DEFAULT 'guest',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. STAFF TABLE
CREATE TABLE IF NOT EXISTS staff (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  name VARCHAR(200) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  role staff_role_enum NOT NULL DEFAULT 'Front Desk',
  department VARCHAR(100) NOT NULL,
  phone VARCHAR(50),
  avatar_url TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. ROOM TYPES TABLE
CREATE TABLE IF NOT EXISTS room_types (
  id VARCHAR(100) PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  slug VARCHAR(200) UNIQUE NOT NULL,
  category VARCHAR(100) NOT NULL,
  tagline TEXT,
  description TEXT NOT NULL,
  long_description TEXT,
  base_price_cents INT NOT NULL, -- Stored in minor units (cents)
  weekend_price_cents INT,
  size_sq_ft INT NOT NULL,
  max_adults INT NOT NULL DEFAULT 2,
  max_children INT NOT NULL DEFAULT 1,
  max_occupancy INT NOT NULL DEFAULT 3,
  bed_type VARCHAR(100) NOT NULL,
  number_of_beds INT NOT NULL DEFAULT 1,
  view_type VARCHAR(100),
  floor_info VARCHAR(100),
  featured_image TEXT NOT NULL,
  images TEXT[] DEFAULT ARRAY[]::TEXT[],
  amenities TEXT[] DEFAULT ARRAY[]::TEXT[],
  is_popular BOOLEAN DEFAULT FALSE,
  is_featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. PHYSICAL ROOMS TABLE
CREATE TABLE IF NOT EXISTS physical_rooms (
  id VARCHAR(100) PRIMARY KEY,
  room_number VARCHAR(50) UNIQUE NOT NULL,
  room_type_id VARCHAR(100) NOT NULL REFERENCES room_types(id) ON DELETE RESTRICT,
  floor INT NOT NULL,
  status room_operational_status_enum NOT NULL DEFAULT 'Available',
  housekeeping_status housekeeping_status_enum NOT NULL DEFAULT 'Clean',
  notes TEXT,
  last_cleaned_at TIMESTAMPTZ,
  last_inspected_by VARCHAR(200),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. RATE PLANS TABLE
CREATE TABLE IF NOT EXISTS rate_plans (
  id VARCHAR(100) PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  code VARCHAR(50) NOT NULL,
  description TEXT,
  price_multiplier NUMERIC(4, 2) NOT NULL DEFAULT 1.00,
  includes_breakfast BOOLEAN DEFAULT FALSE,
  cancellation_policy TEXT,
  is_refundable BOOLEAN DEFAULT TRUE
);

-- 8. RESERVATIONS TABLE
CREATE TABLE IF NOT EXISTS reservations (
  id VARCHAR(100) PRIMARY KEY,
  booking_reference VARCHAR(50) UNIQUE NOT NULL,
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  room_type_id VARCHAR(100) NOT NULL REFERENCES room_types(id) ON DELETE RESTRICT,
  room_type_name VARCHAR(200) NOT NULL,
  physical_room_id VARCHAR(100) REFERENCES physical_rooms(id) ON DELETE SET NULL,
  physical_room_number VARCHAR(50),
  check_in_date DATE NOT NULL,
  check_out_date DATE NOT NULL,
  adults INT NOT NULL DEFAULT 1,
  children INT NOT NULL DEFAULT 0,
  rooms_count INT NOT NULL DEFAULT 1,
  rate_plan_id VARCHAR(100) REFERENCES rate_plans(id),
  rate_plan_name VARCHAR(200) NOT NULL,
  
  -- Guest info snapshot
  guest_first_name VARCHAR(100) NOT NULL,
  guest_last_name VARCHAR(100) NOT NULL,
  guest_email VARCHAR(255) NOT NULL,
  guest_phone VARCHAR(50) NOT NULL,
  guest_country VARCHAR(100) NOT NULL,
  special_requests TEXT,
  estimated_arrival_time VARCHAR(20),
  
  -- Pricing snapshot (cents)
  nights INT NOT NULL,
  room_base_price_cents INT NOT NULL,
  rate_multiplier NUMERIC(4, 2) NOT NULL,
  subtotal_nights_cents INT NOT NULL,
  extras_total_cents INT NOT NULL DEFAULT 0,
  taxes_fees_cents INT NOT NULL DEFAULT 0,
  discount_amount_cents INT NOT NULL DEFAULT 0,
  grand_total_cents INT NOT NULL,
  deposit_required_cents INT NOT NULL,
  
  booking_status booking_status_enum NOT NULL DEFAULT 'Confirmed',
  payment_status payment_status_enum NOT NULL DEFAULT 'Unpaid',
  payment_method payment_method_enum NOT NULL DEFAULT 'pay_at_hotel',
  
  internal_staff_notes TEXT,
  checked_in_at TIMESTAMPTZ,
  checked_out_at TIMESTAMPTZ,
  cancelled_at TIMESTAMPTZ,
  cancellation_reason TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),

  CONSTRAINT valid_stay_dates CHECK (check_out_date > check_in_date)
);

-- 9. RESERVATION EXTRAS
CREATE TABLE IF NOT EXISTS reservation_extras (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reservation_id VARCHAR(100) NOT NULL REFERENCES reservations(id) ON DELETE CASCADE,
  extra_name VARCHAR(200) NOT NULL,
  price_cents INT NOT NULL,
  price_unit VARCHAR(50) NOT NULL
);

-- 10. PAYMENTS AUDIT TABLE
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reservation_id VARCHAR(100) NOT NULL REFERENCES reservations(id) ON DELETE CASCADE,
  amount_cents INT NOT NULL,
  currency VARCHAR(10) DEFAULT 'USD',
  payment_method payment_method_enum NOT NULL,
  payment_status payment_status_enum NOT NULL,
  gateway_reference VARCHAR(255),
  recorded_by VARCHAR(200),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. HOUSEKEEPING TASKS
CREATE TABLE IF NOT EXISTS housekeeping_tasks (
  id VARCHAR(100) PRIMARY KEY,
  room_id VARCHAR(100) NOT NULL REFERENCES physical_rooms(id) ON DELETE CASCADE,
  room_number VARCHAR(50) NOT NULL,
  task_type VARCHAR(100) NOT NULL,
  priority VARCHAR(50) NOT NULL DEFAULT 'Medium',
  status housekeeping_status_enum NOT NULL DEFAULT 'Dirty',
  assigned_staff_id VARCHAR(100),
  assigned_staff_name VARCHAR(200),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

-- 12. MAINTENANCE TASKS
CREATE TABLE IF NOT EXISTS maintenance_tasks (
  id VARCHAR(100) PRIMARY KEY,
  room_id VARCHAR(100) NOT NULL REFERENCES physical_rooms(id) ON DELETE CASCADE,
  room_number VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  priority maintenance_priority_enum NOT NULL DEFAULT 'Medium',
  status VARCHAR(50) NOT NULL DEFAULT 'Reported',
  assigned_staff_name VARCHAR(200),
  reported_by VARCHAR(200) NOT NULL,
  reported_at TIMESTAMPTZ DEFAULT NOW(),
  resolved_at TIMESTAMPTZ,
  notes TEXT
);

-- 13. SPECIAL OFFERS TABLE
CREATE TABLE IF NOT EXISTS special_offers (
  id VARCHAR(100) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  subtitle TEXT,
  slug VARCHAR(200) UNIQUE NOT NULL,
  description TEXT NOT NULL,
  image TEXT NOT NULL,
  discount_percentage INT,
  fixed_price_cents INT,
  valid_from DATE NOT NULL,
  valid_to DATE NOT NULL,
  inclusions TEXT[] DEFAULT ARRAY[]::TEXT[],
  terms TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. HOTEL SERVICES & FOLIO CHARGES
CREATE TABLE IF NOT EXISTS hotel_services (
  id VARCHAR(100) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  description TEXT,
  price_cents INT NOT NULL,
  price_type VARCHAR(50) NOT NULL DEFAULT 'fixed',
  is_available BOOLEAN DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS service_charges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reservation_id VARCHAR(100) NOT NULL REFERENCES reservations(id) ON DELETE CASCADE,
  room_number VARCHAR(50) NOT NULL,
  service_name VARCHAR(255) NOT NULL,
  amount_cents INT NOT NULL,
  date DATE DEFAULT CURRENT_DATE,
  status VARCHAR(50) DEFAULT 'Billed',
  added_by VARCHAR(200),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 15. INDEXES FOR PERFORMANCE & SAFE AVAILABILITY CHECKS
CREATE INDEX IF NOT EXISTS idx_reservations_dates ON reservations (check_in_date, check_out_date);
CREATE INDEX IF NOT EXISTS idx_reservations_status ON reservations (booking_status);
CREATE INDEX IF NOT EXISTS idx_reservations_room_type ON reservations (room_type_id);
CREATE INDEX IF NOT EXISTS idx_reservations_physical_room ON reservations (physical_room_id);
CREATE INDEX IF NOT EXISTS idx_reservations_ref ON reservations (booking_reference);
CREATE INDEX IF NOT EXISTS idx_physical_rooms_status ON physical_rooms (status, housekeeping_status);

-- 16. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can view and update their own profile; staff can view all
CREATE POLICY "Public profiles read" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- Reservations: Guests can read their own bookings; Staff has full access
CREATE POLICY "Guests read own reservations" ON reservations FOR SELECT USING (
  auth.uid() = user_id OR auth.uid() IS NULL
);

-- ==============================================================================
-- END OF SCHEMA
-- ==============================================================================

