"use client";

import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { WelcomeSection } from "@/components/home/WelcomeSection";
import { FeaturedRooms } from "@/components/home/FeaturedRooms";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { ExperiencesSection } from "@/components/home/ExperiencesSection";
import { DiningSection } from "@/components/home/DiningSection";
import { SpecialOffers } from "@/components/home/SpecialOffers";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { GallerySection } from "@/components/home/GallerySection";
import { LocationSection } from "@/components/home/LocationSection";
import { FinalBookingCTA } from "@/components/home/FinalBookingCTA";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <WelcomeSection />
      <FeaturedRooms />
      <WhyChooseUs />
      <ExperiencesSection />
      <DiningSection />
      <SpecialOffers />
      <TestimonialsSection />
      <GallerySection />
      <LocationSection />
      <FinalBookingCTA />
    </main>
  );
}

