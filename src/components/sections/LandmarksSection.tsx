"use client";

import { useId, useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  Clock,
  Lightbulb,
  MapPin,
  Plus,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { DAY_PRESETS, LANDMARKS } from "@/data/jodhpur";
import { withBasePath } from "@/lib/assetPath";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface LandmarksSectionProps {
  onSendCustomDayToBooking: (routeSummary: string) => void;
}

const MIN_HOUR = 7.5;
const MAX_HOUR = 19;

interface DaylightPlate {
  id: string;
  peakHour: number;
  src: string;
  alt: string;
  objectPosition: string;
}

/**
 * Five seamless, wide-angle Jodhpur photographic plates ordered from dawn to lantern twilight.
 * As the user scrubs the daylight slider, adjacent plates smoothly crossfade in opacity so
 * lighting and scenery melt naturally across the day with zero blocky vector buildings.
 */
const DAYLIGHT_PLATES: DaylightPlate[] = [
  {
    id: "dawn",
    peakHour: 7.5,
    src: withBasePath("/images/jodhpur/toorji-stepwell.webp"),
    alt: "Morning golden light across Toorji Ka Jhalra stepwell, blue houses, and Mehrangarh Fort",
    objectPosition: "center 45%",
  },
  {
    id: "morning",
    peakHour: 10.5,
    src: withBasePath("/images/jodhpur/mehrangarh-ridge.webp"),
    alt: "Mehrangarh Fort soaring above the cobalt rooftops of Jodhpur under crisp morning skies",
    objectPosition: "center 42%",
  },
  {
    id: "afternoon",
    peakHour: 14.5,
    src: withBasePath("/images/jodhpur/umaid-bhawan-lawns.webp"),
    alt: "Warm afternoon sunlight illuminating Umaid Bhawan Palace and its landscaped lawns",
    objectPosition: "center 48%",
  },
  {
    id: "sunset",
    peakHour: 17.0,
    src: withBasePath("/images/jodhpur/mehrangarh-sunset.webp"),
    alt: "Mehrangarh Fort glowing amber and terracotta against Jodhpur's golden sunset sky",
    objectPosition: "center 40%",
  },
  {
    id: "twilight",
    peakHour: 19.0,
    src: withBasePath("/images/jodhpur/sardar-market.webp"),
    alt: "Lantern-lit Sardar Market spices and illuminated Ghanta Ghar clock tower at twilight",
    objectPosition: "center 50%",
  },
];

function computePlateOpacities(hour: number): number[] {
  const opacities = DAYLIGHT_PLATES.map(() => 0);

  if (hour <= DAYLIGHT_PLATES[0].peakHour) {
    opacities[0] = 1;
    return opacities;
  }

  const lastIdx = DAYLIGHT_PLATES.length - 1;
  if (hour >= DAYLIGHT_PLATES[lastIdx].peakHour) {
    opacities[lastIdx] = 1;
    return opacities;
  }

  for (let i = 0; i < lastIdx; i++) {
    const start = DAYLIGHT_PLATES[i].peakHour;
    const end = DAYLIGHT_PLATES[i + 1].peakHour;
    if (hour >= start && hour <= end) {
      const t = (hour - start) / (end - start);
      opacities[i] = 1 - t;
      opacities[i + 1] = t;
      break;
    }
  }

  return opacities;
}

function formatHour(hour: number): string {
  const whole = Math.floor(hour);
  const mins = Math.round((hour - whole) * 60);
  const period = whole >= 12 ? "PM" : "AM";
  const displayHour = whole > 12 ? whole - 12 : whole === 0 ? 12 : whole;
  return `${String(displayHour).padStart(2, "0")}:${String(mins).padStart(2, "0")} ${period}`;
}

function getSkyPhase(hour: number) {
  if (hour < 9.5) {
    return {
      label: "Blue Dawn",
      glowColor: "rgba(255, 214, 153, 0.34)",
      tint: "rgba(23, 52, 99, 0.22)",
      starOpacity: 0,
    };
  }
  if (hour < 15.25) {
    return {
      label: "Sun City Day",
      glowColor: "rgba(255, 245, 214, 0.26)",
      tint: "rgba(19, 60, 115, 0.14)",
      starOpacity: 0,
    };
  }
  if (hour < 17.75) {
    return {
      label: "Golden Hour",
      glowColor: "rgba(240, 148, 62, 0.42)",
      tint: "rgba(125, 58, 36, 0.20)",
      starOpacity: 0.15,
    };
  }
  return {
    label: "Lantern Twilight",
    glowColor: "rgba(232, 176, 89, 0.24)",
    tint: "rgba(9, 20, 41, 0.38)",
    starOpacity: 0.72,
  };
}

function buildSmoothRoutePath(points: { mapX: number; mapY: number }[]): string {
  if (points.length < 2) return "";
  let d = `M ${points[0].mapX} ${points[0].mapY}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const midX = (prev.mapX + curr.mapX) / 2;
    const archLift = Math.min(prev.mapY, curr.mapY) - 22;
    d += ` Q ${midX} ${archLift}, ${curr.mapX} ${curr.mapY}`;
  }
  return d;
}

const BASELINE_PATH = buildSmoothRoutePath(LANDMARKS);

const TWILIGHT_STARS = [
  { x: 96, y: 36, r: 1.4 },
  { x: 215, y: 58, r: 1.1 },
  { x: 340, y: 30, r: 1.5 },
  { x: 488, y: 46, r: 1.2 },
  { x: 645, y: 34, r: 1.5 },
  { x: 792, y: 52, r: 1.2 },
  { x: 912, y: 32, r: 1.4 },
];

export function LandmarksSection({
  onSendCustomDayToBooking,
}: LandmarksSectionProps) {
  const sliderId = useId();
  const [dayHour, setDayHour] = useState(17.0);
  const [activeId, setActiveId] = useState("mehrangarh");
  const [plannedIds, setPlannedIds] = useState<string[]>([
    "blue-city",
    "stepwell",
    "mehrangarh",
    "sardar-market",
  ]);

  const active =
    LANDMARKS.find((item) => item.id === activeId) ?? LANDMARKS[0];

  const sky = getSkyPhase(dayHour);
  const plateOpacities = useMemo(() => computePlateOpacities(dayHour), [dayHour]);
  const progress = (dayHour - MIN_HOUR) / (MAX_HOUR - MIN_HOUR);
  const sunPercentX = 12 + progress * 76;
  const sunPercentY = 58 - Math.sin(progress * Math.PI) * 44;

  // Keep user's custom route ordered naturally by best time of day
  const plannedStops = useMemo(
    () =>
      LANDMARKS.filter((stop) => plannedIds.includes(stop.id)).sort(
        (a, b) => a.bestHour - b.bestHour
      ),
    [plannedIds]
  );

  const totalHours = plannedStops.reduce((sum, s) => sum + s.durationHrs, 0);
  const routePath = useMemo(
    () => buildSmoothRoutePath(plannedStops),
    [plannedStops]
  );

  const handleScrub = (nextHour: number) => {
    setDayHour(nextHour);
    let nearest = LANDMARKS[0];
    let minDiff = Infinity;
    for (const landmark of LANDMARKS) {
      const diff = Math.abs(landmark.bestHour - nextHour);
      if (diff < minDiff) {
        minDiff = diff;
        nearest = landmark;
      }
    }
    setActiveId(nearest.id);
  };

  const handleSelectPin = (landmarkId: string) => {
    const found = LANDMARKS.find((l) => l.id === landmarkId);
    if (!found) return;
    setActiveId(found.id);
    setDayHour(found.bestHour);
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
    const first = LANDMARKS.find((l) => l.id === stopIds[0]);
    if (first) {
      setActiveId(first.id);
      setDayHour(first.bestHour);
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

  const isInPlan = plannedIds.includes(active.id);

  // Sync CSS custom properties for native range slider cross-browser fill
  const sliderStyle = {
    "--attr-min": MIN_HOUR,
    "--attr-max": MAX_HOUR,
    "--control-value": dayHour,
  } as React.CSSProperties;

  return (
    <section
      id="landmarks"
      className="relative overflow-hidden bg-indigo-deep py-20 text-sandstone-50 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <SectionHeading
            eyebrow="Interactive Daylight Trail"
            title="Scrub Through a Day in Jodhpur & Build Your Route"
            description="Slide across Jodhpur from dawn to lantern twilight, watch the real cityscape light transform, and tap stops along the trail to build your private day."
            theme="dark"
          />

          {/* Compact Preset Triggers */}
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
            SEAMLESS PHOTOGRAPHIC DAYLIGHT STAGE + MINIMAL ROUTE OVERLAY
           ================================================================ */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-white/15 bg-indigo-deep shadow-elevated">
          <div className="relative h-[280px] w-full overflow-hidden sm:h-[360px] lg:h-[420px]">
            {/* Continuously Crossfading Real Jodhpur Photographic Plates */}
            {DAYLIGHT_PLATES.map((plate, index) => {
              const opacity = plateOpacities[index] ?? 0;
              return (
                <div
                  key={plate.id}
                  aria-hidden={opacity < 0.05}
                  style={{ opacity }}
                  className="pointer-events-none absolute inset-0 transition-opacity duration-200 ease-out"
                >
                  <Image
                    src={plate.src}
                    alt={plate.alt}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1280px) 1216px, 96vw"
                    style={{ objectPosition: plate.objectPosition }}
                    className="object-cover"
                  />
                </div>
              );
            })}

            {/* Live Atmospheric Color Wash & Drifting Solar Halo */}
            <div
              aria-hidden="true"
              style={{
                background: `radial-gradient(circle 280px at ${sunPercentX}% ${sunPercentY}%, ${sky.glowColor}, transparent 72%)`,
              }}
              className="pointer-events-none absolute inset-0 mix-blend-screen transition-all duration-300"
            />
            <div
              aria-hidden="true"
              style={{ backgroundColor: sky.tint }}
              className="pointer-events-none absolute inset-0 transition-colors duration-500"
            />
            {/* Editorial Top & Bottom Scrims so photography shines while the horizon trail stays crystal-sharp */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-indigo-deep/95 via-indigo-deep/30 to-indigo-deep/30"
            />

            {/* Minimalist Cartographic Elevation Route Overlay (Zero cartoon shapes) */}
            <svg
              viewBox="0 0 1000 360"
              role="img"
              aria-label={`Interactive Jodhpur trail at ${formatHour(dayHour)}, ${sky.label}. Select landmarks along the route.`}
              className="absolute inset-0 h-full w-full select-none"
              preserveAspectRatio="xMidYMax slice"
            >
              {/* Delicate stars fading into the upper twilight sky */}
              <g
                style={{
                  opacity: sky.starOpacity,
                  transition: "opacity 0.5s ease",
                }}
              >
                {TWILIGHT_STARS.map((star) => (
                  <circle
                    key={`${star.x}-${star.y}`}
                    cx={star.x}
                    cy={star.y}
                    r={star.r}
                    fill="#faf6f0"
                  />
                ))}
              </g>

              {/* Subtle full-city elevation guide thread */}
              <path
                d={BASELINE_PATH}
                fill="none"
                stroke="#faf6f0"
                strokeOpacity="0.24"
                strokeWidth="1.5"
                strokeDasharray="4 6"
              />

              {/* Animated Custom Day Trail Connecting User's Planned Stops */}
              {routePath && (
                <>
                  <path
                    d={routePath}
                    fill="none"
                    stroke="#e8b059"
                    strokeOpacity="0.38"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  <path
                    d={routePath}
                    fill="none"
                    stroke="#ffe6b0"
                    strokeWidth="2.5"
                    strokeDasharray="8 6"
                    strokeLinecap="round"
                    className="trail-dash-anim"
                  />
                </>
              )}

              {/* Interactive Stop Beacons */}
              {LANDMARKS.map((landmark) => {
                const isSelected = landmark.id === active.id;
                const isPlanned = plannedIds.includes(landmark.id);
                const shortLabel = landmark.name.split(" ")[0];
                return (
                  <g
                    key={landmark.id}
                    transform={`translate(${landmark.mapX} ${landmark.mapY})`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${landmark.name} — best at ${landmark.timeLabel}${isPlanned ? ", in your custom day" : ""}`}
                    aria-pressed={isSelected}
                    onClick={() => handleSelectPin(landmark.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSelectPin(landmark.id);
                      }
                    }}
                    className="cursor-pointer outline-none"
                  >
                    {/* Subtle vertical anchor stem */}
                    <line
                      x1="0"
                      y1="10"
                      x2="0"
                      y2="38"
                      stroke="#faf6f0"
                      strokeOpacity={isSelected ? "0.65" : "0.25"}
                      strokeWidth="1"
                    />
                    {isSelected && (
                      <circle
                        r="18"
                        fill="none"
                        stroke="#ffe6b0"
                        strokeWidth="2"
                        className="pin-ripple"
                      />
                    )}
                    {/* Generous hit area */}
                    <circle r="26" fill="transparent" />
                    <circle
                      r={isSelected ? 10.5 : 7.5}
                      fill={
                        isSelected
                          ? "#c87d20"
                          : isPlanned
                            ? "#e8b059"
                            : "#faf6f0"
                      }
                      stroke="#0f294a"
                      strokeWidth="2.5"
                    />
                    {/* Crisp pill backdrop behind label for effortless contrast over photography */}
                    <rect
                      x="-44"
                      y={isSelected ? -44 : -38}
                      width="88"
                      height="24"
                      rx="12"
                      fill={
                        isSelected
                          ? "rgba(200, 125, 32, 0.94)"
                          : "rgba(15, 41, 74, 0.78)"
                      }
                      stroke={
                        isSelected
                          ? "rgba(255, 230, 176, 0.9)"
                          : "rgba(255, 255, 255, 0.22)"
                      }
                      strokeWidth="1"
                    />
                    <text
                      y={isSelected ? -28 : -22}
                      textAnchor="middle"
                      fill="#faf6f0"
                      fontSize="11"
                      fontWeight={isSelected ? "700" : "600"}
                    >
                      {shortLabel}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Floating Live Time & Atmosphere Pill */}
            <div className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-indigo-deep/70 px-3.5 py-1.5 text-xs font-semibold text-sandstone-50 backdrop-blur-md">
              <Sun className="h-3.5 w-3.5 text-marigold-light" aria-hidden="true" />
              <span className="tabular-nums">{formatHour(dayHour)}</span>
              <span aria-hidden="true" className="opacity-45">
                ·
              </span>
              <span className="text-marigold-light">{sky.label}</span>
            </div>

            {/* Top-right Focused Stop Indicator */}
            <div className="pointer-events-none absolute right-4 top-4 hidden rounded-full border border-white/15 bg-indigo-deep/65 px-3.5 py-1.5 text-xs font-medium text-sandstone-100 backdrop-blur-md sm:inline-flex sm:items-center sm:gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-marigold-light" aria-hidden="true" />
              <span>{active.name}</span>
            </div>
          </div>

          {/* Brand-Consistent Native Range Daylight Scrubber */}
          <div className="border-t border-white/10 bg-indigo-deep/95 px-5 py-4 sm:px-7">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <label
                htmlFor={sliderId}
                className="font-semibold uppercase tracking-[0.14em] text-marigold-light"
              >
                Scrub Daylight Across Jodhpur
              </label>
              <span className="text-sandstone-200/80">
                Tap a pin or drag to shift light —{" "}
                <strong className="font-semibold text-sandstone-50">
                  {active.name}
                </strong>
              </span>
            </div>

            <input
              id={sliderId}
              type="range"
              min={MIN_HOUR}
              max={MAX_HOUR}
              step={0.1}
              value={dayHour}
              aria-valuetext={`${formatHour(dayHour)}, ${sky.label} — ${active.name}`}
              onChange={(e) => handleScrub(parseFloat(e.target.value))}
              style={sliderStyle}
              className="jodhpur-range mt-1"
            />

            <div className="flex justify-between text-[11px] font-medium text-sandstone-200/65 tabular-nums">
              <button
                type="button"
                onClick={() => handleScrub(7.5)}
                className="transition hover:text-marigold-light"
              >
                07:30 AM · Dawn
              </button>
              <button
                type="button"
                onClick={() => handleScrub(10.5)}
                className="hidden transition hover:text-marigold-light sm:inline"
              >
                10:30 AM · Fort Morning
              </button>
              <button
                type="button"
                onClick={() => handleScrub(17.0)}
                className="hidden transition hover:text-marigold-light sm:inline"
              >
                05:00 PM · Golden Sunset
              </button>
              <button
                type="button"
                onClick={() => handleScrub(19.0)}
                className="transition hover:text-marigold-light"
              >
                07:00 PM · Twilight
              </button>
            </div>
          </div>
        </div>

        {/* ================================================================
            SPLIT SPOTLIGHT + LIVE CUSTOM JODHPUR DAY BUILDER
           ================================================================ */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Active Landmark Spotlight */}
          <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-md lg:col-span-7">
            <div className="grid h-full sm:grid-cols-12">
              <div className="relative min-h-[240px] sm:col-span-5">
                <Image
                  key={active.id}
                  src={active.image}
                  alt={active.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 25vw, 94vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-deep/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-indigo-deep/80 px-2.5 py-1 text-[11px] font-semibold text-sandstone-50 backdrop-blur-sm">
                  <MapPin className="h-3 w-3 text-marigold-light" aria-hidden="true" />
                  {active.area}
                </span>
              </div>

              <div className="flex flex-col p-6 sm:col-span-7">
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-marigold-light">
                  <span>{active.era}</span>
                  <span className="inline-flex items-center gap-1 text-sandstone-200/80">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    Best {active.timeLabel}
                  </span>
                </div>

                <h3 className="mt-2 font-serif text-2xl font-semibold text-sandstone-50 sm:text-3xl">
                  {active.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-sandstone-200/90">
                  {active.summary}
                </p>

                <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-marigold-light/25 bg-marigold/15 p-3.5">
                  <Lightbulb
                    className="mt-0.5 h-4 w-4 shrink-0 text-marigold-light"
                    aria-hidden="true"
                  />
                  <p className="text-xs leading-relaxed text-sandstone-100">
                    <strong className="text-marigold-light">Local Tip: </strong>
                    {active.insiderTip}
                  </p>
                </div>

                <div className="mt-auto pt-5">
                  <button
                    type="button"
                    onClick={() => togglePlannedStop(active.id)}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                      isInPlan
                        ? "border border-marigold-light/60 bg-marigold/20 text-marigold-light hover:bg-marigold/30"
                        : "bg-sandstone-50 text-indigo-deep hover:bg-marigold hover:text-white"
                    }`}
                  >
                    {isInPlan ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>In Your Custom Day (Click to Remove)</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        <span>Add {active.name} to My Day</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Live Custom Jodhpur Day Itinerary Builder */}
          <div className="flex flex-col rounded-3xl border border-marigold-light/30 bg-white/[0.08] p-6 backdrop-blur-md lg:col-span-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-marigold-light">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Your Custom Jodhpur Day</span>
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-sandstone-50">
                  {plannedStops.length > 0
                    ? `${plannedStops.length} Stops · ~${totalHours} hrs`
                    : "Tap trail pins to start"}
                </h3>
              </div>
              {plannedStops.length > 0 && (
                <button
                  type="button"
                  onClick={() => setPlannedIds([])}
                  className="text-xs font-medium text-sandstone-200/70 transition hover:text-sandstone-50"
                >
                  Clear
                </button>
              )}
            </div>

            {plannedStops.length === 0 ? (
              <p className="mt-5 flex-1 text-sm leading-relaxed text-sandstone-200/75">
                Pick a preset above or tap any beacon along the Jodhpur trail to
                assemble a private day paced around sunrise, shade, and golden
                hour.
              </p>
            ) : (
              <ol className="mt-5 flex-1 space-y-2.5">
                {plannedStops.map((stop) => (
                  <li
                    key={stop.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-indigo-deep/55 px-3.5 py-2.5"
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectPin(stop.id)}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      <span className="shrink-0 text-[11px] font-semibold tabular-nums text-marigold-light">
                        {stop.timeLabel}
                      </span>
                      <span className="truncate text-sm font-medium text-sandstone-50">
                        {stop.name}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => togglePlannedStop(stop.id)}
                      aria-label={`Remove ${stop.name} from custom day`}
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-sandstone-200/70 transition hover:bg-white/15 hover:text-sandstone-50"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ol>
            )}

            <button
              type="button"
              disabled={plannedStops.length === 0}
              onClick={handleSendRoute}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-marigold px-5 py-3 text-sm font-semibold text-white shadow-card transition hover:bg-marigold-light hover:text-indigo-deep disabled:cursor-not-allowed disabled:opacity-45"
            >
              <span>Send This Custom Route to Guide</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
