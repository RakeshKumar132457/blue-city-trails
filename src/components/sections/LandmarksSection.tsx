"use client";

import { useId, useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Lightbulb,
  MapPin,
  Plus,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { DAY_PRESETS, LANDMARKS } from "@/data/jodhpur";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface LandmarksSectionProps {
  onSendCustomDayToBooking: (routeSummary: string) => void;
}

const STOP_SHORT_LABELS: Record<string, string> = {
  "blue-city": "Blue Lanes",
  stepwell: "Toorji Stepwell",
  mehrangarh: "Mehrangarh Fort",
  "jaswant-thada": "Jaswant Thada",
  "umaid-bhawan": "Umaid Bhawan",
  "sardar-market": "Sardar Market",
};

function getPhaseMeta(hour: number) {
  if (hour < 9.5) {
    return {
      label: "Blue Dawn",
      tint: "from-sky-950/55 via-indigo-deep/15 to-indigo-deep/90",
      accent: "text-sky-200",
    };
  }
  if (hour < 14.5) {
    return {
      label: "Sun City Day",
      tint: "from-indigo-deep/40 via-transparent to-indigo-deep/90",
      accent: "text-amber-200",
    };
  }
  if (hour < 17.5) {
    return {
      label: "Golden Hour",
      tint: "from-amber-950/45 via-amber-900/10 to-indigo-deep/92",
      accent: "text-marigold-light",
    };
  }
  return {
    label: "Lantern Twilight",
    tint: "from-indigo-deep/60 via-indigo-deep/20 to-indigo-deep/95",
    accent: "text-marigold-light",
  };
}

export function LandmarksSection({
  onSendCustomDayToBooking,
}: LandmarksSectionProps) {
  const sliderId = useId();
  const [activeIndex, setActiveIndex] = useState(2); // Start on Mehrangarh Fort
  const [plannedIds, setPlannedIds] = useState<string[]>([
    "blue-city",
    "stepwell",
    "mehrangarh",
    "sardar-market",
  ]);

  const active = LANDMARKS[activeIndex] ?? LANDMARKS[0];
  const phase = getPhaseMeta(active.bestHour);

  const plannedStops = useMemo(
    () =>
      LANDMARKS.filter((stop) => plannedIds.includes(stop.id)).sort(
        (a, b) => a.bestHour - b.bestHour
      ),
    [plannedIds]
  );

  const totalHours = plannedStops.reduce((sum, s) => sum + s.durationHrs, 0);
  const isInPlan = plannedIds.includes(active.id);

  const stepIndex = (delta: -1 | 1) => {
    setActiveIndex(
      (prev) => (prev + delta + LANDMARKS.length) % LANDMARKS.length
    );
  };

  const togglePlannedStop = (landmarkId: string) => {
    setPlannedIds((prev) =>
      prev.includes(landmarkId)
        ? prev.filter((id) => id !== landmarkId)
        : [...prev, landmarkId]
    );
  };

  const applyPreset = (stopIds: string[]) => {
    setPlannedIds(stopIds);
    const firstIndex = LANDMARKS.findIndex((l) => l.id === stopIds[0]);
    if (firstIndex >= 0) {
      setActiveIndex(firstIndex);
    }
  };

  const handleSendRoute = () => {
    if (plannedStops.length === 0) return;
    const stopList = plannedStops
      .map((s) => `${s.timeLabel} ${s.name}`)
      .join(" → ");
    onSendCustomDayToBooking(
      `Custom Jodhpur Day (${plannedStops.length} stops, ~${totalHours} hrs): ${stopList}`
    );
  };

  const sliderStyle = {
    "--attr-min": 0,
    "--attr-max": LANDMARKS.length - 1,
    "--control-value": activeIndex,
  } as React.CSSProperties;

  return (
    <section
      id="landmarks"
      className="relative overflow-hidden bg-indigo-deep py-20 text-sandstone-50 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + One-Tap Mood Presets */}
        <div
          data-reveal
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <SectionHeading
            eyebrow="A Day in Jodhpur"
            title="Follow the Light From Dawn to Twilight"
            description="Glide through Jodhpur's six signature moments across the day. Every stop is timed around cool morning shade, golden sandstone light, and lively evening bazaars."
            theme="dark"
          />

          <div className="flex flex-wrap gap-2">
            {DAY_PRESETS.map((preset) => {
              const isPresetMatch =
                preset.stopIds.length === plannedIds.length &&
                preset.stopIds.every((id) => plannedIds.includes(id));
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset.stopIds)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    isPresetMatch
                      ? "border-marigold-light bg-marigold text-white shadow-sm"
                      : "border-white/15 bg-white/[0.06] text-sandstone-200 hover:border-marigold-light/60 hover:text-sandstone-50"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ================================================================
            FULL-BLEED CRISP PHOTOGRAPHIC CINEMA STAGE (NO DOUBLE EXPOSURE)
           ================================================================ */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-white/15 bg-[#0b1f3a] shadow-elevated">
          <div className="relative min-h-[440px] w-full overflow-hidden sm:min-h-[480px] lg:min-h-[520px]">
            {/* Crisp Full-Bleed Single-Focus Photographs (clean dissolve, never stuck 50/50) */}
            {LANDMARKS.map((landmark, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <div
                  key={landmark.id}
                  aria-hidden={!isCurrent}
                  className={`pointer-events-none absolute inset-0 transition-all duration-700 ease-out ${
                    isCurrent
                      ? "scale-100 opacity-100"
                      : "scale-[1.03] opacity-0"
                  }`}
                >
                  <Image
                    src={landmark.image}
                    alt={landmark.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1280px) 1216px, 96vw"
                    className="object-cover object-center"
                  />
                </div>
              );
            })}

            {/* Clean Editorial Light Vignette — keeps upper photo sharp, bottom copy high-contrast */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-gradient-to-b transition-colors duration-700 ${phase.tint}`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08172c] via-[#08172c]/55 to-transparent"
            />

            {/* Top Minimal HUD: Time Phase + Navigation Arrows */}
            <div className="relative z-10 flex items-center justify-between gap-4 p-5 sm:p-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-indigo-deep/70 px-3.5 py-1.5 text-xs font-semibold text-sandstone-50 backdrop-blur-md">
                <Sun
                  className={`h-3.5 w-3.5 ${phase.accent}`}
                  aria-hidden="true"
                />
                <span className="tabular-nums">{active.timeLabel}</span>
                <span aria-hidden="true" className="opacity-45">
                  ·
                </span>
                <span className={phase.accent}>{phase.label}</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden rounded-full border border-white/15 bg-indigo-deep/65 px-3 py-1.5 text-xs font-medium text-sandstone-200 backdrop-blur-md sm:inline-flex sm:items-center sm:gap-1.5">
                  <MapPin
                    className="h-3.5 w-3.5 text-marigold-light"
                    aria-hidden="true"
                  />
                  <span>{active.area}</span>
                </span>
                <button
                  type="button"
                  onClick={() => stepIndex(-1)}
                  aria-label="Previous Jodhpur stop"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-indigo-deep/70 text-sandstone-50 backdrop-blur-md transition hover:border-marigold-light hover:bg-marigold"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepIndex(1)}
                  aria-label="Next Jodhpur stop"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-indigo-deep/70 text-sandstone-50 backdrop-blur-md transition hover:border-marigold-light hover:bg-marigold"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Bottom Editorial Story Bar (cleanly anchored, zero obstruction of monument focal area) */}
            <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-8">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.16em] text-marigold-light">
                    <span>{active.era}</span>
                    <span aria-hidden="true" className="opacity-45">
                      /
                    </span>
                    <span className="inline-flex items-center gap-1 text-sandstone-200">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>~{active.durationHrs} hrs recommended</span>
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-3xl font-semibold leading-tight text-sandstone-50 sm:text-4xl lg:text-[2.6rem]">
                    {active.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-sandstone-100/90 sm:text-base">
                    {active.summary}
                  </p>

                  <p className="mt-3.5 inline-flex items-start gap-2 text-xs leading-relaxed text-sandstone-200 sm:text-sm">
                    <Lightbulb
                      className="mt-0.5 h-4 w-4 shrink-0 text-marigold-light"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-marigold-light">
                        Local Tip:{" "}
                      </strong>
                      {active.insiderTip}
                    </span>
                  </p>
                </div>

                {/* Tactile Add / Remove Stop Button */}
                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => togglePlannedStop(active.id)}
                    className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-card transition ${
                      isInPlan
                        ? "border border-marigold-light/70 bg-marigold/25 text-marigold-light backdrop-blur-md hover:bg-marigold/35"
                        : "bg-sandstone-50 text-indigo-deep hover:bg-marigold hover:text-white"
                    }`}
                  >
                    {isInPlan ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Added to My Day</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        <span>Add Stop to My Day</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ==============================================================
              INTEGRATED DAYLIGHT SUNSET SLIDER + CLEAN 6-STOP JOURNEY RAIL
             ============================================================== */}
          <div className="border-t border-white/10 bg-[#08172c] px-5 py-5 sm:px-8">
            <div className="flex items-center justify-between gap-2 text-xs">
              <label
                htmlFor={sliderId}
                className="font-semibold uppercase tracking-[0.16em] text-marigold-light"
              >
                Slide Across the Day
              </label>
              <span className="tabular-nums text-sandstone-200/75">
                Stop 0{activeIndex + 1} of 0{LANDMARKS.length}
              </span>
            </div>

            <input
              id={sliderId}
              type="range"
              min={0}
              max={LANDMARKS.length - 1}
              step={1}
              value={activeIndex}
              aria-valuetext={`${active.timeLabel}, ${phase.label} — ${active.name}`}
              onChange={(e) => setActiveIndex(Number(e.target.value))}
              style={sliderStyle}
              className="jodhpur-range jodhpur-daylight-track mt-1"
            />

            {/* Razor-Aligned 6-Stop Horizontal Milestone Rail */}
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
              {LANDMARKS.map((landmark, idx) => {
                const isSelected = idx === activeIndex;
                const isPlanned = plannedIds.includes(landmark.id);
                return (
                  <button
                    key={landmark.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex flex-col rounded-xl border px-3 py-2.5 text-left transition ${
                      isSelected
                        ? "border-marigold-light/80 bg-white/15 text-sandstone-50"
                        : "border-white/10 bg-white/[0.03] text-sandstone-200/75 hover:border-white/25 hover:bg-white/[0.07] hover:text-sandstone-50"
                    }`}
                  >
                    <span className="flex w-full items-center justify-between gap-1 text-[11px] font-semibold tabular-nums">
                      <span
                        className={
                          isSelected
                            ? "text-marigold-light"
                            : "text-sandstone-200/70"
                        }
                      >
                        {landmark.timeLabel}
                      </span>
                      {isPlanned && (
                        <span
                          title="Included in your custom day"
                          className="h-2 w-2 rounded-full bg-marigold-light"
                        />
                      )}
                    </span>
                    <span className="mt-1 truncate text-xs font-semibold sm:text-sm">
                      {STOP_SHORT_LABELS[landmark.id] ?? landmark.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ================================================================
            COMPACT SINGLE-ROW CUSTOM JODHPUR DAY PLANNER BAR
           ================================================================ */}
        <div className="mt-6 rounded-3xl border border-marigold-light/30 bg-white/[0.07] p-5 backdrop-blur-md sm:p-6">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-marigold-light">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Your Custom Jodhpur Day</span>
                </p>
                <span className="text-xs font-medium text-sandstone-200/80">
                  {plannedStops.length > 0
                    ? `${plannedStops.length} stops · ~${totalHours} hrs`
                    : "Select stops above to assemble a private itinerary"}
                </span>
                {plannedStops.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setPlannedIds([])}
                    className="text-xs text-sandstone-200/65 underline-offset-2 transition hover:text-sandstone-50 hover:underline"
                  >
                    Clear
                  </button>
                )}
              </div>

              {plannedStops.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {plannedStops.map((stop, idx) => (
                    <span
                      key={stop.id}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-indigo-deep/70 py-1 pl-3 pr-2 text-xs text-sandstone-100"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          const i = LANDMARKS.findIndex(
                            (l) => l.id === stop.id
                          );
                          if (i >= 0) setActiveIndex(i);
                        }}
                        className="inline-flex items-center gap-1.5 font-medium transition hover:text-marigold-light"
                      >
                        <span className="tabular-nums text-marigold-light">
                          {idx + 1}.
                        </span>
                        <span>{STOP_SHORT_LABELS[stop.id] ?? stop.name}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => togglePlannedStop(stop.id)}
                        aria-label={`Remove ${stop.name} from custom day`}
                        className="inline-flex h-4 w-4 items-center justify-center rounded-full text-sandstone-200/70 transition hover:bg-white/15 hover:text-white"
                      >
                        <X className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              disabled={plannedStops.length === 0}
              onClick={handleSendRoute}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-marigold px-6 py-3 text-sm font-semibold text-white shadow-card transition hover:bg-marigold-light hover:text-indigo-deep disabled:cursor-not-allowed disabled:opacity-45"
            >
              <span>Send Custom Route to Guide</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
