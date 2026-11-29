import type { Metadata } from "next";
import "./globals.css";
import { HotelProvider } from "@/context/HotelContext";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CookieConsent } from "@/components/common/CookieConsent";
import { PortfolioBar } from "@/components/common/PortfolioBar";
import { AiConcierge } from "@/components/common/AiConcierge";

export const metadata: Metadata = {
  title: "Velora Hotels & Resorts | Luxury Boutique Hotel & Complete PMS",
  description:
    "Experience Velora Hotels & Resorts — an architectural sanctuary featuring real-time room availability, luxury booking engine, guest portal, and commercial hotel management system engineered by Bemrix Digital.",
  keywords: [
    "Velora Hotels",
    "Luxury Resort",
    "Boutique Hotel",
    "Hotel Booking Engine",
    "Hotel Management System",
    "Bemrix Digital",
  ],
  openGraph: {
    title: "Velora Hotels & Resorts — Stay Beautifully. Experience More.",
    description: "Premium hotel booking website and complete hotel operations management system.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200",
        width: 1200,
        height: 630,
        alt: "Velora Hotels & Resorts",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased flex flex-col min-h-screen selection:bg-velora-gold selection:text-velora-green-900">
        <HotelProvider>
          <PortfolioBar />
          <AnnouncementBar />
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
          <CookieConsent />
          <AiConcierge />
        </HotelProvider>
      </body>
    </html>
  );
}

