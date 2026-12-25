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
import { SectionHeading } from "@/components/ui/SectionHeading";

interface LandmarksSectionProps {
  onSendCustomDayToBooking: (routeSummary: string) => void;
}

const MIN_HOUR = 7.5;
const MAX_HOUR = 19;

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
      top: "#173463",
      mid: "#3e6fa6",
      horizon: "#e7a473",
      sunColor: "#ffe2a8",
      starOpacity: 0,
      lanternOpacity: 0.15,
    };
  }
  if (hour < 15.25) {
    return {
      label: "Sun City Day",
      top: "#133c73",
      mid: "#2d68ab",
      horizon: "#8dbbe0",
      sunColor: "#fff4cc",
      starOpacity: 0,
      lanternOpacity: 0,
    };
  }
  if (hour < 17.75) {
    return {
      label: "Golden Hour",
      top: "#182c58",
      mid: "#7d4a68",
      horizon: "#e08138",
      sunColor: "#ffbf5e",
      starOpacity: 0.18,
      lanternOpacity: 0.55,
    };
  }
  return {
    label: "Lantern Twilight",
    top: "#081429",
    mid: "#13294d",
    horizon: "#2b4675",
    sunColor: "#f6ead4",
    starOpacity: 0.85,
    lanternOpacity: 0.95,
  };
}

