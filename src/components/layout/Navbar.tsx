"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { Menu, MessageCircle, X } from "lucide-react";
import { GUIDE_CONFIG, NAV_LINKS } from "@/data/jodhpur";
import { withBasePath } from "@/lib/assetPath";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useDialogBehavior } from "@/hooks/useDialogBehavior";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileDialogRef = useRef<HTMLDialogElement>(null);
  const mobileTitleId = useId();

  useDialogBehavior(mobileDialogRef, () => setMobileOpen(false));

  useEffect(() => {
    const dialog = mobileDialogRef.current;
    if (!dialog) return;
    if (mobileOpen && !dialog.open) {
      dialog.showModal();
    } else if (!mobileOpen && dialog.open) {
      dialog.close();
    }
  }, [mobileOpen]);

  // Fallback for browsers without CSS scroll() timeline OR when reduced-motion disables the CSS animation,
  // ensuring the fixed header transitions to high-contrast light sandstone once scrolled past the hero top.
  useEffect(() => {
    const supportsScrollTimeline =
      typeof CSS !== "undefined" &&
      CSS.supports("(animation-timeline: scroll()) and (animation-range: 0% 100%)");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (supportsScrollTimeline && !prefersReducedMotion) {
      return;
    }

    const onScroll = () => {
      setIsScrolled(window.scrollY > 72);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const quickWhatsAppUrl = buildWhatsAppUrl(
    GUIDE_CONFIG.whatsappNumber,
    "Namaste! I'm planning a visit to Jodhpur and would love to discuss a private tour."
  );

  const closedByProps = { closedby: "any" } as Record<string, string>;

  return (
    <>
      <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="group inline-flex items-center gap-3 rounded-lg focus-visible:outline-offset-4"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-deep shadow-sm ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-105">
              <Image
                src={withBasePath("/images/logo.svg")}
                alt=""
                width={32}
                height={32}
                className="h-8 w-8"
                priority
              />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-serif text-xl font-bold tracking-tight text-current">
                {GUIDE_CONFIG.brandName}
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-current opacity-75">
                Jodhpur · Marwar
              </span>
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-current opacity-85 transition hover:opacity-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="header-ghost-btn inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-current transition"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              href="#book"
              className="inline-flex items-center justify-center rounded-full bg-marigold px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-royal"
            >
              Plan Your Tour
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="header-ghost-btn inline-flex h-10 w-10 items-center justify-center rounded-xl text-current transition lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      <dialog
        ref={mobileDialogRef}
        aria-labelledby={mobileTitleId}
        className="heritage-dialog max-w-sm"
        {...closedByProps}
      >
        <div className="flex items-center justify-between border-b border-sandstone-200 px-6 py-4">
          <h1
            id={mobileTitleId}
            className="font-serif text-xl font-bold text-indigo-deep"
          >
            {GUIDE_CONFIG.brandName}
          </h1>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            autoFocus
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sandstone-200 bg-white text-indigo-deep"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile navigation" className="flex flex-col gap-1 p-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-4 py-3 text-base font-medium text-indigo-deep transition hover:bg-sandstone-100"
            >
              {link.label}
            </a>
          ))}

          <div className="mt-4 flex flex-col gap-2.5 border-t border-sandstone-200 pt-4">
            <a
              href="#book"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center rounded-full bg-indigo-deep px-5 py-3 text-sm font-semibold text-sandstone-50 transition hover:bg-indigo-royal"
            >
              Plan Your Private Tour
            </a>
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-indigo-deep/20 bg-white px-5 py-3 text-sm font-semibold text-indigo-deep transition hover:bg-indigo-mist"
            >
              <MessageCircle className="h-4 w-4 text-marigold" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </nav>
      </dialog>
    </>
  );
}
