"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { GUIDE_CONFIG, STATS_DATA } from "@/data/jodhpur";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

function AnimatedNumber({
  target,
  suffix,
  decimals = 0,
  start,
}: {
  target: number;
  suffix: string;
  decimals?: number;
  start: boolean;
}) {
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!start) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setDisplay(target);
      return;
    }

    let rafId = 0;
    const duration = 900;
    const t0 = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - t0) / duration);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [start, target]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString("en-IN");

  return (
    <span className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

export function StatsBar() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const directWhatsApp = buildWhatsAppUrl(
    GUIDE_CONFIG.whatsappNumber,
    "Namaste! Could you share availability for a private Jodhpur tour?"
  );

  return (
    <section aria-label="Local guiding highlights" className="relative z-20 -mt-12 px-4 sm:px-6 lg:px-8">
      <div
        ref={containerRef}
        className="mx-auto max-w-7xl rounded-3xl border border-sandstone-200 bg-white/95 p-6 shadow-elevated backdrop-blur-md sm:p-8"
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:items-center">
          {STATS_DATA.map((stat) => (
            <div
              key={stat.label}
              className="border-sandstone-200/80 sm:border-r sm:pr-6 last:border-r-0 lg:border-r"
            >
              <p className="font-serif text-3xl font-bold text-indigo-deep sm:text-4xl">
                <AnimatedNumber
                  target={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                  start={hasEntered}
                />
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                {stat.label}
              </p>
            </div>
          ))}

          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href={directWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full items-center justify-between gap-3 rounded-2xl bg-indigo-mist p-4 text-indigo-deep transition hover:bg-indigo-deep hover:text-sandstone-50"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-marigold">
                  Quick Reply
                </p>
                <p className="mt-0.5 text-sm font-semibold">
                  Chat on WhatsApp
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-marigold text-white">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
