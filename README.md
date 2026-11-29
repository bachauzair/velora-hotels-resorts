# Velora Hotels & Resorts

A hotel website with a booking engine and a front desk system. Concept project built with Next.js.

## Screenshots

<table>
<tr><td align="center" width="50%"><img src="docs/screenshots/01-home.jpg" alt="Home page"><br><sub>Home page</sub></td><td align="center" width="50%"><img src="docs/screenshots/02-room-detail.jpg" alt="Room detail"><br><sub>Room detail</sub></td></tr>
<tr><td align="center" width="50%"><img src="docs/screenshots/03-booking.jpg" alt="Booking"><br><sub>Booking</sub></td><td align="center" width="50%"><img src="docs/screenshots/04-admin-dashboard.jpg" alt="Admin dashboard"><br><sub>Admin dashboard</sub></td></tr>
<tr><td align="center" width="50%"><img src="docs/screenshots/05-front-desk.jpg" alt="Front desk"><br><sub>Front desk</sub></td><td align="center" width="50%"><img src="docs/screenshots/06-calendar.jpg" alt="Booking calendar"><br><sub>Booking calendar</sub></td></tr>
</table>

## What it does

**Guest website**
- Room listing with filters, a detail page for each room, and a side-by-side comparison of up to three rooms
- Dining, spa, offers and gallery pages, plus an interactive resort map
- A virtual concierge (Aura) that answers common guest questions

**Booking engine**
- Search by dates and guests, with a server-side check that skips rooms that overlap with an existing booking
- Rate plans such as room only, breakfast included, half board and a non-refundable saver rate
- Optional extras, guest details, a test-mode payment step, and a booking reference with a printable voucher

**Hotel management**
- Guest sign-in and reservation lookup
- Admin dashboard, front desk view and booking calendar

## Built with

Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Recharts and date-fns. Supabase is optional. Without it, the app falls back to local storage.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. To use Supabase, copy `.env.example` to `.env.local`, add your own values and run `supabase/schema.sql`. Payments run in test mode only.

## Notes

Concept project. Rooms, guests and bookings are sample data. The guest login page is pre-filled with demo details.

## Author

Built by [Uzair Bacha](https://github.com/bachauzair) at [Bemrix Digital](https://bemrixdigital.com/work).
