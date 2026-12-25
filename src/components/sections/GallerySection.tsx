"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, MapPin } from "lucide-react";
import { GALLERY_PHOTOS } from "@/data/jodhpur";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ModalDialog } from "@/components/ui/ModalDialog";

export function GallerySection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const scrollTrack = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  const activePhoto =
    lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null;

  const stepLightbox = (delta: -1 | 1) => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + delta + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    });
  };

  return (
    <section id="gallery" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
        >
          <SectionHeading
            eyebrow="Visual Postcards"
            title="Colors of the Sun City"
            description="Swipe through morning cobalt alleys, hand-carved sandstone, lantern-lit spice lanes, and quiet desert sunsets. Tap any frame to view full-size."
          />

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll gallery left"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sandstone-300 bg-white text-indigo-deep transition hover:border-indigo-deep hover:bg-indigo-deep hover:text-sandstone-50"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll gallery right"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sandstone-300 bg-white text-indigo-deep transition hover:border-indigo-deep hover:bg-indigo-deep hover:text-sandstone-50"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Native CSS Scroll-Snap Horizontal Gallery */}
        <div
          ref={scrollerRef}
          tabIndex={0}
          aria-label="Jodhpur photo gallery"
          className="snap-gallery mt-10 flex gap-5 overflow-x-auto pb-4"
        >
          {GALLERY_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`Open full view of ${photo.caption}`}
              className={`group relative shrink-0 overflow-hidden rounded-3xl border border-sandstone-200 bg-sandstone-100 text-left shadow-card focus-visible:outline-offset-2 ${
                photo.aspect === "portrait"
                  ? "w-[74vw] sm:w-[300px] lg:w-[320px]"
                  : "w-[82vw] sm:w-[420px] lg:w-[460px]"
              }`}
            >
              <div className="relative h-[340px] w-full sm:h-[380px]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 460px, 82vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-deep/85 via-indigo-deep/15 to-transparent" />
                <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-indigo-deep/65 text-sandstone-50 opacity-0 backdrop-blur-sm transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-marigold-light">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {photo.location}
                  </p>
                  <p className="mt-1 font-serif text-2xl font-semibold text-sandstone-50">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Native <dialog> Lightbox */}
      <ModalDialog
        open={activePhoto !== null}
        onClose={() => setLightboxIndex(null)}
        title={activePhoto?.caption ?? "Jodhpur Photo"}
        subtitle={activePhoto?.location}
        maxWidthClass="max-w-4xl"
      >
        {activePhoto && (
          <div className="space-y-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-indigo-deep">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="(min-width: 1024px) 840px, 92vw"
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-ink-muted">{activePhoto.alt}</p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous photograph"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sandstone-300 bg-white text-indigo-deep transition hover:bg-indigo-mist"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <span className="text-xs font-semibold tabular-nums text-ink-muted">
                  {(lightboxIndex ?? 0) + 1} / {GALLERY_PHOTOS.length}
                </span>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next photograph"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sandstone-300 bg-white text-indigo-deep transition hover:bg-indigo-mist"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </ModalDialog>
    </section>
  );
}
