"use client";

import { useState } from "react";
import { TOUR_PACKAGES } from "@/data/jodhpur";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { StatsBar } from "@/components/sections/StatsBar";
import { ToursSection } from "@/components/sections/ToursSection";
import { LandmarksSection } from "@/components/sections/LandmarksSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { StoriesSection } from "@/components/sections/StoriesSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { FaqSection } from "@/components/sections/FaqSection";
import { BookingSection } from "@/components/sections/BookingSection";

export function HomeClient() {
  useScrollReveal();

  const [selectedTourId, setSelectedTourId] = useState(TOUR_PACKAGES[0].id);
  const [prefilledNotes, setPrefilledNotes] = useState("");

  const scrollToBooking = () => {
    const target = document.getElementById("book");
    if (target) {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  };

  const handleSelectTourForBooking = (tourId: string) => {
    setSelectedTourId(tourId);
    scrollToBooking();
  };

  const handleSendCustomDayToBooking = (routeSummary: string) => {
    setSelectedTourId("custom-itinerary");
    setPrefilledNotes(routeSummary);
    scrollToBooking();
  };

  return (
    <>
      {/* Decorative top scroll-progress hairline driven purely by CSS scroll() */}
      <div className="scroll-progress-bar" />
      <Navbar />
      <main id="main-content">
        <Hero onSelectTourForBooking={handleSelectTourForBooking} />
        <StatsBar />
        <ToursSection onSelectTourForBooking={handleSelectTourForBooking} />
        <LandmarksSection
          onSendCustomDayToBooking={handleSendCustomDayToBooking}
        />
        <GallerySection />
        <StoriesSection />
        <Testimonials />
        <FaqSection />
        <BookingSection
          selectedTourId={selectedTourId}
          onTourChange={setSelectedTourId}
          prefilledNotes={prefilledNotes}
        />
      </main>
      <Footer />
    </>
  );
}