function buildSmoothRoutePath(points: { mapX: number; mapY: number }[]): string {
  if (points.length < 2) return "";
  let d = `M ${points[0].mapX} ${points[0].mapY}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const midX = (prev.mapX + curr.mapX) / 2;
    const archLift = Math.min(prev.mapY, curr.mapY) - 24;
    d += ` Q ${midX} ${archLift}, ${curr.mapX} ${curr.mapY}`;
  }
  return d;
}

const STARS = [
  { x: 92, y: 42, r: 1.4 },
  { x: 188, y: 68, r: 1.1 },
  { x: 264, y: 34, r: 1.6 },
  { x: 356, y: 58, r: 1.2 },
  { x: 520, y: 36, r: 1.5 },
  { x: 642, y: 52, r: 1.2 },
  { x: 718, y: 28, r: 1.6 },
  { x: 834, y: 48, r: 1.3 },
  { x: 916, y: 34, r: 1.5 },
  { x: 952, y: 76, r: 1.1 },
];

export function LandmarksSection({
  onSendCustomDayToBooking,
}: LandmarksSectionProps) {
  const sliderId = useId();
  const [dayHour, setDayHour] = useState(10.5);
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
  const progress = (dayHour - MIN_HOUR) / (MAX_HOUR - MIN_HOUR);
  const sunX = 110 + progress * 780;
  const sunY = 218 - Math.sin(progress * Math.PI) * 160;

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
    // Snap focus to the landmark whose ideal lighting window is closest to scrubbed hour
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
            eyebrow="Interactive Skyline Planner"
            title="Scrub Through a Day in Jodhpur & Build Your Route"
            description="Drag the daylight timeline from sunrise to lantern twilight, tap iconic silhouettes on the skyline, and assemble your own private Jodhpur itinerary."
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
            SIGNATURE INTERACTIVE SVG JODHPUR SKYLINE + DAYLIGHT SCRUBBER
           ================================================================ */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-white/15 bg-indigo-deep/80 shadow-elevated">
          {/* Interactive Illustrated Skyline Canvas */}
          <div className="relative w-full overflow-hidden">
            <svg
              viewBox="0 0 1000 360"
              role="img"
              aria-label={`Illustrated Jodhpur skyline at ${formatHour(dayHour)}, ${sky.label}. Select landmarks along the route.`}
              className="block h-[230px] w-full select-none sm:h-[300px] lg:h-[340px]"
              preserveAspectRatio="xMidYMax slice"
            >
              <defs>
                <linearGradient id="jodhpur-sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={sky.top} />
                  <stop offset="56%" stopColor={sky.mid} />
                  <stop offset="100%" stopColor={sky.horizon} />
                </linearGradient>
                <radialGradient id="sun-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor={sky.sunColor} stopOpacity="0.95" />
                  <stop offset="45%" stopColor={sky.sunColor} stopOpacity="0.35" />
                  <stop offset="100%" stopColor={sky.sunColor} stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Dynamic Sky Backdrop */}
              <rect width="1000" height="360" fill="url(#jodhpur-sky)" />

              {/* Twinkling Stars (fade in at twilight) */}
              <g style={{ opacity: sky.starOpacity, transition: "opacity 0.5s ease" }}>
                {STARS.map((star) => (
                  <circle
                    key={`${star.x}-${star.y}`}
                    cx={star.x}
                    cy={star.y}
                    r={star.r}
                    fill="#faf6f0"
                  />
                ))}
              </g>

              {/* Gliding Sun / Moon Celestial Arc */}
              <g>
                <circle cx={sunX} cy={sunY} r="54" fill="url(#sun-glow)" />
                <circle cx={sunX} cy={sunY} r="14" fill={sky.sunColor} />
              </g>

              {/* Distant Thar Hills & Chittar Ridge */}
              <path
                d="M0 290 Q120 245 240 265 T480 235 T740 225 T1000 260 L1000 360 L0 360 Z"
                fill="#112747"
                opacity="0.55"
              />

              {/* Mehrangarh Volcanic Cliff & Iconic Fort Silhouette (x ~ 430) */}
              <g fill="#162d50">
                <path d="M310 360 L345 190 L382 145 L478 145 L515 195 L555 360 Z" />
                {/* Fort ramparts, palace towers & battlements */}
                <path
                  d="M366 150 L366 118 L382 118 L382 106 L402 106 L402 98 L412 92 L422 98 L422 108 L442 108 L442 96 L455 88 L468 96 L468 112 L488 112 L488 124 L500 124 L500 150 Z"
                  fill="#1f3b66"
                />
                {/* Warm illuminated fort palace arches */}
                <g
                  fill="#f3b758"
                  style={{
                    opacity: 0.28 + sky.lanternOpacity * 0.65,
                    transition: "opacity 0.5s ease",
                  }}
                >
                  <rect x="386" y="122" width="6" height="10" rx="3" />
                  <rect x="404" y="118" width="6" height="11" rx="3" />
                  <rect x="424" y="120" width="7" height="11" rx="3" />
                  <rect x="448" y="116" width="7" height="12" rx="3" />
                  <rect x="472" y="124" width="6" height="9" rx="3" />
                </g>
              </g>

              {/* Jaswant Thada Marble Cenotaph Silhouette (x ~ 575) */}
              <g transform="translate(542 162)">
                <path
                  d="M4 50 L4 24 L18 24 Q24 10 32 24 L42 24 Q50 4 58 24 L66 24 L66 50 Z"
                  fill="#d8e3f2"
                  opacity="0.82"
                />
                <path d="M0 50 L72 50 L80 198 L-8 198 Z" fill="#13294b" />
              </g>

              {/* Umaid Bhawan Palace Art-Deco Dome on Chittar Hill (x ~ 735) */}
              <g transform="translate(660 152)">
                <path
                  d="M0 64 L0 36 L44 36 L44 26 L62 26 Q75 0 88 26 L106 26 L106 36 L150 36 L150 64 Z"
                  fill="#2a4673"
                />
                <path d="M-24 64 L174 64 L196 208 L-44 208 Z" fill="#102544" />
                <g
                  fill="#f3b758"
                  style={{
                    opacity: 0.25 + sky.lanternOpacity * 0.7,
                    transition: "opacity 0.5s ease",
                  }}
                >
                  <rect x="16" y="45" width="7" height="8" rx="1" />
                  <rect x="32" y="45" width="7" height="8" rx="1" />
                  <rect x="70" y="39" width="10" height="12" rx="4" />
                  <rect x="110" y="45" width="7" height="8" rx="1" />
                  <rect x="126" y="45" width="7" height="8" rx="1" />
                </g>
              </g>

              {/* Foreground Old City Blue Houses (Brahmpuri / Navchokiya, x ~ 165) */}
              <g>
                <rect x="34" y="256" width="52" height="104" fill="#1d4d8c" />
                <rect x="82" y="238" width="58" height="122" fill="#2860a8" />
                <rect x="136" y="228" width="66" height="132" fill="#3272c2" />
                <rect x="196" y="246" width="56" height="114" fill="#235494" />
                <rect x="246" y="264" width="44" height="96" fill="#1a4378" />
                {/* Glowing warm haveli windows at dusk */}
                <g
                  fill="#ffd27d"
                  style={{
                    opacity: 0.15 + sky.lanternOpacity * 0.8,
                    transition: "opacity 0.5s ease",
                  }}
                >
                  <rect x="52" y="274" width="6" height="9" rx="1" />
                  <rect x="96" y="256" width="7" height="10" rx="1" />
                  <rect x="114" y="256" width="7" height="10" rx="1" />
                  <rect x="152" y="248" width="8" height="11" rx="1" />
                  <rect x="174" y="248" width="8" height="11" rx="1" />
                  <rect x="162" y="274" width="8" height="10" rx="1" />
                  <rect x="214" y="264" width="7" height="9" rx="1" />
                </g>
              </g>

              {/* Toorji Ka Jhalra Geometric Stepwell Pool (x ~ 305) */}
              <g transform="translate(274 268)">
                <path
                  d="M0 10 L68 10 L68 92 L0 92 Z"
                  fill="#19345c"
                />
                <path
                  d="M8 14 L24 28 L16 28 L30 42 L22 42 L34 56 L46 42 L38 42 L52 28 L44 28 L60 14 Z"
                  fill="#9b543c"
                  opacity="0.72"
                />
                <rect x="18" y="54" width="32" height="12" rx="3" fill="#287a8c" opacity="0.85" />
              </g>

              {/* Ghanta Ghar Clock Tower & Sardar Market (x ~ 875) */}
              <g transform="translate(838 222)">
                <rect x="0" y="54" width="110" height="84" fill="#152b4f" />
                <path d="M28 54 L28 16 L38 6 L48 16 L48 54 Z" fill="#224170" />
                <circle
                  cx="38"
                  cy="24"
                  r="5.5"
                  fill="#ffda94"
                  style={{ opacity: 0.45 + sky.lanternOpacity * 0.55 }}
                />
                {/* Market bazaar warm arch lights */}
                <g
                  fill="#f3b758"
                  style={{ opacity: 0.25 + sky.lanternOpacity * 0.7 }}
                >
                  <rect x="10" y="68" width="10" height="12" rx="5" />
                  <rect x="33" y="68" width="10" height="12" rx="5" />
                  <rect x="56" y="68" width="10" height="12" rx="5" />
                  <rect x="79" y="68" width="10" height="12" rx="5" />
                </g>
              </g>

              {/* Ground Anchor Base */}
              <rect y="330" width="1000" height="30" fill="#0b1f3a" />

              {/* Animated Custom Day Trail Connecting User's Planned Stops */}
              {routePath && (
                <>
                  <path
                    d={routePath}
                    fill="none"
                    stroke="#e8b059"
                    strokeOpacity="0.28"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <path
                    d={routePath}
                    fill="none"
                    stroke="#ffe1a3"
                    strokeWidth="2.4"
                    strokeDasharray="8 6"
                    strokeLinecap="round"
                    className="trail-dash-anim"
                  />
                </>
              )}

              {/* Interactive Landmark Pins on Skyline */}
              {LANDMARKS.map((landmark) => {
                const isSelected = landmark.id === active.id;
                const isPlanned = plannedIds.includes(landmark.id);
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
                    {/* Active pulsing halo */}
                    {isSelected && (
                      <circle
                        r="16"
                        fill="none"
                        stroke="#e8b059"
                        strokeWidth="2"
                        className="pin-ripple"
                      />
                    )}
                    {/* Invisible generous click target */}
                    <circle r="22" fill="transparent" />
                    <circle
                      r={isSelected ? 10 : 7.5}
                      fill={isSelected ? "#c87d20" : isPlanned ? "#e8b059" : "#faf6f0"}
                      stroke="#0f294a"
                      strokeWidth="2.5"
                    />
                    {/* Crisp floating label */}
                    <text
                      y={landmark.mapY < 140 ? -18 : 24}
                      textAnchor="middle"
                      fill="#faf6f0"
                      fontSize="11.5"
                      fontWeight={isSelected ? "700" : "500"}
                      style={{
                        textShadow: "0 2px 8px rgba(8,20,41,0.9)",
                      }}
                    >
                      {landmark.name.split(" ")[0]}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Top-left subtle sky readout pill */}
            <div className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-indigo-deep/70 px-3.5 py-1.5 text-xs font-semibold text-sandstone-50 backdrop-blur-md">
              <Sun className="h-3.5 w-3.5 text-marigold-light" aria-hidden="true" />
              <span className="tabular-nums">{formatHour(dayHour)}</span>
              <span aria-hidden="true" className="opacity-45">
                ·
              </span>
              <span className="text-marigold-light">{sky.label}</span>
            </div>
          </div>

          {/* Brand-Consistent Native Range Daylight Scrubber */}
          <div className="border-t border-white/10 bg-indigo-deep/90 px-5 py-4 sm:px-7">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <label
                htmlFor={sliderId}
                className="font-semibold uppercase tracking-[0.14em] text-marigold-light"
              >
                Scrub Daylight Across Jodhpur
              </label>
              <span className="text-sandstone-200/80">
                Focused stop:{" "}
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
              step={0.25}
              value={dayHour}
              aria-valuetext={`${formatHour(dayHour)}, ${sky.label} — ${active.name}`}
              onChange={(e) => handleScrub(parseFloat(e.target.value))}
              style={sliderStyle}
              className="jodhpur-range mt-1"
            />

            <div className="flex justify-between text-[11px] font-medium text-sandstone-200/65 tabular-nums">
              <span>07:30 AM · Dawn</span>
              <span className="hidden sm:inline">10:30 AM · Fort Morning</span>
              <span className="hidden sm:inline">04:00 PM · Golden Palace</span>
              <span>07:00 PM · Twilight</span>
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
                    : "Tap skyline pins to start"}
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
                Pick a preset above or tap any landmark on the Jodhpur skyline
                to assemble a private day paced around sunrise, shade, and
                golden hour.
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
