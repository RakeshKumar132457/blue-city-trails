"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  Clock,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { TOUR_CATEGORIES, TOUR_PACKAGES } from "@/data/jodhpur";
import type { TourCategory, TourPackage } from "@/types/tour";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ModalDialog } from "@/components/ui/ModalDialog";

interface ToursSectionProps {
  onSelectTourForBooking: (tourId: string) => void;
}

export function ToursSection({ onSelectTourForBooking }: ToursSectionProps) {
  const [activeCategory, setActiveCategory] = useState<TourCategory>("all");
  const [selectedTour, setSelectedTour] = useState<TourPackage | null>(null);

  const visibleTours =
    activeCategory === "all"
      ? TOUR_PACKAGES
      : TOUR_PACKAGES.filter((tour) => tour.category === activeCategory);

  const handleRequestFromModal = (tourId: string) => {
    setSelectedTour(null);
    onSelectTourForBooking(tourId);
  };

  const handleCardSpotlight = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section id="tours" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <SectionHeading
            eyebrow="Curated Experiences"
            title="Private Jodhpur Tours Built Around Your Pace"
            description="Minimalist, unhurried private experiences. Open any card to inspect the stop-by-stop timeline, inclusions, and best lighting hours."
          />

          {/* Compact Single-Track Filter Control (replaces scattered loose tags) */}
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-sandstone-200 bg-white p-1.5 shadow-sm lg:self-end">
            <span className="hidden items-center gap-1.5 pl-2.5 pr-1 text-xs font-semibold text-ink-muted sm:inline-flex">
              <SlidersHorizontal className="h-3.5 w-3.5 text-marigold" aria-hidden="true" />
              <span>Theme</span>
            </span>
            <div
              role="group"
              aria-label="Filter tours by theme"
              className="flex flex-wrap gap-1"
            >
              {TOUR_CATEGORIES.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                      isActive
                        ? "bg-indigo-deep text-sandstone-50 shadow-sm"
                        : "text-ink-muted hover:bg-sandstone-100 hover:text-indigo-deep"
                    }`}
                  >
                    {category.id === "all" ? "All" : category.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Clean, Strictly Bottom-Aligned Editorial Tour Cards */}
        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleTours.map((tour) => (
            <article
              key={tour.id}
              onPointerMove={handleCardSpotlight}
              className="spotlight-card group flex h-full flex-col overflow-hidden rounded-3xl border border-sandstone-200 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-elevated"
            >
              <button
                type="button"
                onClick={() => setSelectedTour(tour)}
                aria-label={`View itinerary for ${tour.title}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-sandstone-100 text-left focus-visible:outline-offset-[-3px]"
              >
                <Image
                  src={tour.image}
                  alt={tour.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 31vw, (min-width: 768px) 46vw, 96vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-deep/75 via-indigo-deep/10 to-transparent" />
                <span className="absolute bottom-3.5 left-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-sandstone-50">
                  <Clock className="h-3.5 w-3.5 text-marigold-light" aria-hidden="true" />
                  <span>{tour.duration}</span>
                </span>
              </button>

              {/* Card Body: flex-1 pushes footer strictly to the bottom edge */}
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-marigold">
                  {tour.subtitle}
                </p>

                <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-indigo-deep">
                  {tour.title}
                </h3>

                <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-ink-muted">
                  {tour.highlights[0]}. {tour.highlights[1]}.
                </p>

                {/* Locked Bottom Action Bar (mt-auto keeps every row razor-aligned) */}
                <div className="mt-auto pt-6">
                  <div className="mb-4 flex items-center justify-between border-t border-sandstone-100 pt-4 text-xs text-ink-muted">
                    <span>{tour.groupType}</span>
                    <span className="font-medium text-indigo-royal">
                      {tour.bestTime.split(" ")[0]} {tour.bestTime.split(" ")[1]}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedTour(tour)}
                      className="rounded-full border border-indigo-deep/20 bg-sandstone-50 px-4 py-2.5 text-sm font-semibold text-indigo-deep transition hover:border-indigo-deep hover:bg-indigo-mist"
                    >
                      Itinerary
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectTourForBooking(tour.id)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-indigo-deep px-4 py-2.5 text-sm font-semibold text-sandstone-50 transition hover:bg-marigold"
                    >
                      <span>Book</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* On-Demand Full Itinerary & Details Modal (all tags/inclusions live cleanly here) */}
      <ModalDialog
        open={selectedTour !== null}
        onClose={() => setSelectedTour(null)}
        title={selectedTour?.title ?? "Tour Itinerary"}
        subtitle={selectedTour?.subtitle}
        maxWidthClass="max-w-3xl"
      >
        {selectedTour && (
          <div className="space-y-6">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl">
              <Image
                src={selectedTour.image}
                alt={selectedTour.imageAlt}
                fill
                sizes="(min-width: 768px) 680px, 92vw"
                className="object-cover"
              />
            </div>

            <div className="grid gap-3 rounded-2xl border border-sandstone-200 bg-white p-4 sm:grid-cols-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  Duration
                </p>
                <p className="mt-0.5 text-sm font-semibold text-indigo-deep">
                  {selectedTour.duration}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  Format
                </p>
                <p className="mt-0.5 text-sm font-semibold text-indigo-deep">
                  {selectedTour.groupType}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  Best Start Time
                </p>
                <p className="mt-0.5 text-sm font-semibold text-indigo-deep">
                  {selectedTour.bestTime}
                </p>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-xl font-semibold text-indigo-deep">
                Sample Stop-by-Stop Flow
              </h2>
              <ol className="mt-4 space-y-4 border-l-2 border-marigold/40 pl-5">
                {selectedTour.itinerary.map((stop) => (
                  <li key={stop.title} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-sandstone-50 bg-marigold"
                    />
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-marigold">
                      {stop.time}
                    </p>
                    <p className="mt-0.5 font-semibold text-indigo-deep">
                      {stop.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                      {stop.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl bg-indigo-mist/70 p-4">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-indigo-deep">
                  <Sparkles className="h-4 w-4 text-marigold" aria-hidden="true" />
                  <span>Tour Highlights</span>
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                  {selectedTour.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-indigo-royal"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-sandstone-200 bg-white p-4">
                <h2 className="text-sm font-semibold text-indigo-deep">
                  Included in Your Experience
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                  {selectedTour.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-marigold"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-ink-muted">
                  {selectedTour.priceNote}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-sandstone-200 pt-4">
              <button
                type="button"
                onClick={() => setSelectedTour(null)}
                className="rounded-full border border-sandstone-300 px-5 py-2.5 text-sm font-semibold text-indigo-deep transition hover:bg-sandstone-100"
              >
                Keep Browsing
              </button>
              <button
                type="button"
                onClick={() => handleRequestFromModal(selectedTour.id)}
                className="inline-flex items-center gap-2 rounded-full bg-indigo-deep px-6 py-2.5 text-sm font-semibold text-sandstone-50 transition hover:bg-marigold"
              >
                <span>Request This Tour</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </ModalDialog>
    </section>
  );
}
