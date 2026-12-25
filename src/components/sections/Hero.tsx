"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Clock, Compass, Sparkles } from "lucide-react";
import { HERO_DATA, HERO_MOMENTS } from "@/data/jodhpur";

interface HeroProps {
  onSelectTourForBooking: (tourId: string) => void;
}

export function Hero({ onSelectTourForBooking }: HeroProps) {
  const [activeMomentIndex, setActiveMomentIndex] = useState(0);
  const [jodhpurClock, setJodhpurClock] = useState<string>("");
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const activeMoment = HERO_MOMENTS[activeMomentIndex] ?? HERO_MOMENTS[0];

  // Live local time in Jodhpur (IST) — subtle real-world touch
  useEffect(() => {
    const formatIst = () => {
      try {
        return new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
      } catch {
        return "";
      }
    };

    setJodhpurClock(formatIst());
    const id = setInterval(() => setJodhpurClock(formatIst()), 30000);
    return () => clearInterval(id);
  }, []);

  const handleDeckMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 9, ry: px * 10 });
  };

  const resetDeck = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section
      id="top"
      className="relative flex min-h-[94svh] items-center overflow-hidden bg-indigo-deep pt-28 pb-24 text-sandstone-50 lg:min-h-[96svh] lg:pt-32 lg:pb-28"
    >
      {/* Crossfading Full-Bleed Jodhpur Atmosphere Layers */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {HERO_MOMENTS.map((moment, idx) => {
          const isActive = idx === activeMomentIndex;
          const isLcpDefault = idx === 0;
          return (
            <div
              key={moment.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={moment.image}
                alt={moment.imageAlt}
                fill
                priority={isLcpDefault}
                fetchPriority={isLcpDefault ? "high" : "low"}
                loading={isLcpDefault ? undefined : "lazy"}
                sizes="100vw"
                className="hero-ambient-zoom object-cover object-center"
              />
            </div>
          );
        })}

        {/* Mood-responsive twilight gradient scrim */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-r transition-colors duration-700 ${activeMoment.scrimClass}`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-indigo-deep via-transparent to-indigo-deep/45"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy + Live Jodhpur Atmosphere Dock */}
          <div className="lg:col-span-7">
            <div className="hero-stagger-1 inline-flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-marigold-light">
              <span>Private Local Guides · Jodhpur</span>
              {jodhpurClock && (
                <>
                  <span aria-hidden="true" className="opacity-45">
                    /
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sandstone-200">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-marigold-light"
                    />
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    <span className="tabular-nums">{jodhpurClock} IST</span>
                  </span>
                </>
              )}
            </div>

            <h1 className="hero-stagger-2 mt-5 font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-sandstone-50 sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
              {HERO_DATA.title}
            </h1>

            <p className="hero-stagger-3 mt-5 max-w-xl text-base leading-relaxed text-sandstone-100/90 sm:text-lg">
              {HERO_DATA.description}
            </p>

            <div className="hero-stagger-4 mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#landmarks"
                className="group inline-flex items-center gap-2.5 rounded-full bg-marigold px-7 py-3.5 text-sm font-semibold text-white shadow-elevated transition hover:bg-marigold-light hover:text-indigo-deep sm:text-base"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Build Your Jodhpur Day</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#tours"
                className="inline-flex items-center gap-2 rounded-full border border-sandstone-100/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-sandstone-50 backdrop-blur-md transition hover:border-sandstone-50 hover:bg-white/20 sm:text-base"
              >
                <span>Explore Curated Tours</span>
              </a>
            </div>

            {/* Signature Interactive Atmosphere Switcher */}
            <div className="hero-stagger-4 mt-10 max-w-xl rounded-2xl border border-white/15 bg-indigo-deep/55 p-3 backdrop-blur-md">
              <div className="flex items-center justify-between gap-2 px-1 pb-2.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-marigold-light">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Shift the Jodhpur Light</span>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onSelectTourForBooking(activeMoment.recommendedTourId)
                  }
                  className="inline-flex items-center gap-1 text-xs font-medium text-sandstone-200 transition hover:text-marigold-light"
                >
                  <span>Book this moment</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <div
                role="group"
                aria-label="Preview Jodhpur by time of day"
                className="grid grid-cols-3 gap-2"
              >
                {HERO_MOMENTS.map((moment, idx) => {
                  const isActive = idx === activeMomentIndex;
                  return (
                    <button
                      key={moment.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveMomentIndex(idx)}
                      className={`rounded-xl px-3 py-2.5 text-left transition ${
                        isActive
                          ? "bg-sandstone-50 text-indigo-deep shadow-md"
                          : "bg-white/[0.06] text-sandstone-200 hover:bg-white/15"
                      }`}
                    >
                      <span
                        className={`block text-[10px] font-semibold uppercase tracking-[0.14em] tabular-nums ${
                          isActive ? "text-marigold" : "text-marigold-light/85"
                        }`}
                      >
                        {moment.timeLabel}
                      </span>
                      <span className="mt-0.5 block text-xs font-semibold sm:text-sm">
                        {moment.shortTitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-2.5 px-1 text-xs text-sandstone-200/85">
                <strong className="font-semibold text-sandstone-50">
                  {activeMoment.location}:
                </strong>{" "}
                {activeMoment.moodLine}
              </p>
            </div>
          </div>

          {/* Interactive 3D Perspective Tilt Postcard Collage */}
          <div className="hero-stagger-4 hidden lg:col-span-5 lg:block">
            <div
              onPointerMove={handleDeckMove}
              onPointerLeave={resetDeck}
              style={{
                perspective: "1100px",
              }}
              className="py-2"
            >
              <div
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transition:
                    tilt.rx === 0 && tilt.ry === 0
                      ? "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)"
                      : "transform 0.12s ease-out",
                  transformStyle: "preserve-3d",
                }}
                className="grid grid-cols-12 gap-4"
              >
                <button
                  type="button"
                  onClick={() => setActiveMomentIndex(1)}
                  aria-label="Switch hero light to Blue Dawn"
                  className="group col-span-7 overflow-hidden rounded-2xl border border-white/25 bg-indigo-deep/40 text-left shadow-elevated backdrop-blur-sm transition hover:border-marigold-light/70"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src={HERO_DATA.collage[0].src}
                      alt={HERO_DATA.collage[0].alt}
                      fill
                      sizes="(min-width: 1024px) 24vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-indigo-deep/90 via-indigo-deep/30 to-transparent p-4">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-marigold-light">
                        Morning Walk
                      </span>
                      <span className="mt-0.5 block font-serif text-lg font-semibold text-sandstone-50">
                        {HERO_DATA.collage[0].caption}
                      </span>
                    </div>
                  </div>
                </button>

                <div className="col-span-5 flex flex-col gap-4 pt-7">
                  {HERO_DATA.collage.slice(1).map((item, idx) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => setActiveMomentIndex(idx === 0 ? 0 : 2)}
                      aria-label={`Preview ${item.caption} lighting`}
                      className="group overflow-hidden rounded-2xl border border-white/25 bg-indigo-deep/40 text-left shadow-elevated backdrop-blur-sm transition hover:border-marigold-light/70"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden">
                        <Image
                          src={item.src}
                          alt={item.alt}
                          fill
                          sizes="(min-width: 1024px) 18vw, 40vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-indigo-deep/90 via-indigo-deep/25 to-transparent p-3">
                          <span className="block font-serif text-base font-semibold text-sandstone-50">
                            {item.caption}
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
